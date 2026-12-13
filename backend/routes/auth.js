const express = require('express');
const crypto = require('node:crypto');
const scrypt = require('node:util').promisify(crypto.scrypt);
const User = require('../models/User');
const Session = require('../models/Session');
const router = express.Router();

const production = process.env.NODE_ENV === 'production';
const cookieName = production ? '__Host-voya' : 'voya_session';
const cookieOptions = { httpOnly: true, secure: production, sameSite: 'strict', path: '/' };
const lifetime = 7 * 24 * 60 * 60 * 1000;
const digest = token => crypto.createHash('sha256').update(token).digest('hex');

function tokenHash(req) {
    const part = (req.headers.cookie || '').split(/;\s*/).find(item => item.startsWith(cookieName + '='));
    const token = part?.slice(cookieName.length + 1);
    return token && /^[a-f0-9]{64}$/.test(token) ? digest(token) : null;
}

// Database expiry cleanup is asynchronous. Always enforce expiration on lookup too.
async function currentUser(req) {
    const hash = tokenHash(req);
    if (!hash) return null;
    const session = await Session.findOne({ tokenHash: hash, expiresAt: { $gt: new Date() } });
    return session ? User.findById(session.userId) : null;
}

function profile(user) {
    const { id, email, preferences, favorites } = user;
    return { id, email, preferences, favorites };
}

async function requireUser(req, res, next) {
    req.user = await currentUser(req);
    if (!req.user) return res.status(401).json({ message: 'Please sign in again.' });
    // A stale browser tab must never write its old data into a different account.
    const expected = req.get('X-Voya-Account');
    if (expected && expected !== req.user.id) {
        return res.status(401).json({ message: 'Your account changed. Reloading your session.' });
    }
    next();
}

async function startSession(req, res, user, status) {
    const previous = tokenHash(req);
    if (previous) await Session.deleteOne({ tokenHash: previous });
    const token = crypto.randomBytes(32).toString('hex');
    await Session.create({
        tokenHash: digest(token), userId: user._id,
        expiresAt: new Date(Date.now() + lifetime)
    });
    res.cookie(cookieName, token, { ...cookieOptions, maxAge: lifetime });
    res.status(status).json({ user: profile(user) });
}

// Limit expensive password operations for this single-process classroom server.
const attempts = new Map();
setInterval(() => {
    for (const [key, value] of attempts) if (value.until <= Date.now()) attempts.delete(key);
}, 60000).unref();
let hashing = 0;
function credentials(req, res, next) {
    let entry = attempts.get(req.ip);
    if (!entry || entry.until <= Date.now()) {
        entry = { count: 0, until: Date.now() + 10 * 60 * 1000 };
        attempts.set(req.ip, entry);
    }
    if (++entry.count > 30 || hashing >= 3) {
        return res.status(429).json({ message: 'Too many attempts. Please try again later.' });
    }
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({ message: 'Enter a valid email address.' });
    }
    if (typeof password !== 'string' || password.length < 12 || password.length > 128) {
        return res.status(400).json({ message: 'Use a password with 12 to 128 characters.' });
    }
    req.email = email.trim().toLowerCase();
    next();
}

async function derive(password, salt) {
    hashing++;
    try {
        return await scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
    } finally {
        hashing--;
    }
}

router.post('/register', credentials, async (req, res) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const key = await derive(req.body.password, salt);
    let user;
    try {
        user = await User.create({ email: req.email, passwordHash: salt + ':' + key.toString('hex'),
            preferences: { interests: ['Nature', 'Culture', 'Food'], startDate: '2027-03-15', endDate: '2027-03-17' } });
    } catch (error) {
        if (error.code !== 11000) throw error;
        return res.status(409).json({ message: 'That email is already registered. Try signing in.' });
    }
    await startSession(req, res, user, 201);
});

router.post('/login', credentials, async (req, res) => {
    const user = await User.findOne({ email: req.email }).select('+passwordHash');
    const [salt, hash] = user ? user.passwordHash.split(':') : ['0'.repeat(32), '0'.repeat(128)];
    const key = await derive(req.body.password, salt);
    if (!crypto.timingSafeEqual(key, Buffer.from(hash, 'hex')) || !user) {
        return res.status(401).json({ message: 'The email or password is incorrect.' });
    }
    await startSession(req, res, user, 200);
});

router.get('/me', async (req, res) => {
    const user = await currentUser(req);
    res.json({ user: user ? profile(user) : null });
});

router.post('/logout', async (req, res) => {
    const hash = tokenHash(req);
    if (hash) await Session.deleteOne({ tokenHash: hash });
    res.clearCookie(cookieName, cookieOptions).status(204).end();
});

router.put('/profile', requireUser, async (req, res) => {
    const { preferences: prefs, favorites } = req.body || {};
    const validDate = value => typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value)
        && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
    if (prefs !== undefined) {
        if (!Array.isArray(prefs?.interests) || prefs.interests.length > 20 ||
            !prefs.interests.every(i => typeof i === 'string' && i.length <= 50) ||
            typeof prefs.region !== 'string' || prefs.region.length > 60 ||
            !validDate(prefs.startDate) || !validDate(prefs.endDate) || prefs.endDate < prefs.startDate ||
            !Number.isInteger(prefs.travelers) || !Number.isFinite(prefs.totalBudget)) {
            return res.status(400).json({ message: 'Check your travel preferences and dates.' });
        }
        req.user.preferences = prefs;
    }
    if (favorites !== undefined) {
        if (!Array.isArray(favorites) || favorites.length > 500 ||
            !favorites.every(id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/i.test(id))) {
            return res.status(400).json({ message: 'Invalid favorite destinations.' });
        }
        req.user.favorites = [...new Set(favorites)];
    }
    try {
        await req.user.save();
        res.json({ user: profile(req.user) });
    } catch (error) {
        if (error.name !== 'ValidationError') throw error;
        res.status(400).json({ message: 'Check your travel preferences and budget.' });
    }
});

module.exports = { router, requireUser };

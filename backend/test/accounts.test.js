const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const mongoose = require('mongoose');
const app = require('../server');
const Trip = require('../models/Trip');
const User = require('../models/User');
const Session = require('../models/Session');

// Never run destructive fixtures against the development or deployment database.
const dbName = 'voya_test_' + randomUUID().replaceAll('-', '');
let server, url;
before(async () => {
    await mongoose.connect(process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017', {
        dbName, serverSelectionTimeoutMS: 5000
    });
    await Promise.all([Trip.init(), User.init(), Session.init()]);
    await new Promise(resolve => {
        server = app.listen(0, '127.0.0.1', resolve);
    });
    url = 'http://127.0.0.1:' + server.address().port + '/api';
});
after(async () => {
    server?.close();
    if (mongoose.connection.readyState === 1 && mongoose.connection.name === dbName) {
        await mongoose.connection.dropDatabase();
    }
    await mongoose.disconnect();
});

async function request(method, path, status, cookie = '', body, headers = {}) {
    const response = await fetch(url + path, {
        method,
        headers: { Cookie: cookie, 'X-Voya-Request': '1', 'Content-Type': 'application/json', ...headers },
        body: body === undefined ? undefined : JSON.stringify(body)
    });
    const result = response.status === 204 ? {} : await response.json();
    assert.equal(response.status, status, method + ' ' + path + ' ' + (result.message || ''));
    const raw = response.headers.get('set-cookie');
    return { ...result, cookie: raw?.split(';')[0], raw };
}

const password = randomUUID();
const credentials = email => ({ email, password });
const sample = {
    destinationId: 'kyoto', destinationName: 'Kyoto', tripName: 'A private trip',
    days: [1, 2, 3].map(day => ({ day, activities: [] }))
};

test('Anonymous requests cannot access trips or edit preferences', async () => {
    const id = new mongoose.Types.ObjectId();
    for (const [method, path] of [['GET', '/trips'], ['POST', '/trips'], ['GET', '/trips/' + id],
        ['PUT', '/trips/' + id], ['DELETE', '/trips/' + id], ['PUT', '/auth/profile']]) {
        await request(method, path, 401);
    }
    await request('POST', '/auth/register', 403, '', {}, { 'X-Voya-Request': '' });
});

test('Registration, email normalization, password verification, logout and session expiry', async () => {
    const info = credentials('Login@Example.test');
    await request('POST', '/auth/register', 400, '', { ...info, password: 'short' });
    const first = await request('POST', '/auth/register', 201, '', info);
    assert.match(first.raw, /HttpOnly/i);
    assert.match(first.raw, /SameSite=Strict/i);
    assert.equal(first.user.passwordHash, undefined);
    const stored = await User.findById(first.user.id).select('+passwordHash');
    assert.ok(stored.passwordHash && !stored.passwordHash.includes(password));
    info.email = info.email.toLowerCase();
    await request('POST', '/auth/register', 409, '', info);
    await request('POST', '/auth/login', 401, '', { ...info, password: randomUUID() });
    await request('POST', '/auth/logout', 204, first.cookie);
    await request('GET', '/trips', 401, first.cookie);
    const again = await request('POST', '/auth/login', 200, '', info);
    assert.notEqual(again.cookie, first.cookie);
    assert.equal((await request('GET', '/auth/me', 200, again.cookie)).user.id, first.user.id);
    await Session.updateMany({ userId: first.user.id }, { expiresAt: new Date(0) });
    await request('GET', '/trips', 401, again.cookie);
});

test('Two accounts own separate trips, even with identical itineraries and preferences', async () => {
    const a = await request('POST', '/auth/register', 201, '', credentials('a@example.test'));
    const b = await request('POST', '/auth/register', 201, '', credentials('b@example.test'));
    const old = await Trip.collection.insertOne(sample);
    await request('GET', '/trips/' + old.insertedId, 404, a.cookie);
    const trip = await request('POST', '/trips', 201, a.cookie, { ...sample, userId: b.user.id });
    assert.equal(trip.userId, a.user.id);
    const path = '/trips/' + trip._id;
    assert.deepEqual((await request('GET', '/trips', 200, b.cookie)).trips, []);
    for (const op of ['GET', 'PUT', 'DELETE']) {
        await request(op, path, 404, b.cookie, op === 'PUT' ? { tripName: 'Another trip' } : undefined);
    }
    await request('POST', '/trips', 409, a.cookie, sample);
    const other = await request('POST', '/trips', 201, b.cookie, sample);
    assert.equal(other.userId, b.user.id);
    assert.equal((await request('GET', path, 200, a.cookie)).tripName, sample.tripName);
    const updated = await request('PUT', path, 200, a.cookie, { userId: b.user.id, tripName: 'Revised' });
    assert.equal(updated.userId, a.user.id);
    assert.equal(updated.tripName, 'Revised');
    await request('DELETE', path, 200, a.cookie);
    assert.equal((await request('GET', '/trips', 200, b.cookie)).totalTrips, 1);
    assert.ok(await Trip.exists({ _id: old.insertedId }));
});

test('Preferences and favorites survive login, stay private and reject stale tabs', async () => {
    const info = credentials('prefs@example.test');
    const a = await request('POST', '/auth/register', 201, '', info);
    const b = await request('POST', '/auth/register', 201, '', credentials('separate@example.test'));
    const body = { favorites: ['kyoto'], preferences: { ...a.user.preferences, totalBudget: 2000, tripPace: 'Relaxed' } };
    await request('PUT', '/auth/profile', 401, b.cookie, body, { 'X-Voya-Account': a.user.id });
    await request('PUT', '/auth/profile', 200, a.cookie, body);
    await request('PUT', '/auth/profile', 400, a.cookie, { preferences: { ...body.preferences, travelers: 0 } });
    await request('POST', '/auth/logout', 204, a.cookie);
    const restored = await request('POST', '/auth/login', 200, '', info);
    assert.deepEqual(restored.user.preferences, body.preferences);
    assert.deepEqual(restored.user.favorites, ['kyoto']);
    const second = (await request('GET', '/auth/me', 200, b.cookie)).user;
    assert.deepEqual(second.favorites, []);
    assert.equal(second.preferences.totalBudget, 3000);
});

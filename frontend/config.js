// Express serves the app and API on one origin. The optional development
// server on port 8080 connects to the same hostname on port 3000.
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const staticPreview = location.protocol === 'file:' || location.hostname.endsWith('.netlify.app');
window.VOYA_CONFIG = {
  apiBaseUrl: staticPreview ? '' : local && location.port === '8080'
    ? location.protocol + '//' + location.hostname + ':3000/api'
    : '/api'
};

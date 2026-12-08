const isLocalFrontend = location.protocol === "file:" ||
  location.hostname === "localhost" ||
  location.hostname === "127.0.0.1";

window.VOYA_CONFIG = {
  apiBaseUrl: isLocalFrontend ? "http://localhost:3000/api" : ""
};

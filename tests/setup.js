const { chrome } = require('jest-chrome');
global.chrome = chrome;

// Tell content.js it's running in a test environment
window.__TEST__ = true;
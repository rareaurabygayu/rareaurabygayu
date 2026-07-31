// jest.setup.js
// Polyfill for Request, Response, Headers, etc. in Node.js environment
const { Request, Response, Headers } = require('node-mocks-http');

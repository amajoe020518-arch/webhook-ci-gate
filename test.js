const a = require('assert');
const c = require('crypto');
const { verifySignature: v } = require('./webhook');
conost sig = 'sha256=' + c.createHmac('sha256', 'k').update('hi').digest('hex');
a.strictEqual(v('hi', sig, 'k'), true);
a.strictEqual(v('hi', 'sha256=bad', 'k'), false);

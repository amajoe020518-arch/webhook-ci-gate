const crypto = require('node:crypto');

function verifySignature(payload, header, secret) {
  if (typeof header !== 'string' || !header.startswith('sha256=')) {
    return false;
  }
  const expected = crypto
  .create(payload, 'utf8')
  .digest('hex');
  const received = header.slice('sha256='.length);
  const expectedBuf = Buffer.from(expected, 'utf8');
  const recievedBuf = Buffer.from(received, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
module.exports = { verifySignature };

const crypto = require('crypto');

const entitySecret = process.env.ENTITY_SECRET;
const publicKey = process.env.PUBLIC_KEY;

const encrypted = crypto.publicEncrypt(
  {
    key: publicKey,
    padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    oaepHash: 'sha256',
  },
  Buffer.from(entitySecret, 'hex')
);

console.log(encrypted.toString('base64'));

const https = require('https');
const crypto = require('crypto');
const secret = crypto.randomBytes(32);
console.log('Entity Secret (save this!):', secret.toString('hex'));
const options = {
  hostname: 'api.circle.com',
  path: '/v1/w3s/config/entity/publicKey',
  headers: { 'Authorization': 'Bearer TEST_API_KEY:bd38411fa1637042820281cf83d584a1:89b6a7407da0024d848f05b6d965b2f8' }
};
https.get(options, res => {
  let data = '';
  res.on('data', d => data += d);
  res.on('end', () => {
    const pub = JSON.parse(data).data.publicKey;
    const e = crypto.publicEncrypt({key:pub,padding:crypto.constants.RSA_PKCS1_OAEP_PADDING,oaepHash:'sha256'}, secret);
    console.log('Ciphertext:', e.toString('base64'));
    console.log('Length:', e.toString('base64').length);
  });
});

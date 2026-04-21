const {registerEntitySecretCiphertext} = require('@circle-fin/developer-controlled-wallets');
registerEntitySecretCiphertext({
  apiKey: 'TEST_API_KEY:a398ab9fb361638f576ba59ab5e5f4e0:ab9ed4b83e0ff615d04f3cbdac449c00',
  entitySecret: '45f20da31ae532c18a9a5533bc128a88c8252f0059901e4be028abbb7d2b6fbb'
}).then(r => console.log(r.data))
  .catch(e => console.log('Error:', e.message));

const { registerEntitySecretCiphertext } = require('@circle-fin/developer-controlled-wallets');
registerEntitySecretCiphertext({
  apiKey: 'TEST_API_KEY:8117ea039692e8168bab962cda9f82f9:82b8218d879e851f2ed4fa0b25fb0228',
  entitySecret: '1e932ea82dae4836bd025fae7e7aae797b4bebe8edf323c0b7a8246c61deeaae'
}).then(function(r){ console.log(r.data); }).catch(console.error);

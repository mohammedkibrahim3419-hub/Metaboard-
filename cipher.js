const { generateEntitySecretCiphertext } = require('@circle-fin/developer-controlled-wallets');

async function main() {
  const ciphertext = await generateEntitySecretCiphertext({
    entitySecret: 'YOUR_ENTITY_SECRET',
    apiKey: 'TEST_API_KEY:5b8ee2dc4e552904dc83d472128e2bbf:9e2ac93782bc3e2781402a947d6a6f6c'
  });
  console.log(ciphertext);
}
main();

const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const client = initiateDeveloperControlledWalletsClient({
  apiKey: 'TEST_API_KEY:a398ab9fb361638f576ba59ab5e5f4e0:ab9ed4b83e0ff615d04f3cbdac449c00',
  entitySecret: '45f20da31ae532c18a9a5533bc128a88c8252f0059901e4be028abbb7d2b6fbb'
});

async function main() {
  const balance = await client.getWalletTokenBalance({
    id: '50e8d6b0-7b21-5e2c-8445-5fdd37c81232'
  });
  console.log(JSON.stringify(balance.data, null, 2));
}

main().catch(console.error);

import http from 'http';
const server = http.createServer((req, res) => {
  res.end('Kebs DeFi App running!');
});
server.listen(process.env.PORT || 3000);

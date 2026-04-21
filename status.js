const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const client = initiateDeveloperControlledWalletsClient({
  apiKey: 'TEST_API_KEY:a398ab9fb361638f576ba59ab5e5f4e0:ab9ed4b83e0ff615d04f3cbdac449c00',
  entitySecret: '45f20da31ae532c18a9a5533bc128a88c8252f0059901e4be028abbb7d2b6fbb'
});

async function main() {
  const txs = await client.listTransactions({});
  const latest = txs.data.transactions[0];
  console.log('TX ID:', latest.id);
  console.log('Status:', latest.state);
  console.log('Amount:', latest.amounts);
  console.log('To:', latest.destinationAddress);
  console.log('Hash:', latest.txHash);
}

main().catch(console.error);

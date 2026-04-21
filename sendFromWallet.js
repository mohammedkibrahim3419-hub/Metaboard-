const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const client = initiateDeveloperControlledWalletsClient({
  apiKey: 'TEST_API_KEY:a398ab9fb361638f576ba59ab5e5f4e0:ab9ed4b83e0ff615d04f3cbdac449c00',
  entitySecret: '45f20da31ae532c18a9a5533bc128a88c8252f0059901e4be028abbb7d2b6fbb'
});

async function main() {
  // Check wallet balance
  const wallets = await client.listWallets({});
  const wallet = wallets.data.wallets[0];
  console.log('Wallet Address:', wallet.address);
  console.log('Wallet ID:', wallet.id);

  // Get balance
  const balance = await client.getWalletTokenBalance({
    id: wallet.id
  });
  console.log('Balance:', JSON.stringify(balance.data, null, 2));
}

main().catch(console.error);

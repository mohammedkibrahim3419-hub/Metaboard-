const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const client = initiateDeveloperControlledWalletsClient({
  apiKey: 'TEST_API_KEY:a398ab9fb361638f576ba59ab5e5f4e0:ab9ed4b83e0ff615d04f3cbdac449c00',
  entitySecret: '45f20da31ae532c18a9a5533bc128a88c8252f0059901e4be028abbb7d2b6fbb'
});

async function main() {
  const walletSet = await client.createWalletSet({
    name: 'Arc Wallet Set'
  });
  console.log('Wallet Set ID:', walletSet.data.walletSet.id);

  const wallet = await client.createWallets({
    blockchains: ['ARC-TESTNET'],
    count: 1,
    walletSetId: walletSet.data.walletSet.id
  });
  console.log('Address:', wallet.data.wallets[0].address);
}

main().catch(console.error);

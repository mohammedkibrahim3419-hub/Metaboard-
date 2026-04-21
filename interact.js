const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const client = initiateDeveloperControlledWalletsClient({
  apiKey: 'YOUR_NEW_KEY',
  entitySecret: '1e932ea82dae4836bd025fae7e7aae797b4bebe8edf323c0b7a8246c61deeaae'
});

async function callContract() {
  const response = await client.createContractExecutionTransaction({
    walletId: 'YOUR_WALLET_ID',
    contractAddress: 'YOUR_CONTRACT_ADDRESS',
    abiFunctionSignature: 'YOUR_FUNCTION()',
    abiParameters: [],
    fee: {
      type: 'levels',
      config: { feeLevel: 'MEDIUM' }
    }
  });
  console.log(response.data);
}

callContract().catch(console.error);

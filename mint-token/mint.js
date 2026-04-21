const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

const sdk = initiateDeveloperControlledWalletsClient({
  apiKey: 'TEST_API_KEY:8117ea039692e8168bab962cda9f82f9:82b8218d879e851f2ed4fa0b25fb0228',
  entitySecret: '1e932ea82dae4836bd025fae7e7aae797b4bebe8edf323c0b7a8246c61deeaae'
});

async function mintToken() {
  const response = await sdk.createContractExecutionTransaction({
    walletId: 'd987f2bf-e2d4-5c1a-aabe-3a0d1f4f2c9c',
    abiFunctionSignature: 'mintTo(address,uint256,string,uint256)',
    abiParameters: [
      '0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b',
      '115792089237316195423570985008687907853269984665640564039457584007913129639935',
      'ipfs://bafkreibdi6623n3xpf7ymk62ckb4bo75o3qemwkpfvp5i25j66itxvsoei',
      '1'
    ],
    contractAddress: '0xda3e28e09a9d8d04f12db198be58126957d1f5d1',
    fee: { type: 'level', config: { feeLevel: 'MEDIUM' } }
  });
  console.log(response.data);
}

mintToken().catch(console.error);

const sdk = require('./your-circle-sdk');

async function main() {
  const result = await circleContractSdk.queryContract({
    abiFunctionSignature: "owner()",
    address: "0xda3e28e09a9d8d04f12db198be58126957d1f5d1",
    blockchain: "ARC-TESTNET",
    abiJson: '[{"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"}]'
  });
  console.log(result);
}

main().catch(console.error);

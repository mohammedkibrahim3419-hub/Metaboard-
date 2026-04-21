import { initiateDeveloperControlledWalletsClient } from "@circle-fin/developer-controlled-wallets";

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.API_KEY,
  entitySecret: process.env.ENTITY_SECRET,
});

async function transfer() {
  const response = await client.createContractExecutionTransaction({
    walletId: "c008dacd-19b3-5b2e-9649-13d07c648680",
    contractAddress: "0xda3e28e09a9d8d04f12db198be58126957d1f5d1",
    abiFunctionSignature: "safeTransferFrom(address,address,uint256,uint256,bytes)",
    abiParameters: [
      "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b",
      "0xad47a96B4853fE8b15b937529A112Dff9236bEc1",
      "1",
      "50",
      "0x"
    ],
    fee: { type: "levels", config: { feeLevel: "MEDIUM" }},
  });
  console.log(JSON.stringify(response.data, null, 2));
}

transfer().catch(console.error);

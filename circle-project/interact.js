import { initiateDeveloperControlledWalletsClient } from "@circle-fin/developer-controlled-wallets";

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.TEST_API_KEY,
  entitySecret: process.env.ENTITY_SECRET,
});

async function callContract() {
  const response = await client.createContractExecutionTransaction({
    walletId: "YOUR_WALLET_ID",
    contractAddress: "YOUR_CONTRACT_ADDRESS",
    abiFunctionSignature: "safeTransferFrom(address,address,uint256,uint256,bytes)",
    abiParameters: [
      "SENDER_ADDRESS",
      "RECIPIENT_ADDRESS",
      "TOKEN_ID",
      "AMOUNT",
      "0x"
    ],
    fee: { type: "levels", config: { feeLevel: "MEDIUM" }},
    blockchain: "AVAX-FUJI",
  });

  console.log(response.data);
}

callContract().catch(console.error);

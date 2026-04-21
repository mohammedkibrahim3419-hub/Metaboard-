const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
  apiKey: "TEST_API_KEY:8117ea039692e8168bab962cda9f82f9:82b8218d879e851f2ed4fa0b25fb0228",
  entitySecret: "YOUR_ENTITY_SECRET"
});

async function main() {
  const response = await client.queryContractExecutionParameters({
    id: "019d83d5-0cac-7c30-b0ce-df7e91912dfa",
    abiFunctionSignature: "owner()",
    abiParameters: []
  });
  console.log(JSON.stringify(response.data, null, 2));
}

main().catch(console.error);

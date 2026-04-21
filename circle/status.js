const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");

const client = initiateDeveloperControlledWalletsClient({
  apiKey: "TEST_API_KEY:8342689d46178860624985b9ab8e1ec1:8efaf6caf26bf57f015ae6b1a3c55fcc",
  entitySecret: "b6171cc1e40d950a8f206717d5e79ccd83907d8ef59443a1ca851c87ed538568",
});

async function main() {
  const response = await client.getTransaction({
    id: "13d05efb-c8c4-56fa-810b-386da4634df8",
  });
  console.log("Status:", JSON.stringify(response.data, null, 2));
}

main().catch(console.error);

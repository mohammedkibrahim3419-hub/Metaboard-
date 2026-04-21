const { initiateDeveloperControlledWalletsClient } = require("@circle-fin/developer-controlled-wallets");
const { initiateSmartContractPlatformClient } = require("@circle-fin/smart-contract-platform");

const API_KEY = "TEST_API_KEY:8342689d46178860624985b9ab8e1ec1:8efaf6caf26bf57f015ae6b1a3c55fcc";
const ENTITY_SECRET = "b6171cc1e40d950a8f206717d5e79ccd83907d8ef59443a1ca851c87ed538568";
const WALLET_ID = "d987f2bf-e2d4-5c1a-aabe-3a0d1f4f2c9c";
const WALLET_ADDRESS = "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b";

async function main() {
  const contractSdk = initiateSmartContractPlatformClient({
    apiKey: API_KEY,
    entitySecret: ENTITY_SECRET,
  });

  const response = await contractSdk.deployContractTemplate({
    id: "aea21da6-0aa2-4971-9a1a-5098842b1248",
    blockchain: "ARC-TESTNET",
    name: "MyERC1155Contract",
    walletId: WALLET_ID,
    templateParameters: {
      name: "MyERC1155Contract",
      defaultAdmin: WALLET_ADDRESS,
      primarySaleRecipient: WALLET_ADDRESS,
      royaltyRecipient: WALLET_ADDRESS,
      royaltyPercent: 0,
    },
    fee: { type: "level", config: { feeLevel: "MEDIUM" } },
  });

  console.log("Response:", JSON.stringify(response.data, null, 2));
}

main().catch(console.error);

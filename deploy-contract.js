import { initiateSmartContractPlatformClient } from "@circle-fin/smart-contract-platform";
import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, ".env") });

const WALLET_ID      = "c67275a2-affa-55cb-ae10-b044057b4148";
const WALLET_ADDRESS = "0x72b9b055be16d0dfc52f277c9f56164035128be1";
const TEMPLATE_ID    = "a1b74add-23e0-4712-88d1-6b3009e85a86";

const client = initiateSmartContractPlatformClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

console.log("Deploying ERC-20 on Arc Testnet...");

const res = await client.deployContractTemplate({
  id: TEMPLATE_ID,
  name: "MyArcToken",
  description: "ERC-20 deployed from Termux",
  blockchain: "ARC-TESTNET",
  walletId: WALLET_ID,
  templateParameters: {
    name: "MyArcToken",
    defaultAdmin: WALLET_ADDRESS,
    primarySaleRecipient: WALLET_ADDRESS,
  },
  fee: { type: "level", config: { feeLevel: "MEDIUM" } },
});

console.log("Success!", JSON.stringify(res.data, null, 2));
console.log("View: https://console.circle.com/smart-contracts/contracts");

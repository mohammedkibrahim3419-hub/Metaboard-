import { initiateSmartContractPlatformClient } from "@circle-fin/smart-contract-platform";
import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";
const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, ".env") });
const client = initiateSmartContractPlatformClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});
const res = await client.deployContractTemplate({
  id: "a1b74add-23e0-4712-88d1-6b3009e85a86",
  idempotencyKey: randomUUID(),
  name: "MyArcToken",
  description: "MyArcTokenContract",
  blockchain: "ARC-TESTNET",
  walletId: "c67275a2-affa-55cb-ae10-b044057b4148",
  templateParameters: {
    name: "MyArcToken",
    defaultAdmin: "0x72b9b055be16d0dfc52f277c9f56164035128be1",
    primarySaleRecipient: "0x72b9b055be16d0dfc52f277c9f56164035128be1",
  },
  fee: { type: "level", config: { feeLevel: "MEDIUM" } },
});
console.log("Done!", JSON.stringify(res.data, null, 2));

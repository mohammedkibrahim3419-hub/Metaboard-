import { initiateDeveloperControlledWalletsClient } from "@circle-fin/developer-controlled-wallets";
import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, ".env") });

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

const wsRes = await client.createWalletSet({ name: "MyWalletSet" });
const wsId = wsRes.data?.walletSet?.id;
console.log("WalletSet ID:", wsId);

const wRes = await client.createWallets({
  blockchains: ["ARC-TESTNET"],
  count: 1,
  walletSetId: wsId,
});

const wallet = wRes.data?.wallets?.[0];
console.log("Wallet ID:", wallet?.id);
console.log("Wallet Address:", wallet?.address);

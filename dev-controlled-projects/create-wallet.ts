import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import {
  registerEntitySecretCiphertext,
  initiateDeveloperControlledWalletsClient,
} from "@circle-fin/developer-controlled-wallets";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, "output");
const WALLET_SET_NAME = "Circle Wallet Onboarding";

async function main() {
  const apiKey = process.env.CIRCLE_API_KEY;
  if (!apiKey) throw new Error("CIRCLE_API_KEY is required.");

  console.log("Registering Entity Secret...");
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const entitySecret = crypto.randomBytes(32).toString("hex");
  await registerEntitySecretCiphertext({
    apiKey,
    entitySecret,
    recoveryFileDownloadPath: OUTPUT_DIR,
  });
  const envPath = path.join(__dirname, ".env");
  fs.appendFileSync(envPath, `\nCIRCLE_ENTITY_SECRET=${entitySecret}\n`);
  console.log("Entity Secret registered.");

  const client = initiateDeveloperControlledWalletsClient({ apiKey, entitySecret });
  const walletSet = (await client.createWalletSet({ name: WALLET_SET_NAME })).data?.walletSet;
  if (!walletSet?.id) throw new Error("Wallet Set creation failed.");
  console.log("Wallet Set ID:", walletSet.id);

  const wallet = (await client.createWallets({
    walletSetId: walletSet.id,
    blockchains: ["ARC-TESTNET"],
    count: 1,
    accountType: "EOA",
  })).data?.wallets?.[0];
  if (!wallet) throw new Error("Wallet creation failed.");
  console.log("Wallet Address:", wallet.address);

  fs.appendFileSync(envPath, `CIRCLE_WALLET_ADDRESS=${wallet.address}\n`);
  fs.writeFileSync(path.join(OUTPUT_DIR, "wallet-info.json"), JSON.stringify(wallet, null, 2));

  console.log("\nFund your wallet:");
  console.log("  1. Go to https://faucet.circle.com");
  console.log("  2. Select Arc Testnet");
  console.log(`  3. Paste: ${wallet.address}`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await new Promise<void>((resolve) => rl.question("\nPress Enter after funding... ", () => { rl.close(); resolve(); }));
  console.log("Done!");
}

main().catch((err) => { console.error("Error:", err.message); process.exit(1); });

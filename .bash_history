curl -sL https://raw.githubusercontent.com/FASHAKING/Billions-verified-agent-installer/main/install-agent.sh | bash
node --version
ls ~/dev-controlled-projects
cat ~/dev-controlled-projects/.env
cat ~/dev-controlled-projects/.env | grep BLOCKCHAIN
ls ~/dev-controlled-projects/output
cd ~/dev-controlled-projects
echo "CIRCLE_WALLET_BLOCKCHAIN=ARC-TESTNET" >> .env
cat ~/dev-controlled-projects/output/wallet-info.json
ls ~/dev-controlled-projects/output
cd ~/dev-controlled-projects
node --env-file=.env --import=tsx -e "
import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
const client = initiateDeveloperControlledWalletsClient({ apiKey: process.env.CIRCLE_API_KEY, entitySecret: process.env.CIRCLE_ENTITY_SECRET });
const res = await client.listWallets({});
res.data?.wallets?.forEach(w => console.log(w.address, w.blockchain));
"
node --env-file=.env --import=tsx -e "
import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
const client = initiateDeveloperControlledWalletsClient({ apiKey: process.env.CIRCLE_API_KEY, entitySecret: process.env.CIRCLE_ENTITY_SECRET });
const wallets = (await client.listWallets({})).data?.wallets;
const walletSetId = wallets?.[0]?.walletSetId;
const res = await client.createWallets({ walletSetId, blockchains: ['ARC-TESTNET'], count: 1, accountType: 'EOA' });
console.log('Recipient:', res.data?.wallets?.[0]?.address);
"
sed -i 's/0xYOUR_RECIPIENT_ADDRESS/0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b/' ~/dev-controlled-projects/send-assets.ts
cat > ~/dev-controlled-projects/send-assets.ts << 'EOF'
import {
  initiateDeveloperControlledWalletsClient,
  type TokenBlockchain,
  type EvmBlockchain,
} from "@circle-fin/developer-controlled-wallets";

const RECIPIENT = "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b";

async function main() {
  const { CIRCLE_API_KEY, CIRCLE_ENTITY_SECRET, CIRCLE_WALLET_ADDRESS, CIRCLE_WALLET_BLOCKCHAIN } = process.env;
  if (!CIRCLE_API_KEY || !CIRCLE_ENTITY_SECRET || !CIRCLE_WALLET_ADDRESS || !CIRCLE_WALLET_BLOCKCHAIN) {
    throw new Error("Missing required env variables");
  }

  const client = initiateDeveloperControlledWalletsClient({ apiKey: CIRCLE_API_KEY, entitySecret: CIRCLE_ENTITY_SECRET });

  const wallets = (await client.listWallets({ blockchain: CIRCLE_WALLET_BLOCKCHAIN as EvmBlockchain })).data?.wallets ?? [];
  const wallet = wallets.find(w => w.address === CIRCLE_WALLET_ADDRESS);
  if (!wallet) throw new Error("Wallet not found");
  console.log("Wallet ID:", wallet.id);

  const ARC_TESTNET_USDC = "0x3600000000000000000000000000000000000000";
  const tx = await client.createTransaction({
    blockchain: CIRCLE_WALLET_BLOCKCHAIN as TokenBlockchain,
    walletAddress: wallet.address,
    destinationAddress: RECIPIENT,
    amount: ["1"],
    tokenAddress: ARC_TESTNET_USDC,
    fee: { type: "level", config: { feeLevel: "MEDIUM" } },
  });

  const txId = tx.data?.id;
  if (!txId) throw new Error("Transaction failed");
  console.log("Transaction ID:", txId);

  const terminal = new Set(["COMPLETE", "FAILED", "CANCELLED", "DENIED"]);
  let state = tx.data?.state;
  while (!state || !terminal.has(state)) {
    await new Promise(r => setTimeout(r, 3000));
    const poll = await client.getTransaction({ id: txId });
    state = poll.data?.transaction?.state;
    console.log("State:", state);
  }
  console.log("Done! Final state:", state);
}

main().catch(err => { console.error(err.message); process.exit(1); });
EOF

cd ~/dev-controlled-projects
node --env-file=.env --import=tsx send-assets.ts
cd ~/dev-controlled-projects
cat > ~/dev-controlled-projects/send-assets.ts << 'EOF'
import {
  initiateDeveloperControlledWalletsClient,
  type TokenBlockchain,
  type EvmBlockchain,
} from "@circle-fin/developer-controlled-wallets";

const DESTINATION_ADDRESS = "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b";
const TRANSFER_AMOUNT_USDC = "0.5";
const ARC_TESTNET_USDC = "0x3600000000000000000000000000000000000000";

async function main() {
  const { CIRCLE_API_KEY: apiKey, CIRCLE_ENTITY_SECRET: entitySecret, CIRCLE_WALLET_ADDRESS: walletAddress, CIRCLE_WALLET_BLOCKCHAIN: blockchain } = process.env;
  if (!apiKey || !entitySecret || !walletAddress || !blockchain) throw new Error("Missing required env variables");

  const client = initiateDeveloperControlledWalletsClient({ apiKey, entitySecret });

  const deriveResponse = await client.deriveWalletByAddress({
    sourceBlockchain: blockchain as EvmBlockchain,
    walletAddress,
    targetBlockchain: blockchain as EvmBlockchain,
  });
  const walletId = deriveResponse.data?.wallet?.id;
  if (!walletId) throw new Error("deriveWalletByAddress: no wallet id in response");

  console.log("Sender address:", walletAddress);
  console.log("Recipient address:", DESTINATION_ADDRESS);
  console.log(`\nSending ${TRANSFER_AMOUNT_USDC} USDC to recipient...`);

  const txResponse = await client.createTransaction({
    blockchain: blockchain as TokenBlockchain,
    walletAddress,
    destinationAddress: DESTINATION_ADDRESS,
    amount: [TRANSFER_AMOUNT_USDC],
    tokenAddress: ARC_TESTNET_USDC,
    fee: { type: "level", config: { feeLevel: "MEDIUM" } },
  });

  const txId = txResponse.data?.id;
  if (!txId) throw new Error("Transaction creation failed: no ID returned");
  console.log("Transaction ID:", txId);

  let currentState: string | undefined = txResponse.data?.state;
  while (!currentState || !["COMPLETE", "FAILED", "CANCELLED", "DENIED"].includes(currentState)) {
    await new Promise(r => setTimeout(r, 3000));
    const poll = await client.getTransaction({ id: txId });
    const tx = poll.data?.transaction;
    currentState = tx?.state;
    console.log("Transaction state:", currentState);
    if (currentState === "COMPLETE" && tx?.txHash) {
      console.log(`Explorer: https://testnet.arcscan.app/tx/${tx.txHash}`);
    }
  }
  if (currentState !== "COMPLETE") throw new Error(`Transaction ended in state: ${currentState}`);

  // Verify balance
  console.log("\nToken Balances:");
  const balanceResponse = await client.getWalletTokenBalance({ id: walletId });
  const tokenBalances = balanceResponse.data?.tokenBalances;
  if (!tokenBalances || tokenBalances.length === 0) {
    console.log("  No token balances found.");
  } else {
    for (const balance of tokenBalances) {
      console.log(`  ${balance.token?.symbol ?? "Unknown"}: ${balance.amount}`);
    }
  }

  // List outbound transactions
  console.log("\nOutbound Transactions:");
  const txListResponse = await client.listTransactions({ walletIds: [walletId], txType: "OUTBOUND" });
  const transactions = txListResponse.data?.transactions;
  if (!transactions || transactions.length === 0) {
    console.log("  No outbound transactions found.");
  } else {
    for (const tx of transactions) {
      console.log(`  TX: https://testnet.arcscan.app/tx/${tx.txHash}`);
      console.log(`    To: ${tx.destinationAddress}`);
      console.log(`    Amount: ${tx.amounts?.join(", ") ?? "—"}`);
      console.log(`    State: ${tx.state}`);
      console.log(`    Date: ${tx.createDate}`);
      console.log();
    }
  }
}

main().catch(err => { console.error("Error:", err.message || err); process.exit(1); });
EOF

cd ~/dev-controlled-projects
node --env-file=.env --import=tsx send-assets.ts
cd ~/dev-controlled-projects
node --env-file=.env --import=tsx -e "
import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
const client = initiateDeveloperControlledWalletsClient({ apiKey: process.env.CIRCLE_API_KEY, entitySecret: process.env.CIRCLE_ENTITY_SECRET });
const wallets = (await client.listWallets({})).data?.wallets;
const walletId = wallets?.[0]?.id;
const txs = (await client.listTransactions({ walletIds: [walletId], txType: 'INBOUND' })).data?.transactions;
txs?.forEach(tx => console.log('Inbound:', tx.amounts, tx.state, tx.createDate));
"
cd ~/dev-controlled-projects
node --env-file=.env --import=tsx -e "
import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
const client = initiateDeveloperControlledWalletsClient({ apiKey: process.env.CIRCLE_API_KEY, entitySecret: process.env.CIRCLE_ENTITY_SECRET });
const wallets = (await client.listWallets({})).data?.wallets;
const wallet = wallets?.find(w => w.address === process.env.CIRCLE_WALLET_ADDRESS);
const txs = (await client.listTransactions({ walletIds: [wallet.id], txType: 'INBOUND' })).data?.transactions;
txs?.forEach(tx => console.log('Inbound:', tx.amounts, tx.state, tx.createDate));
"
curl -s "https://api-testnet.snowtrace.io
curl "https://api.routescan.io/v2/network/testnet/evm/43113/address/0xda3e28e09a9d8d04f12db198be58126957d1f5d1/transactions"
export API_KEY=TEST_API_KEY:459de9d35d7bb40875fb40de59e4cc67:e0e91035319ed76bf55b7d580add3156
curl -s "https://api.circle.com/v1/w3s/contracts/019d83d5-0cac-7c30-b0ce-df7e91912dfa"   -H "Authorization: Bearer $API_KEY"
curl -s "https://api.circle.com/v1/w3s/contracts/019d83d5-0cac-7c30-b0ce-df7e91912dfa"   -H "Authorization: Bearer $API_KEY"
echo $API_KEY
export API_KEY=$(echo $API_KEY | sed 's/TEST_API_KEY://')
curl -s "https://api.circle.com/v1/w3s/contracts/019d83d5-0cac-7c30-b0ce-df7e91912dfa"   -H "Authorization: Bearer $API_KEY"
npm install @circle-fin/smart-contract-platform --save
echo $API_KEY
curl -s "https://api.circle.com/v1/w3s/contracts/019d83d5-0cac-7c30-b0ce-df7e91912dfa"   -H "Authorization: Bearer $API_KEY" | python3 -m json.tool
curl -v "https://api.circle.com/v1/w3s/contracts/019d83d5-0cac-7c30-b0ce-df7e91912dfa"   -H "Authorization: Bearer $API_KEY"
echo "nameserver 8.8.8.8" > $PREFIX/etc/resolv.conf
cd ~/simple-storage-app && node server.js
curl ifconfig.me
sed -i 's|TEST_API_KEY:42a3e57d6b2ad1a246f150dbecf32fde:cb76606e413dd17a797120386fad4e59|TEST_API_KEY:bd38411fa1637042820281cf83d584a1:89b6a7407da0024d848f05b6d965b2f8|g' ~/simple-storage-app/public/index.html
cd ~/simple-storage-app && node server.js
find ~/dev-controlled-projects -name "*.pem" -o -name "*.key" -o -name "private*" 2>/dev/null
ls ~/dev-controlled-projects/
ls ~/dev-controlled-projects/output/
cat ~/dev-controlled-projects/output/wallet-info.json
cat ~/dev-controlled-projects/create-wallet.ts | grep -i "secret\|entity\|cipher"
cat ~/dev-controlled-projects/.env
cd ~/simple-storage-app && node -e "
const crypto=require('crypto');
const fs=require('fs');
const pub=fs.readFileSync('pubkey.pem','utf8');
const secret=Buffer.from('b6171cc1e40d950a8f206717d5e79ccd83907d8ef59443a1ca851c87ed538568','hex');
const e=crypto.publicEncrypt({key:pub,padding:crypto.constants.RSA_PKCS1_OAEP_PADDING,oaepHash:'sha256'},secret);
console.log(e.toString('base64'));
"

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

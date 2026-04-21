const { ethers } = require("ethers");

const PRIVATE_KEY = "0x353ef6f9a8d4683b6952e937618f2e26a5b5a71a84b2f137fe768be18b3d8559";
const RPC_URL = "https://rpc.testnet.arc.network";

const ABI = [];
const BYTECODE = "0x608060405234801561001057600080fd5b5060405161001d90610059565b604051809103906000f080158015610039573d6000803e3d6000fd5b50600080546001600160a01b0319166001600160a01b0392909216919091179055610066565b6000fd5b603f8061007360003960";

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  console.log("Deploying from:", wallet.address);
  const balance = await provider.getBalance(wallet.address);
  console.log("Balance:", ethers.formatUnits(balance, 6), "USDC");
}

main().catch(console.error);

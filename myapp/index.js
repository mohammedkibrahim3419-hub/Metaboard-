const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

async function main() {
  const block = await provider.getBlockNumber();
  console.log("Latest block:", block);
}

main();

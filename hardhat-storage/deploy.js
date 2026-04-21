const { ethers } = require("ethers");
const solc = require("solc");
const fs = require("fs");

const source = fs.readFileSync("contracts/SimpleStorage.sol", "utf8");
const input = {
  language: "Solidity",
  sources: { "SimpleStorage.sol": { content: source } },
  settings: { outputSelection: { "*": { "*": ["abi", "evm.bytecode"] } } }
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));
const contract = output.contracts["SimpleStorage.sol"]["SimpleStorage"];
const abi = contract.abi;
const bytecode = contract.evm.bytecode.object;

async function deploy() {
  const provider = new ethers.JsonRpcProvider("https://rpc.testnet.arc.network");
  const wallet = new ethers.Wallet(process.env.PKEY, provider);
  const factory = new ethers.ContractFactory(abi, bytecode, wallet);
  console.log("Deploying...");
  const deployed = await factory.deploy();
  await deployed.waitForDeployment();
  console.log("Contract deployed at:", await deployed.getAddress());
}

deploy().catch(console.error);

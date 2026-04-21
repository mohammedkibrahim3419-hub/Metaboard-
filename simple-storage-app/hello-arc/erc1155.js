const { ethers } = require("ethers");
const solc = require("solc");

const PRIVATE_KEY = "0x353ef6f9a8d4683b6952e937618f2e26a5b5a71a84b2f137fe768be18b3d8559";
const RPC_URL = "https://rpc.testnet.arc.network";

const source = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ArcMultiToken {
    mapping(uint256 => mapping(address => uint256)) public balanceOf;
    mapping(address => mapping(address => bool)) public isApprovedForAll;

    event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value);
    event ApprovalForAll(address indexed account, address indexed operator, bool approved);

    function mint(address to, uint256 id, uint256 amount) public {
        balanceOf[id][to] += amount;
        emit TransferSingle(msg.sender, address(0), to, id, amount);
    }

    function mintBatch(address to, uint256[] memory ids, uint256[] memory amounts) public {
        for (uint256 i = 0; i < ids.length; i++) {
            balanceOf[ids[i]][to] += amounts[i];
            emit TransferSingle(msg.sender, address(0), to, ids[i], amounts[i]);
        }
    }

    function safeTransferFrom(address from, address to, uint256 id, uint256 amount) public {
        require(from == msg.sender || isApprovedForAll[from][msg.sender], "Not approved");
        require(balanceOf[id][from] >= amount, "Insufficient balance");
        balanceOf[id][from] -= amount;
        balanceOf[id][to] += amount;
        emit TransferSingle(msg.sender, from, to, id, amount);
    }
}
`;

const input = {
    language: "Solidity",
    sources: { "ArcMultiToken.sol": { content: source } },
    settings: { outputSelection: { "*": { "*": ["abi", "evm.bytecode"] } } }
};

async function main() {
    const output = JSON.parse(solc.compile(JSON.stringify(input)));
    const contract = output.contracts["ArcMultiToken.sol"]["ArcMultiToken"];
    const abi = contract.abi;
    const bytecode = "0x" + contract.evm.bytecode.object;

    console.log("Compiled successfully!");

    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    const factory = new ethers.ContractFactory(abi, bytecode, wallet);
    const deployed = await factory.deploy();
    console.log("Deploying ERC1155...");
    await deployed.waitForDeployment();

    const address = await deployed.getAddress();
    console.log("ERC1155 deployed to:", address);

    // Mint 3 different tokens
    console.log("Minting Token ID 1 (Gold) x100...");
    const tx1 = await deployed.mint(wallet.address, 1, 100);
    await tx1.wait();

    console.log("Minting Token ID 2 (Silver) x200...");
    const tx2 = await deployed.mint(wallet.address, 2, 200);
    await tx2.wait();

    console.log("Minting Token ID 3 (Bronze) x500...");
    const tx3 = await deployed.mint(wallet.address, 3, 500);
    await tx3.wait();

    const gold = await deployed.balanceOf(1, wallet.address);
    const silver = await deployed.balanceOf(2, wallet.address);
    const bronze = await deployed.balanceOf(3, wallet.address);

    console.log("Gold balance:", gold.toString());
    console.log("Silver balance:", silver.toString());
    console.log("Bronze balance:", bronze.toString());
    console.log("View: https://testnet.arcscan.app/address/" + address);
}

main().catch(console.error);

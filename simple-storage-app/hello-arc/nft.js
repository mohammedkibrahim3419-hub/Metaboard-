const { ethers } = require("ethers");
const solc = require("solc");

const PRIVATE_KEY = "0x353ef6f9a8d4683b6952e937618f2e26a5b5a71a84b2f137fe768be18b3d8559";
const RPC_URL = "https://rpc.testnet.arc.network";

const source = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ArcNFT {
    string public name = "ArcNFT";
    string public symbol = "ANFT";
    mapping(uint256 => address) public ownerOf;
    mapping(address => uint256) public balanceOf;

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);

    function mint(address to, uint256 tokenId) public {
        require(ownerOf[tokenId] == address(0), "Already minted");
        ownerOf[tokenId] = to;
        balanceOf[to]++;
        emit Transfer(address(0), to, tokenId);
    }
}
`;

const input = {
    language: "Solidity",
    sources: { "ArcNFT.sol": { content: source } },
    settings: { outputSelection: { "*": { "*": ["abi", "evm.bytecode"] } } }
};

async function main() {
    const output = JSON.parse(solc.compile(JSON.stringify(input)));
    const contract = output.contracts["ArcNFT.sol"]["ArcNFT"];
    const abi = contract.abi;
    const bytecode = "0x" + contract.evm.bytecode.object;

    console.log("Compiled successfully!");

    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    const factory = new ethers.ContractFactory(abi, bytecode, wallet);
    const deployed = await factory.deploy();
    console.log("Deploying...");
    await deployed.waitForDeployment();

    const address = await deployed.getAddress();
    console.log("NFT Contract deployed to:", address);

    const tx = await deployed.mint(wallet.address, 1);
    await tx.wait();
    console.log("NFT #1 minted!");
    console.log("View: https://testnet.arcscan.app/address/" + address);
}

main().catch(console.error);

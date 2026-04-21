from solcx import compile_standard, set_solc_version
import json

set_solc_version('0.8.20')

with open('MerchantTreasury.sol', 'r') as f:
    source = f.read()

compiled = compile_standard({
    "language": "Solidity",
    "sources": {"MerchantTreasury.sol": {"content": source}},
    "settings": {
        "outputSelection": {
            "*": {"*": ["abi", "evm.bytecode"]}
        }
    }
})

with open('output.json', 'w') as f:
    json.dump(compiled, f, indent=2)

contract = compiled['contracts']['MerchantTreasury.sol']['MerchantTreasuryUSDC']
print("=== ABI ===")
print(json.dumps(contract['abi']))
print("\n=== BYTECODE ===")
print("0x" + contract['evm']['bytecode']['object'])

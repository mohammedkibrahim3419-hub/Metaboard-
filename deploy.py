from web3 import Web3

RPC = "https://rpc.testnet.arc.network"
w3 = Web3(Web3.HTTPProvider(RPC))
print("Connected:", w3.is_connected())

PRIVATE_KEY = "0xYOUR_PRIVATE_KEY_HERE"
account = w3.eth.account.from_key(PRIVATE_KEY)
print("Wallet:", account.address)
bal = w3.eth.get_balance(account.address)
print("Balance:", w3.from_wei(bal, 'ether'), "USDC")

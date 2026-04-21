import json, uuid

data = {
    'idempotencyKey': str(uuid.uuid4()),
    'contractAddress': '0xda3e28e09a9d8d04f12db198be58126957d1f5d1',
    'walletId': 'd987f2bf-e2d4-5c1a-aabe-3a0d1f4f2c9c',
    'abiFunctionSignature': 'mint(address,uint256,uint256,bytes)',
    'abiParameters': ['0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b', '1', '1', '0x'],
    'blockchain': 'ARC-TESTNET',
    'entitySecretCiphertext': 'YOUR_CIPHERTEXT_HERE',
    'feeLevel': 'MEDIUM'
}
open('/data/data/com.termux/files/home/body.json', 'w').write(json.dumps(data))
print('done')

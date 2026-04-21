curl -X POST https://api.circle.com/v1/w3s/developer/transactions/contractExecution \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"abiFunctionSignature":"mint(address,uint256,uint256,bytes)","abiParameters":["0xad47a96B4853fE8b15b937529A112Dff9236bEc1","2","1","0x"],"contractAddress":"0xda3e28e09a9d8d04f12db198be58126957d1f5d1","blockchain":"AVAX-FUJI","walletId":"d987f2bf-e2d4-5c1a-aabe-3a0d1f4f2c9c","fee":{"type":"EIP1559","config":{"maxFee":"2","priorityFee":"1"}}}'

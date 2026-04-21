curl -s -X POST "https://api.circle.com/v1/w3s/contracts/templates/aea21da6-0aa2-4971-9a1a-5098842b1248/deploy" \
-H "Content-Type: application/json" \
-H "Authorization: Bearer 8342689d46178860624985b9ab8e1ec1:8efaf6caf26bf57f015ae6b1a3c55fcc" \
-d '{
  "idempotencyKey": "deploy-unique-001",
  "name": "MyERC1155Contract",
  "walletId": "d987f2bf-e2d4-5c1a-aabe-3a0d1f4f2c9c",
  "blockchain": "AVAX-FUJI",
  "entitySecretCiphertext": "b6171cc1e40d950a8f206717d5e79ccd83907d8ef59443a1ca851c87ed538568",
  "feeLevel": "MEDIUM",
  "templateParameters": {
    "name": "MyERC1155Contract",
    "defaultAdmin": "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b",
    "primarySaleRecipient": "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b",
    "royaltyRecipient": "0x3f64802d2ef3fe1e0ea4bfc52faf030831ed026b",
    "royaltyPercent": 0
  }
}'

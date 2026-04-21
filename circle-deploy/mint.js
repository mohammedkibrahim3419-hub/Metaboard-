import { randomUUID } from "crypto";
import "dotenv/config";

const res = await fetch("https://api.circle.com/v1/w3s/developer/contracts/executions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.CIRCLE_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    idempotencyKey: randomUUID(),
    contractId: "019da70b-e0a9-7a1f-a2bd-c8769b7b1fb4",
    walletId: "c67275a2-affa-55cb-ae10-b044057b4148",
    functionName: "mintTo",
    functionParameters: [
      { type: "address", value: "0x72b9b055be16d0dfc52f277c9f56164035128be1" },
      { type: "uint256", value: "1000000000000000000000" }
    ],
    fee: { type: "level", config: { feeLevel: "MEDIUM" } }
  })
});

console.log("Result:", JSON.stringify(await res.json(), null, 2));

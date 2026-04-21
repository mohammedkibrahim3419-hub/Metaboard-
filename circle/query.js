const API_KEY = "TEST_API_KEY:8342689d46178860624985b9ab8e1ec1:8efaf6caf26bf57f015ae6b1a3c55fcc";
const BASE = "https://api.circle.com/v1/w3s";

async function main() {
  const [w, t] = await Promise.all([
    fetch(`${BASE}/wallets?pageSize=10`, { headers: { Authorization: `Bearer ${API_KEY}` } }).then(r => r.json()),
    fetch(`${BASE}/transactions?pageSize=10`, { headers: { Authorization: `Bearer ${API_KEY}` } }).then(r => r.json()),
  ]);
  console.log("\n=== WALLETS ===");
  (w.data?.wallets||[]).forEach(w => console.log(`${w.name||w.id} | ${w.blockchain} | ${w.state}`));
  console.log("\n=== TRANSACTIONS ===");
  (t.data?.transactions||[]).forEach(t => console.log(`${t.transactionType} | ${t.state} | ${t.amounts?.[0]||"—"}`));
}
main().catch(console.error);

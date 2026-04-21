const API_KEY = "TEST_API_KEY:8342689d46178860624985b9ab8e1ec1:8efaf6caf26bf57f015ae6b1a3c55fcc";
const BASE = "https://api.circle.com/v1/w3s";
const C = { reset:"\x1b[0m",bold:"\x1b[1m",dim:"\x1b[2m",cyan:"\x1b[36m",green:"\x1b[32m",yellow:"\x1b[33m",red:"\x1b[31m",magenta:"\x1b[35m",blue:"\x1b[34m" };
const c = (col,t) => `${C[col]}${t}${C.reset}`;
const bold = t => `${C.bold}${t}${C.reset}`;
const dim = t => `${C.dim}${t}${C.reset}`;
const pad = (s,l) => { s=String(s??"—"); return s.length>l?s.slice(0,l-1)+"…":s.padEnd(l); };
const shortId = id => id?`${id.slice(0,8)}…${id.slice(-4)}`:"—";
const fDate = iso => { if(!iso)return"—"; const d=new Date(iso); return `${d.toLocaleDateString()} ${d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`; };
const stateCol = s => { const m={COMPLETE:"green",CONFIRMED:"green",LIVE:"green",INITIATED:"yellow",PENDING_RISK_SCREENING:"yellow",SENT:"yellow",FAILED:"red"}; return c(m[s]||"dim",s); };
const txIcon = t => t==="INBOUND"?c("green","▼ IN "):t==="OUTBOUND"?c("red","▲ OUT"):c("blue","◆ CTR");
const get = path => fetch(`${BASE}${path}`,{headers:{Authorization:`Bearer ${API_KEY}`}}).then(r=>r.json());
const line = (ch="─",n=58) => dim(ch.repeat(n));

async function main() {
  console.clear();
  console.log(c("cyan","\n╔══════════════════════════════════════════════════════════╗"));
  console.log(c("cyan","║") + bold(c("cyan","          ◈  CIRCLE DEV DASHBOARD  ◈               ")) + c("cyan","║"));
  console.log(c("cyan","╚══════════════════════════════════════════════════════════╝"));
  console.log(dim(`  ${new Date().toLocaleString()} · api.circle.com\n`));

  process.stdout.write(c("cyan","  ↻ Fetching...\r"));
  const [wRes,tRes] = await Promise.all([get("/wallets?pageSize=50"),get("/transactions?pageSize=50")]);
  process.stdout.write("                \r");

  const wallets = wRes.data?.wallets||[];
  const txs = tRes.data?.transactions||[];
  const live = wallets.filter(w=>w.state==="LIVE").length;
  const done = txs.filter(t=>["COMPLETE","CONFIRMED"].includes(t.state)).length;
  const pend = txs.filter(t=>["INITIATED","PENDING_RISK_SCREENING","SENT"].includes(t.state)).length;
  const fail = txs.filter(t=>t.state==="FAILED").length;
  const totalIn = txs.filter(t=>t.transactionType==="INBOUND").reduce((s,t)=>s+parseFloat(t.amounts?.[0]||0),0);
  const totalOut = txs.filter(t=>t.transactionType==="OUTBOUND").reduce((s,t)=>s+parseFloat(t.amounts?.[0]||0),0);
  const chains=[...new Set(wallets.map(w=>w.blockchain).filter(Boolean))];

  console.log(c("cyan","  ┌─ SUMMARY ──────────────────────────────────────────────┐"));
  console.log(c("cyan","  │ ") + `Wallets  ${c("green",live+" LIVE")} / ${wallets.length} total   Chains: ${c("cyan",chains.join(", ")||"—")}`);
  console.log(c("cyan","  │ ") + `Txs      ${c("green",done+" complete")}  ${c("yellow",pend+" pending")}  ${c("red",fail+" failed")}`);
  console.log(c("cyan","  │ ") + `Volume   ${c("green","▼ +"+totalIn.toFixed(2)+" received")}   ${c("red","▲ −"+totalOut.toFixed(2)+" sent")}`);
  console.log(c("cyan","  └────────────────────────────────────────────────────────┘\n"));

  console.log(bold(c("magenta","  ◈ WALLETS")) + dim(` (${wallets.length})`));
  console.log("  "+line());
  wallets.forEach((w,i) => {
    console.log(`  ${c("cyan",pad(shortId(w.id),14))}  ${pad(w.blockchain||"—",16)}  ${stateCol(w.state)}  ${dim(w.name||"")}`);
    if(w.address) console.log(`  ${dim("addr:")} ${c("blue",w.address)}`);
    if(i<wallets.length-1) console.log("  "+dim("·".repeat(58)));
  });

  console.log("\n"+bold(c("cyan","  ↔ TRANSACTIONS")) + dim(` (${txs.length})`));
  console.log("  "+line());
  console.log("  "+dim(pad("TYPE",7))+"  "+dim(pad("AMT",9))+"  "+dim(pad("STATE",10))+"  "+dim(pad("DATE",18))+"  "+dim("ID"));
  console.log("  "+line());
  txs.forEach((t,i) => {
    const amt = t.amounts?.[0]?(t.transactionType==="INBOUND"?c("green","+"+t.amounts[0]):c("red","−"+t.amounts[0])):"—";
    console.log(`  ${txIcon(t.transactionType)}  ${pad(amt,9)}  ${pad(stateCol(t.state),10)}  ${dim(fDate(t.createDate))}  ${dim(shortId(t.id))}`);
    if(t.txHash) console.log(`  ${dim("hash: "+t.txHash.slice(0,18)+"…"+t.txHash.slice(-6))}`);
    if(i<txs.length-1) console.log("  "+dim("·".repeat(58)));
  });

  console.log("\n  "+line("═"));
  console.log(dim(`  ✓ Done · ${wallets.length} wallets · ${txs.length} txs · ${new Date().toLocaleTimeString()}`));
  console.log("  "+line("═")+"\n");
}

main().catch(e => console.error(c("red","\n  ✗ "+e.message)));

const express = require("express");
const app = express();
app.use(express.json());

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Circle Dashboard</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.2/babel.min.js"></script>
<style>
:root{--bg:#07080f;--surface:rgba(255,255,255,0.04);--border:rgba(255,255,255,0.08);--cyan:#00f5d4;--blue:#4361ee;--purple:#7b2fff;--pink:#f72585;--yellow:#ffd60a;--green:#06d6a0;--red:#ff4d6d;--text:#f0f0f8;--muted:rgba(240,240,248,0.45);--font:'Syne',sans-serif;--mono:'JetBrains Mono',monospace;}
*{margin:0;padding:0;box-sizing:border-box;}
body{background:var(--bg);color:var(--text);font-family:var(--font);min-height:100vh;}
body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 80% 50% at 10% 20%,rgba(67,97,238,0.15) 0%,transparent 60%),radial-gradient(ellipse 60% 60% at 90% 80%,rgba(0,245,212,0.1) 0%,transparent 60%);}
body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:radial-gradient(circle,rgba(255,255,255,0.05) 1px,transparent 1px);background-size:28px 28px;}
#root{position:relative;z-index:1;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.1);border-radius:3px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}
@keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel">
const{useState,useEffect,useCallback}=React;
const fetcher=async(path,key)=>{const r=await fetch("/api"+path,{headers:{"x-circle-key":key}});if(!r.ok)throw new Error(r.status);return r.json();};
const S={
  app:{display:"flex",minHeight:"100vh"},
  sidebar:{width:200,flexShrink:0,padding:"24px 14px",borderRight:"1px solid rgba(255,255,255,0.08)",display:"flex",flexDirection:"column",gap:6,background:"rgba(7,8,15,0.9)",backdropFilter:"blur(20px)",position:"sticky",top:0,height:"100vh"},
  main:{flex:1,padding:"24px 20px",display:"flex",flexDirection:"column",gap:20,overflowY:"auto"},
  panel:{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,overflow:"hidden",animation:"fadeUp 0.4s ease both"},
  ph:{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between"},
  nav:(a)=>({display:"flex",alignItems:"center",gap:8,padding:"9px 10px",borderRadius:9,cursor:"pointer",fontSize:13,fontWeight:600,color:a?"#00f5d4":"rgba(240,240,248,0.45)",background:a?"linear-gradient(135deg,rgba(67,97,238,0.2),rgba(0,245,212,0.1))":"transparent",border:"1px solid "+(a?"rgba(0,245,212,0.2)":"transparent")}),
  pill:(s)=>{const m={COMPLETE:{background:"rgba(6,214,160,0.15)",color:"#06d6a0",border:"1px solid rgba(6,214,160,0.3)"},CONFIRMED:{background:"rgba(6,214,160,0.15)",color:"#06d6a0",border:"1px solid rgba(6,214,160,0.3)"},LIVE:{background:"rgba(6,214,160,0.15)",color:"#06d6a0",border:"1px solid rgba(6,214,160,0.3)"},INITIATED:{background:"rgba(255,214,10,0.12)",color:"#ffd60a",border:"1px solid rgba(255,214,10,0.3)"},SENT:{background:"rgba(67,97,238,0.15)",color:"#7b9fff",border:"1px solid rgba(67,97,238,0.3)"},FAILED:{background:"rgba(255,77,109,0.12)",color:"#ff4d6d",border:"1px solid rgba(255,77,109,0.3)"},INACTIVE:{background:"rgba(255,255,255,0.06)",color:"rgba(240,240,248,0.4)",border:"1px solid rgba(255,255,255,0.1)"}};const st=m[s]||m.INACTIVE;return{...st,fontSize:10,fontFamily:"var(--mono)",fontWeight:600,padding:"3px 8px",borderRadius:20};},
  btn:(v)=>({padding:"8px 16px",borderRadius:9,fontFamily:"var(--font)",fontSize:13,fontWeight:700,cursor:"pointer",border:"none",...(v==="primary"?{background:"linear-gradient(135deg,#4361ee,#00f5d4)",color:"#fff",boxShadow:"0 4px 16px rgba(67,97,238,0.35)"}:{background:"rgba(255,255,255,0.04)",color:"rgba(240,240,248,0.6)",border:"1px solid rgba(255,255,255,0.08)"})}),
  input:{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:9,padding:"9px 12px",fontFamily:"var(--mono)",fontSize:12,color:"#f0f0f8",outline:"none",width:"100%"},
};
const Sk=({h=16,w="100%"})=><div style={{height:h,width:w,borderRadius:6,background:"linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%)",backgroundSize:"800px 100%",animation:"shimmer 1.4s infinite linear"}}/>;
const TxRow=({tx})=>{const isIn=tx.transactionType==="INBOUND";const amt=tx.amounts?.[0];return(<div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid rgba(255,255,255,0.05)",cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.03)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}><div style={{width:34,height:34,borderRadius:9,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,background:isIn?"rgba(6,214,160,0.15)":"rgba(255,77,109,0.12)"}}>{isIn?"📥":"📤"}</div><div style={{flex:1,minWidth:0}}><div style={{fontSize:10,fontFamily:"var(--mono)",color:"var(--muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{tx.id}</div><div style={{fontSize:13,fontWeight:600}}>{tx.transactionType}</div></div><div style={{textAlign:"right",flexShrink:0}}>{amt&&<div style={{fontSize:13,fontWeight:700,fontFamily:"var(--mono)",color:isIn?"#06d6a0":"#ff4d6d"}}>{isIn?"+":"-"}{amt}</div>}<div style={{marginTop:3}}><span style={S.pill(tx.state)}>{tx.state}</span></div></div></div>);};
const WRow=({wallet,idx})=>{const cols=["linear-gradient(135deg,#4361ee,#00f5d4)","linear-gradient(135deg,#7b2fff,#f72585)","linear-gradient(135deg,#ffd60a,#ff4d6d)","linear-gradient(135deg,#06d6a0,#4361ee)"];const label=wallet.name||"Wallet "+(idx+1);const addr=wallet.address||"";return(<div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.05)",cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.03)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}><div style={{width:36,height:36,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff",background:cols[idx%cols.length]}}>{label.slice(0,2).toUpperCase()}</div><div style={{flex:1,minWidth:0}}><div style={{fontSize:13,fontWeight:700}}>{label}</div><div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{addr||"—"}</div></div><div style={{textAlign:"right",flexShrink:0}}><div style={{fontSize:11,fontFamily:"var(--mono)",color:"#00f5d4",marginBottom:4}}>{wallet.blockchain||"—"}</div><span style={S.pill(wallet.state)}>{wallet.state}</span></div></div>);};
const StatCard=({label,value,sub,subColor,icon,gradient,delay})=>(<div style={{...S.panel,padding:18,position:"relative",overflow:"hidden",animationDelay:delay+"s"}}><div style={{position:"absolute",top:0,left:0,right:0,height:2,background:gradient}}/><div style={{position:"absolute",top:14,right:14,fontSize:18,opacity:0.15}}>{icon}</div><div style={{fontSize:10,fontFamily:"var(--mono)",color:"var(--muted)",letterSpacing:"1px",textTransform:"uppercase",marginBottom:8}}>{label}</div><div style={{fontSize:24,fontWeight:800,letterSpacing:-1}}>{value??<Sk h={26} w={70}/>}</div>{sub&&<div style={{fontSize:11,marginTop:5,fontFamily:"var(--mono)",color:subColor||"var(--muted)"}}>{sub}</div>}</div>);
const Login=({onConnect})=>{const[key,setKey]=useState("");const[loading,setLoading]=useState(false);const[err,setErr]=useState("");const go=async()=>{if(!key.trim())return;setLoading(true);setErr("");try{await fetcher("/wallets?pageSize=1",key.trim());onConnect(key.trim());}catch(e){setErr("Connection failed — check your API key.");}setLoading(false);};return(<div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",padding:20}}><div style={{width:"100%",maxWidth:420,animation:"fadeUp 0.4s ease"}}><div style={{textAlign:"center",marginBottom:28}}><div style={{width:48,height:48,borderRadius:12,background:"linear-gradient(135deg,#4361ee,#00f5d4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:800,color:"#fff",margin:"0 auto 14px",boxShadow:"0 0 20px rgba(67,97,238,0.4)"}}>C⬡</div><div style={{fontSize:24,fontWeight:800}}>Circle <span style={{background:"linear-gradient(90deg,#00f5d4,#4361ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Dashboard</span></div><div style={{fontSize:12,color:"var(--muted)",marginTop:6,fontFamily:"var(--mono)"}}>Enter your API key to connect</div></div><div style={{...S.panel,padding:24}}><div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--muted)",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.5px"}}>API Key</div><input style={S.input} type="password" placeholder="TEST_API_KEY:xxxxxxxx..." value={key} onChange={e=>setKey(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/>{err&&<div style={{fontSize:12,color:"#ff4d6d",fontFamily:"var(--mono)",marginTop:8}}>⚠ {err}</div>}<button style={{...S.btn("primary"),width:"100%",marginTop:12,opacity:loading?0.7:1}} onClick={go} disabled={loading}>{loading?"Connecting...":"Connect →"}</button><div style={{fontSize:11,color:"var(--muted)",marginTop:12,fontFamily:"var(--mono)",textAlign:"center",lineHeight:1.7}}>Key is proxied locally on your device only.</div></div></div></div>);};
const Dash=({apiKey,onDisconnect})=>{const[tab,setTab]=useState("overview");const[wallets,setWallets]=useState(null);const[txs,setTxs]=useState(null);const[lid,setLid]=useState("");const[txd,setTxd]=useState(null);const[lle,setLle]=useState("");const[ll,setLl]=useState(false);const[ref,setRef]=useState(false);const[last,setLast]=useState(null);
const load=useCallback(async(sp=false)=>{if(sp)setRef(true);try{const[w,t]=await Promise.all([fetcher("/wallets?pageSize=50",apiKey),fetcher("/transactions?pageSize=50",apiKey)]);setWallets(w.data?.wallets||[]);setTxs(t.data?.transactions||[]);setLast(new Date());}catch(e){}setRef(false);},[apiKey]);
useEffect(()=>{load();},[load]);
const lookup=async()=>{if(!lid.trim())return;setLl(true);setLle("");setTxd(null);try{const r=await fetcher("/transactions/"+lid.trim(),apiKey);setTxd(r.data?.transaction||null);}catch(e){setLle("Not found.");}setLl(false);};
const live=wallets?.filter(w=>w.state==="LIVE").length;const done=txs?.filter(t=>["COMPLETE","CONFIRMED"].includes(t.state)).length;const pend=txs?.filter(t=>["INITIATED","PENDING_RISK_SCREENING","SENT"].includes(t.state)).length;const chains=[...new Set((wallets||[]).map(w=>w.blockchain).filter(Boolean))];
const navs=[{id:"overview",icon:"⬡",label:"Overview"},{id:"transactions",icon:"↔",label:"Transactions",badge:pend>0?pend:null},{id:"wallets",icon:"◈",label:"Wallets"},{id:"lookup",icon:"◎",label:"Tx Lookup"}];
return(<div style={S.app}>
<nav style={S.sidebar}>
  <div style={{display:"flex",alignItems:"center",gap:8,padding:"0 6px 20px",borderBottom:"1px solid rgba(255,255,255,0.08)",marginBottom:6}}>
    <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#4361ee,#00f5d4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,color:"#fff"}}>C⬡</div>
    <div><div style={{fontSize:13,fontWeight:800}}>Circle Dev</div><div style={{fontSize:9,color:"var(--muted)",fontFamily:"var(--mono)"}}>LIVE</div></div>
  </div>
  {navs.map(n=>(<div key={n.id} style={S.nav(tab===n.id)} onClick={()=>setTab(n.id)}><span style={{fontSize:14,width:18,textAlign:"center"}}>{n.icon}</span>{n.label}{n.badge&&<span style={{marginLeft:"auto",background:"#f72585",color:"#fff",fontSize:9,fontFamily:"var(--mono)",padding:"2px 5px",borderRadius:20,fontWeight:600}}>{n.badge}</span>}</div>))}
  <div style={{marginTop:"auto",paddingTop:14,borderTop:"1px solid rgba(255,255,255,0.08)"}}>
    <div style={{display:"flex",alignItems:"center",gap:6,padding:"8px 10px",background:"rgba(6,214,160,0.08)",border:"1px solid rgba(6,214,160,0.2)",borderRadius:9,marginBottom:6}}><div style={{width:6,height:6,borderRadius:"50%",background:"#06d6a0",boxShadow:"0 0 6px #06d6a0",animation:"pulse 2s infinite"}}/><span style={{fontSize:11,fontFamily:"var(--mono)",color:"#06d6a0"}}>Connected</span></div>
    {last&&<div style={{fontSize:9,fontFamily:"var(--mono)",color:"var(--muted)",textAlign:"center",marginBottom:6}}>{last.toLocaleTimeString()}</div>}
    <div style={{...S.nav(false),color:"#ff4d6d"}} onClick={onDisconnect}><span style={{fontSize:14,width:18,textAlign:"center"}}>✕</span>Disconnect</div>
  </div>
</nav>
<main style={S.main}>
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
    <div><div style={{fontSize:22,fontWeight:800,letterSpacing:-0.5}}>{tab==="overview"&&<>Dev <span style={{background:"linear-gradient(90deg,#00f5d4,#4361ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Overview</span></>}{tab==="transactions"&&<>Recent <span style={{background:"linear-gradient(90deg,#f72585,#7b2fff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Transactions</span></>}{tab==="wallets"&&<>Developer <span style={{background:"linear-gradient(90deg,#7b2fff,#00f5d4)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Wallets</span></>}{tab==="lookup"&&<>Tx <span style={{background:"linear-gradient(90deg,#ffd60a,#ff4d6d)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Lookup</span></>}</div><div style={{fontSize:11,color:"var(--muted)",marginTop:3,fontFamily:"var(--mono)"}}>api.circle.com</div></div>
    <button style={{...S.btn("ghost"),opacity:ref?0.5:1}} onClick={()=>load(true)} disabled={ref}>{ref?"↻ Loading...":"↻ Refresh"}</button>
  </div>
  {tab==="overview"&&<>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:14}}>
      <StatCard label="Wallets" value={wallets?wallets.length:null} sub={wallets?live+" live":null} subColor="#06d6a0" icon="⬡" gradient="linear-gradient(90deg,#00f5d4,#4361ee)" delay={0.05}/>
      <StatCard label="Transactions" value={txs?txs.length:null} sub="latest 50" icon="↔" gradient="linear-gradient(90deg,#7b2fff,#f72585)" delay={0.1}/>
      <StatCard label="Completed" value={txs?done:null} sub={txs?pend+" pending":null} subColor={pend>0?"#ffd60a":"#06d6a0"} icon="✓" gradient="linear-gradient(90deg,#06d6a0,#00f5d4)" delay={0.15}/>
      <StatCard label="Chains" value={wallets?chains.length:null} sub={chains.slice(0,2).join(", ")||"—"} icon="◎" gradient="linear-gradient(90deg,#ffd60a,#ff9500)" delay={0.2}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <div style={S.panel}><div style={S.ph}><div style={{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:7}}><div style={{width:7,height:7,borderRadius:"50%",background:"#00f5d4",boxShadow:"0 0 7px #00f5d4"}}/>Recent Txs</div><div style={{fontSize:11,color:"#00f5d4",cursor:"pointer",fontFamily:"var(--mono)"}} onClick={()=>setTab("transactions")}>all →</div></div>{!txs?<div style={{padding:"14px 20px",display:"flex",flexDirection:"column",gap:8}}>{[1,2,3,4].map(i=><Sk key={i} h={40}/>)}</div>:txs.length===0?<div style={{padding:28,textAlign:"center",color:"var(--muted)",fontSize:13}}>No transactions</div>:txs.slice(0,5).map(tx=><TxRow key={tx.id} tx={tx}/>)}</div>
      <div style={S.panel}><div style={S.ph}><div style={{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:7}}><div style={{width:7,height:7,borderRadius:"50%",background:"#7b2fff",boxShadow:"0 0 7px #7b2fff"}}/>Wallets</div><div style={{fontSize:11,color:"#00f5d4",cursor:"pointer",fontFamily:"var(--mono)"}} onClick={()=>setTab("wallets")}>all →</div></div>{!wallets?<div style={{padding:"14px 20px",display:"flex",flexDirection:"column",gap:8}}>{[1,2,3].map(i=><Sk key={i} h={46}/>)}</div>:wallets.length===0?<div style={{padding:28,textAlign:"center",color:"var(--muted)",fontSize:13}}>No wallets</div>:wallets.slice(0,5).map((w,i)=><WRow key={w.id} wallet={w} idx={i}/>)}</div>
    </div>
    {wallets&&wallets.length>0&&<div style={S.panel}><div style={S.ph}><div style={{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:7}}><div style={{width:7,height:7,borderRadius:"50%",background:"#ffd60a",boxShadow:"0 0 7px #ffd60a"}}/>Chain Distribution</div></div><div style={{padding:"18px 20px",display:"flex",flexWrap:"wrap",gap:10}}>{Object.entries(wallets.reduce((a,w)=>{const k=w.blockchain||"Unknown";a[k]=(a[k]||0)+1;return a},{})).map(([chain,count],i)=>{const cs=["#00f5d4","#7b2fff","#ffd60a","#f72585","#06d6a0"];return(<div key={chain} style={{padding:"8px 14px",borderRadius:10,background:"rgba(0,245,212,0.07)",border:"1px solid rgba(0,245,212,0.18)",display:"flex",alignItems:"center",gap:8}}><div style={{width:7,height:7,borderRadius:"50%",background:cs[i%cs.length]}}/><span style={{fontSize:12,fontFamily:"var(--mono)",color:cs[i%cs.length],fontWeight:600}}>{chain}</span><span style={{fontSize:12,fontFamily:"var(--mono)",color:"var(--muted)"}}>×{count}</span></div>);})}</div></div>}
  </>}
  {tab==="transactions"&&<div style={S.panel}><div style={S.ph}><div style={{fontSize:13,fontWeight:700}}>All Transactions <span style={{fontWeight:400,color:"var(--muted)"}}>({txs?.length??"…"})</span></div></div>{!txs?<div style={{padding:"14px 20px",display:"flex",flexDirection:"column",gap:8}}>{[...Array(6)].map((_,i)=><Sk key={i} h={42}/>)}</div>:txs.map(tx=><TxRow key={tx.id} tx={tx}/>)}</div>}
  {tab==="wallets"&&<div style={S.panel}><div style={S.ph}><div style={{fontSize:13,fontWeight:700}}>All Wallets <span style={{fontWeight:400,color:"var(--muted)"}}>({wallets?.length??"…"})</span></div></div>{!wallets?<div style={{padding:"14px 20px",display:"flex",flexDirection:"column",gap:8}}>{[...Array(4)].map((_,i)=><Sk key={i} h={48}/>)}</div>:wallets.map((w,i)=><WRow key={w.id} wallet={w} idx={i}/>)}</div>}
  {tab==="lookup"&&<><div style={{...S.panel,padding:22}}><div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--muted)",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.5px"}}>Transaction ID</div><div style={{display:"flex",gap:10}}><input style={S.input} placeholder="13d05efb-c8c4-56fa..." value={lid} onChange={e=>setLid(e.target.value)} onKeyDown={e=>e.key==="Enter"&&lookup()}/><button style={S.btn("primary")} onClick={lookup} disabled={ll}>{ll?"...":"Fetch →"}</button></div>{lle&&<div style={{marginTop:8,fontSize:12,color:"#ff4d6d",fontFamily:"var(--mono)"}}>⚠ {lle}</div>}</div>{txd&&<div style={{...S.panel,padding:22,background:"linear-gradient(135deg,rgba(67,97,238,0.08),rgba(0,245,212,0.04))",border:"1px solid rgba(0,245,212,0.15)"}}><div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:18}}><div><div style={{fontSize:14,fontWeight:700,color:"#00f5d4"}}>Transaction Details</div><div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--muted)",marginTop:2}}>{txd.id}</div></div><span style={S.pill(txd.state)}>{txd.state}</span></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>{[["Type",txd.transactionType],["Blockchain",txd.blockchain],["Custody",txd.custodyType],["Amount",txd.amounts?.join(", ")||"—"],["Created",txd.createDate?new Date(txd.createDate).toLocaleString():"—"],["Updated",txd.updateDate?new Date(txd.updateDate).toLocaleString():"—"],["Source",txd.sourceAddress||"—"],["Destination",txd.destinationAddress||"—"]].map(([k,v])=>(<div key={k}><div style={{fontSize:10,fontFamily:"var(--mono)",color:"var(--muted)",textTransform:"uppercase",letterSpacing:"1px",marginBottom:3}}>{k}</div><div style={{fontSize:12,fontFamily:"var(--mono)",wordBreak:"break-all"}}>{v}</div></div>))}{txd.txHash&&<div style={{gridColumn:"1/-1"}}><div style={{fontSize:10,fontFamily:"var(--mono)",color:"var(--muted)",textTransform:"uppercase",letterSpacing:"1px",marginBottom:3}}>TX HASH</div><div style={{fontSize:11,fontFamily:"var(--mono)",color:"#00f5d4",wordBreak:"break-all"}}>{txd.txHash}</div></div>}</div></div>}</>}
</main>
</div>);};
const App=()=>{const[key,setKey]=useState(null);return key?<Dash apiKey={key} onDisconnect={()=>setKey(null)}/>:<Login onConnect={setKey}/>;};
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
</script>
</body>
</html>`;

app.get("/", (req, res) => res.send(HTML));

app.use("/api", async (req, res) => {
  const apiKey = req.headers["x-circle-key"];
  if (!apiKey) return res.status(401).json({ error: "Missing API key" });
  const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  const url = `https://api.circle.com/v1/w3s${req.path}${qs}`;
  try {
    const response = await fetch(url, {
      method: req.method,
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: ["POST","PUT","PATCH"].includes(req.method) ? JSON.stringify(req.body) : undefined,
    });
    res.status(response.status).json(await response.json());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, "127.0.0.1", () => console.log("\n✅ Running at http://localhost:3000\n"));

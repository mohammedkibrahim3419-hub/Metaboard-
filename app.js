import 'dotenv/config';
import express from 'express';
import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';

const app = express();
app.use(express.json());

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET,
});

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Kebs DeFi App</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body{font-family:Arial;background:#0f0f1a;color:white;padding:20px}
    h1{color:#7c3aed}
    .card{background:#1a1a2e;padding:20px;border-radius:12px;margin:15px 0}
    button{background:#7c3aed;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;margin:5px}
    input{padding:10px;border-radius:8px;border:1px solid #7c3aed;background:#0f0f1a;color:white;width:100%;margin:5px 0;box-sizing:border-box}
    pre{color:#a78bfa;overflow-x:auto}
  </style>
</head>
<body>
  <h1>⚡ Kebs DeFi App</h1>
  <div class="card">
    <h2>💰 Wallet Balance</h2>
    <input id="walletId" placeholder="Enter Wallet ID"/>
    <button onclick="getBalance()">Check Balance</button>
    <pre id="balanceResult"></pre>
  </div>
  <div class="card">
    <h2>➕ Create Wallet</h2>
    <input id="walletSetId" placeholder="Enter Wallet Set ID"/>
    <button onclick="createWallet()">Create Wallet</button>
    <pre id="createResult"></pre>
  </div>
  <div class="card">
    <h2>🔧 My Wallets</h2>
    <button onclick="listWallets()">List All Wallets</button>
    <pre id="walletsResult"></pre>
  </div>
  <div class="card">
    <h2>💸 Send Payment</h2>
    <input id="sendFrom" placeholder="From Wallet ID"/>
    <input id="sendTo" placeholder="To Address (0x...)"/>
    <input id="sendAmount" placeholder="Amount (e.g. 1.00)"/>
    <input id="sendToken" placeholder="Token (USDC or EURC)" value="USDC"/>
    <button onclick="sendPayment()">Send</button>
    <pre id="sendResult"></pre>
  </div>
  <script>
    async function getBalance(){
      const id=document.getElementById('walletId').value;
      const res=await fetch('/balance?walletId='+id);
      document.getElementById('balanceResult').textContent=JSON.stringify(await res.json(),null,2);
    }
    async function createWallet(){
      const res=await fetch('/create-wallet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({walletSetId:document.getElementById('walletSetId').value})});
      document.getElementById('createResult').textContent=JSON.stringify(await res.json(),null,2);
    }
    async function listWallets(){
      const res=await fetch('/wallets');
      document.getElementById('walletsResult').textContent=JSON.stringify(await res.json(),null,2);
    }
    async function sendPayment(){
      const res=await fetch('/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({walletId:document.getElementById('sendFrom').value,to:document.getElementById('sendTo').value,amount:document.getElementById('sendAmount').value,token:document.getElementById('sendToken').value})});
      document.getElementById('sendResult').textContent=JSON.stringify(await res.json(),null,2);
    }
  </script>
</body>
</html>`);
});

app.get('/balance', async (req, res) => {
  try {
    const balance = await client.getWalletTokenBalance({ id: req.query.walletId });
    res.json(balance.data);
  } catch(err){ res.json({error:err.message}); }
});

app.post('/create-wallet', async (req, res) => {
  try {
    const wallet = await client.createWallets({walletSetId:req.body.walletSetId,blockchains:['ARB-SEPOLIA'],count:1});
    res.json(wallet.data);
  } catch(err){ res.json({error:err.message}); }
});

app.get('/wallets', async (req, res) => {
  try {
    const wallets = await client.listWallets({});
    res.json(wallets.data);
  } catch(err){ res.json({error:err.message}); }
});

app.post('/send', async (req, res) => {
  try {
    const {walletId,to,amount,token} = req.body;
    const result = await client.createTransaction({walletId,amounts:[amount],destinationAddress:to,tokenId:token,fee:{type:'level',config:{feeLevel:'MEDIUM'}}});
    res.json(result.data);
  } catch(err){ res.json({error:err.message}); }
});

app.listen(process.env.PORT||3000, ()=>console.log('Kebs DeFi App running!'));

import 'dotenv/config';
import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromPrivateKey } from "@circle-fin/adapter-viem-v2";

const kit = new AppKit();

const sendPayment = async () => {
  try {
    const adapter = createViemAdapterFromPrivateKey({
      privateKey: process.env.PRIVATE_KEY,
    });

    const result = await kit.send({
      from: { adapter, chain: "Arc_Testnet" },
      to: process.env.RECIPIENT_ADDRESS,
      amount: "1.00",
      token: "USDC",
    });

    console.log("Payment sent!", JSON.stringify(result, null, 2));
  } catch (err) {
    console.error("Error:", err);
  }
};

sendPayment();

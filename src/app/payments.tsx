
import { useState } from "react";

export default function Payments() {
  const [usd, setUsd] = useState("5");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/mpesa/stk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          usdAmount: usd,
          phone,
        }),
      });

      const data = await response.json();npm install expressimport express from "express";
import mpesaRouter from "./mpesa";

const app = express();

app.use(express.json());
app.use("/api/mpesa", mpesaRouter);
npm install -D @types/express

      if (!response.ok) {
        throw new Error(data.error || "Payment failed.");
      }

      setMessage(data.message);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Payment failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="payment-page">
      <h1>Add funds</h1>
      <p>Pay securely using M-Pesa.</p>

      <label>Deposit amount (USD)</label>
      <input
        type="number"
        min="5"
        max="10000"
        step="0.01"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
      />

      <label>Safaricom phone number</label>
      <input
        type="tel"
        placeholder="0712345678"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={pay} disabled={loading}>
        {loading ? "Sending..." : "Pay with M-Pesa"}
      </button>

      {message && <p>{message}</p>}
    </main>
  );
}

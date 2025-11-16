import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const NAMES = {
  espresso: "Espresso",
  latte: "Latte",
  cappuccino: "Cappuccino",
  americano: "Americano",
};

export default function Quantity() {
  const nav = useNavigate();
  const q = useQuery();
  const item = q.get("item") || "espresso";
  const itemName = NAMES[item] || item;

  const [qty, setQty] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => { setErr(""); }, [qty]);

  const placeOrder = async () => {
    setSubmitting(true);
    setErr("");
    try {
      const res = await fetch("http://localhost:4000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [item], quantity: qty, cafe: "Aniston Cafe" }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      nav(`/thankyou?id=${data.id}`);
    } catch (e) {
      setErr("Failed to place order. Is the server running on :4000?");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        {/* Title */}
        <motion.h1
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="text-center text-3xl md:text-5xl font-semibold tracking-wide mb-8"
        >
          {itemName}
        </motion.h1>

        {/* Quantity picker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="flex items-center justify-center gap-4"
        >
          <button
            onClick={() => setQty(q => Math.max(1, q - 1))}
            className="w-14 h-14 rounded-full border border-white/60 bg-white/10 text-2xl"
            aria-label="Decrease"
          >
            −
          </button>

          <motion.div
            key={qty}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="min-w-24 text-center text-4xl font-semibold"
          >
            {qty}
          </motion.div>

          <button
            onClick={() => setQty(q => Math.min(12, q + 1))}
            className="w-14 h-14 rounded-full border border-white/60 bg-white/10 text-2xl"
            aria-label="Increase"
          >
            +
          </button>
        </motion.div>

        {/* Actions */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => nav("/menu")}
            className="px-5 py-3 rounded-full border border-white/40 bg-white/10 text-sm"
          >
            Back
          </button>
          <button
            onClick={placeOrder}
            disabled={submitting}
            className="relative px-8 py-3 rounded-full border-2 border-white/90 bg-white/10 text-base font-medium tracking-wide disabled:opacity-60"
          >
            {submitting ? "Placing..." : "Confirm"}
            {/* gentle glow */}
            <span className="pointer-events-none absolute inset-[-6px] rounded-full"
              style={{ boxShadow: "0 0 18px rgba(255,255,255,0.25)" }} />
          </button>
        </div>

        {/* Error */}
        {err && (
          <div className="mt-4 text-center text-sm text-red-300">
            {err}
          </div>
        )}

        {/* OLED tip */}
        <p className="text-center text-xs opacity-60 mt-6">
          Pure black stays transparent on the OLED—UI remains bright and legible.
        </p>
      </div>
    </div>
  );
}

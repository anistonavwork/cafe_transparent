import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ThankYou() {
  const nav = useNavigate();
  const { search } = useLocation();
  const id = new URLSearchParams(search).get("id");

  const [show, setShow] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 120);   // pop-in
    const t2 = setTimeout(() => nav("/home"), 3000);   // auto-return
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [nav]);

  return (
    <div className="min-h-screen bg-black text-white grid place-items-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          animate={show ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="text-3xl md:text-5xl font-semibold tracking-wide"
        >
          Thank you for ordering!
        </motion.div>

        {id && (
          <motion.div
            animate={show ? { opacity: 0.85 } : { opacity: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
            className="mt-2 text-sm md:text-base opacity-80"
          >
            Order <span className="font-mono">#{id}</span>
          </motion.div>
        )}

        {/* success ring */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.45, ease: "easeOut" }}
          className="mx-auto mt-6 w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-white/90 grid place-items-center"
          style={{ boxShadow: "0 0 22px rgba(255,255,255,0.28)" }}
        >
          {/* checkmark */}
          <motion.div
            initial={{ rotate: -8, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="w-12 h-6 md:w-14 md:h-7"
            style={{
              borderLeft: "3px solid #fff",
              borderBottom: "3px solid #fff",
              transform: "rotate(-45deg)",
              marginTop: "-6px",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-6 text-xs"
        >
          Returning to home…
        </motion.div>

        {/* Manual back (if needed) */}
        <div className="mt-4">
          <button
            onClick={() => nav("/home")}
            className="px-5 py-2 rounded-full border border-white/40 bg-white/10 text-sm"
          >
            Go now
          </button>
        </div>
      </motion.div>
    </div>
  );
}

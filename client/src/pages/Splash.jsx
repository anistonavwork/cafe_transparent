import { useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const nav = useNavigate();
  const ring = useAnimationControls();
  const glow = useAnimationControls();

  useEffect(() => {
    // subtle pulsing rim + logo glow
    ring.start({
      boxShadow: [
        "0 0 0 0 rgba(255,255,255,0.0)",
        "0 0 40px 8px rgba(255,255,255,0.35)",
        "0 0 0 0 rgba(255,255,255,0.0)",
      ],
      transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
    });
    glow.start({
      filter: [
        "drop-shadow(0 0 0px rgba(255,255,255,0.0))",
        "drop-shadow(0 0 22px rgba(255,255,255,0.6))",
        "drop-shadow(0 0 0px rgba(255,255,255,0.0))",
      ],
      transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
    });

    // auto-continue to Home
    const t = setTimeout(() => nav("/home"), 2500);
    return () => clearTimeout(t);
  }, [nav, ring, glow]);

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden">
      {/* faint diagonal light sweep (kept minimal for TOLED) */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 0.8 }}
        style={{
          background:
            "radial-gradient(1200px 400px at 20% -10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 60%)",
        }}
      />

      {/* center stack */}
      <div className="relative h-full w-full grid place-items-center">
        <motion.div
          className="grid place-items-center gap-3"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* halo ring */}
          <motion.div
            animate={ring}
            className="grid place-items-center rounded-full"
            style={{ width: 210, height: 210, border: "2px solid rgba(255,255,255,0.85)" }}
          >
            {/* ANISTON logo wordmark */}
            <motion.div
              animate={glow}
              className="tracking-[0.25em] text-center select-none"
              style={{ filter: "drop-shadow(0 0 0 rgba(255,255,255,0))" }}
            >
              <motion.div
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                className="text-[28px] font-semibold"
              >
                ANISTON
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-sm mt-1 tracking-[0.08em] opacity-80"
              >
                Aniston Café
              </motion.div>
            </motion.div>
          </motion.div>

          {/* thin progress bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 220 }}
            transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
            className="h-[2px] bg-white/90 rounded"
          />

          {/* hint text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs uppercase tracking-widest"
          >
            Loading Experience
          </motion.div>
        </motion.div>
      </div>

      {/* ultra subtle scan line (kept almost invisible for OLED) */}
      <motion.div
        className="pointer-events-none absolute inset-x-0"
        initial={{ top: "-20%" }}
        animate={{ top: "140%" }}
        transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
        style={{
          height: 1,
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.0), rgba(255,255,255,0.22), rgba(255,255,255,0.0))",
        }}
      />
    </div>
  );
}

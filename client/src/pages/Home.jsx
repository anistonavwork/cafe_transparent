import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import cupVideo from "../assets/vdo1.mp4";
import InstallButton from "../components/InstallButton";

export default function Home() {
  const nav = useNavigate();
  const videoRef = useRef(null);

  // Controls
  const [widthVW, setWidthVW] = useState(80);  // % of viewport width
  const [maxHVH, setMaxHVH] = useState(90);    // max height (vh)
  const [fit, setFit] = useState("contain");   // contain/cover/fill
  const [rate, setRate] = useState(1);
  const [panel, setPanel] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.autoplay = true;
    v.playbackRate = rate;
    v.play().catch(() => {});
  }, [rate]);

  return (
    // NOTE: For OLED transparency keep bg-black. If you want a white page background,
    // change "bg-black text-white" to "bg-white text-black".
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-8">
      <motion.h1
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center text-3xl md:text-5xl font-semibold tracking-wide mb-6"
      >
        Aniston Café
      </motion.h1>

      {/* Pure, frameless, centered video — never cropped */}
      <div
        className="w-full grid place-items-center"
        style={{ minHeight: 0 }}
      >
        <video
          ref={videoRef}
          src={cupVideo}
          // key styles:
          className="block"
          style={{
            width: `${widthVW}vw`,
            maxWidth: "1200px",
            maxHeight: `${maxHVH}vh`,
            height: "auto",
            objectFit: fit,          // "contain" => no cropping
            background: "#000000",   // keeps black truly black for OLED
          }}
          muted
          playsInline
          autoPlay
          loop
        />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-8"
      >
        <button
          onClick={() => nav("/menu")}
          className="px-10 py-4 rounded-full border border-white/60 bg-white/10 hover:bg-white/20 transition"
        >
          Order Now
        </button>
      </motion.div>
       <InstallButton />

      {/* Adjust panel toggle */}
      <button
        onClick={() => setPanel(p => !p)}
        className="fixed bottom-4 right-4 z-40 px-4 py-2 rounded-full border border-white/40 bg-white/10 text-sm backdrop-blur-md"
      >
        {panel ? "Close" : "Adjust"}
      </button>
      
      {/* Live controls */}
      <AnimatePresence>
        {panel && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-16 right-4 left-4 md:left-auto md:w-[380px] z-30
                       rounded-2xl border border-white/20 bg-black/70 backdrop-blur-md p-4"
          >
            <h3 className="text-sm font-semibold mb-2">Video Layout</h3>

            <Knob label={`Width (${widthVW}vw)`} min={30} max={100} step={1} value={widthVW} onChange={setWidthVW} />
            <Knob label={`Max Height (${maxHVH}vh)`} min={30} max={100} step={1} value={maxHVH} onChange={setMaxHVH} />

            <div className="mb-3">
              <div className="text-xs opacity-80 mb-1">Fit mode</div>
              <select
                className="w-full bg-white/10 border border-white/30 rounded-md text-sm px-2 py-2"
                value={fit}
                onChange={(e) => setFit(e.target.value)}
              >
                <option value="contain">contain (no crop)</option>
                <option value="cover">cover (may crop)</option>
                <option value="fill">fill (stretches)</option>
              </select>
            </div>

            <Knob label={`Playback Rate (${rate}x)`} min={0.5} max={2} step={0.1} value={rate} onChange={setRate} />

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => { setWidthVW(80); setMaxHVH(90); setFit("contain"); setRate(1); }}
                className="px-3 py-2 text-xs rounded-md border border-white/30 bg-white/10"
              >
                Reset
              </button>
              <div className="text-[11px] opacity-60 self-center">
                Use <b>contain</b> to guarantee no cropping.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

     
    </div>
  );
}

function Knob({ label, min, max, step, value, onChange }) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="opacity-80">{label}</span>
        <span className="opacity-60">{typeof value === "number" ? value.toFixed(2) : value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-white"
      />
    </div>
  );
}

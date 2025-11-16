import { registerSW } from "virtual:pwa-register";
registerSW({ immediate: true });

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// --- If you keep images in src/assets (recommended), import them:
import espresso from "../assets/Untitled design (1).png";
import latte from "../assets/Untitled design (2).png";
import cappuccino from "../assets/Untitled design (3).png";
import americano from "../assets/Untitled design (4).png";

// If you prefer /public, comment the 4 imports above and use:
// const espresso = "/img/coffee/espresso.png";
// const latte = "/img/coffee/latte.png";
// const cappuccino = "/img/coffee/cappuccino.png";
// const americano = "/img/coffee/americano.png";

const COFFEES = [
  { id: "espresso", name: "Espresso", img: espresso },
  { id: "latte", name: "Latte", img: latte },
  { id: "cappuccino", name: "Cappuccino", img: cappuccino },
  { id: "americano", name: "Americano", img: americano },
];

export default function Menu() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl md:text-5xl font-semibold tracking-wide mb-8"
        >
          Choose your Coffee
        </motion.h1>

        {/* Responsive grid, OLED-safe (no boxes by default) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COFFEES.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => nav(`/quantity?item=${c.id}`)}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.05 * i, ease: "easeOut" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="group relative rounded-2xl overflow-hidden"
            >
              {/* image — never crop */}
              <div className="w-full aspect-[4/5] grid place-items-center bg-black">
                <img
                  src={c.img}
                  alt={c.name}
                  className="max-h-full max-w-full object-contain select-none pointer-events-none"
                  draggable="false"
                />
              </div>

              {/* label */}
              <div className="mt-3 text-center text-lg font-medium tracking-wide">
                {c.name}
              </div>

              {/* subtle hover ring (OLED-friendly) */}
              <span className="absolute inset-0 rounded-2xl  opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </div>

        {/* Tip */}
        <p className="text-center text-xs opacity-60 mt-6">
          Use PNGs with transparent background so black stays see-through on the OLED.
        </p>
      </div>
    </div>
  );
}

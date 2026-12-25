"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const SPARKLES = [
  { x: -130, y: -150, delay: 0 },
  { x: 140, y: -140, delay: 0.04 },
  { x: -90, y: -210, delay: 0.08 },
  { x: 95, y: -200, delay: 0.06 },
  { x: -170, y: -60, delay: 0.02 },
  { x: 165, y: -70, delay: 0.05 },
  { x: 0, y: -230, delay: 0.03 },
];

export function WinterGiftIntro({ onUnwrap }: { onUnwrap: () => void }) {
  const [unwrapping, setUnwrapping] = useState(false);

  const handleOpen = () => {
    if (unwrapping) return;
    setUnwrapping(true);
    setTimeout(() => onUnwrap(), 950);
  };

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1210] px-6 text-center overflow-hidden"
    >
      {/* Dreamy Live Moving Video Background During Entrance */}
      <video
        src="/media/moment-video-1.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 blur-[3px] scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1210]/75 via-[#0B1210]/55 to-[#0B1210]/85" />

      {/* Gently Drifting Ambient Memory Polaroids in Background */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [-8, -5, -8] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        className="pointer-events-none hidden sm:block absolute top-[14%] left-[8%] w-32 aspect-[3/4] overflow-hidden rounded-xl border border-[#DFC086]/30 opacity-45 shadow-2xl"
      >
        <img
          src="/media/call-moment-1.jpg"
          alt=""
          className="h-full w-full object-cover scale-110"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, 16, 0], rotate: [7, 10, 7] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="pointer-events-none hidden sm:block absolute bottom-[14%] right-[9%] w-36 aspect-[3/4] overflow-hidden rounded-xl border border-[#DFC086]/35 opacity-50 shadow-2xl"
      >
        <img
          src="/media/temi-portrait.jpg"
          alt=""
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0], rotate: [5, 2, 5] }}
        transition={{ repeat: Infinity, duration: 6.5, ease: "easeInOut" }}
        className="pointer-events-none hidden md:block absolute top-[18%] right-[12%] w-28 aspect-[3/4] overflow-hidden rounded-xl border border-[#DFC086]/25 opacity-40 shadow-2xl"
      >
        <img
          src="/media/call-moment-2.jpg"
          alt=""
          className="h-full w-full object-cover scale-110"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#DFC086]">
          December 25 · First Snow
        </p>

        <h1 className="font-editorial mt-4 text-5xl sm:text-7xl font-light italic text-[#FAF6F0] drop-shadow-lg">
          For Lady Temi
        </h1>

        {/* Velvet Crimson & Gold Gift Box */}
        <div className="relative mt-10">
          <AnimatePresence>
            {unwrapping &&
              SPARKLES.map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: s.x,
                    y: s.y,
                    scale: [0, 1.2, 0],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.85,
                    delay: s.delay,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute top-1/2 left-1/2 h-2.5 w-2.5 rounded-full bg-[#DFC086] shadow-[0_0_12px_#DFC086]"
                />
              ))}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex h-52 w-52 sm:h-56 sm:w-56 flex-col items-center justify-center rounded-2xl border border-[#DFC086]/55 bg-[#131F1B]/90 backdrop-blur-md shadow-[0_30px_90px_rgba(0,0,0,0.85)] cursor-pointer overflow-hidden"
          >
            <motion.div
              animate={unwrapping ? { scaleY: 0, opacity: 0 } : { scaleY: 1 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-[#9E1B32] border-x border-[#DFC086]/40"
            />
            <motion.div
              animate={unwrapping ? { scaleX: 0, opacity: 0 } : { scaleX: 1 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-[#9E1B32] border-y border-[#DFC086]/40"
            />

            <div className="relative z-20 flex h-16 w-16 items-center justify-center rounded-full border border-[#DFC086] bg-[#0B1210] text-[#DFC086] shadow-xl transition-transform duration-300 group-hover:scale-110">
              <Sparkles className="h-6 w-6" />
            </div>
          </motion.button>
        </div>

        <p className="mt-7 text-xs font-medium uppercase tracking-[0.26em] text-[#DFC086]">
          {unwrapping ? "Unwrapping with music..." : "Tap the ribbon to unwrap ✨"}
        </p>
      </motion.div>
    </motion.div>
  );
}

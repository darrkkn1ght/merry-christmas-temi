"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

interface MemoryItem {
  id: string;
  type: "video" | "image";
  src: string;
  caption: string;
  crop?: boolean;
}

const MEMORIES: MemoryItem[] = [
  {
    id: "v1",
    type: "video",
    src: "/media/moment-video-1.mp4",
    caption: "good energy always ✨",
  },
  {
    id: "p1",
    type: "image",
    src: "/media/call-moment-1.jpg",
    caption: "late night calls 🌙",
    crop: true,
  },
  {
    id: "p2",
    type: "image",
    src: "/media/temi-portrait.jpg",
    caption: "always glowing 💛",
  },
  {
    id: "v2",
    type: "video",
    src: "/media/moment-video-2.mp4",
    caption: "favorite moments together 🎄",
  },
  {
    id: "p3",
    type: "image",
    src: "/media/call-moment-2.jpg",
    caption: "our little talks ✨",
    crop: true,
  },
];

export function MemoriesReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<MemoryItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle opposite horizontal glide for top and bottom strips (60fps GPU)
  const driftLeft = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const driftRight = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative z-30 w-full overflow-hidden bg-[#FAF6F0] text-[#0B1210] py-20 sm:py-28 border-t border-[#0B1210]/10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-hand text-3xl font-bold text-[#9E1B32]">
              a few favorite moments
            </p>
            <h2 className="font-editorial mt-1 text-4xl sm:text-6xl font-light text-[#0B1210]">
              Captured <span className="italic text-[#9E1B32]">memories.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6E675F]">
              Tap any clip or photo to open it full screen.
            </p>
          </div>

          {/* Row 1: Two Drifting Live Video Frames */}
          <motion.div
            style={{ x: driftLeft }}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 will-change-transform"
          >
            {[MEMORIES[0], MEMORIES[3]].map((item) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-[26px] border border-[#0B1210]/12 bg-white p-3.5 text-left shadow-[0_20px_50px_rgba(11,18,16,0.09)] cursor-pointer"
              >
                <div className="relative aspect-[4/5] sm:aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-[#0B1210]">
                  <video
                    src={item.src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DFC086] text-[#0B1210] shadow-xl">
                      <Play className="h-6 w-6 fill-current translate-x-0.5" />
                    </span>
                  </div>
                </div>
                <p className="font-hand mt-3 text-center text-2xl text-[#9E1B32]">
                  {item.caption}
                </p>
              </motion.button>
            ))}
          </motion.div>

          {/* Row 2: Three Opposite-Drifting Polaroid Snapshots */}
          <motion.div
            style={{ x: driftRight }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-7 items-center will-change-transform"
          >
            {[MEMORIES[1], MEMORIES[2], MEMORIES[4]].map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`rounded-[22px] bg-white p-3 pb-5 shadow-[0_18px_45px_rgba(11,18,16,0.09)] cursor-pointer text-left ${
                  idx === 1
                    ? "border-2 border-[#DFC086]"
                    : idx === 0
                    ? "border border-[#0B1210]/12 -rotate-1"
                    : "border border-[#0B1210]/12 rotate-1"
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[14px] bg-[#0B1210]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className={`h-full w-full object-cover ${
                      item.crop ? "object-center scale-[1.12]" : "object-top"
                    }`}
                  />
                </div>
                <p
                  className={`font-hand mt-3 text-center text-2xl ${
                    idx === 1 ? "font-bold text-[#9E1B32]" : "text-[#0B1210]"
                  }`}
                >
                  {item.caption}
                </p>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Cinema Lightbox for Any Photo or Video */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DFC086]/40 bg-[#0B1210] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#9E1B32] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {active.type === "video" ? (
                <video
                  src={active.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-full rounded-2xl object-contain bg-black"
                />
              ) : (
                <img
                  src={active.src}
                  alt={active.caption}
                  className="max-h-[75vh] w-full rounded-2xl object-contain bg-black"
                />
              )}
              <p className="font-hand py-3 text-center text-2xl text-[#DFC086]">
                {active.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

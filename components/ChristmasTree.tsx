"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Gift } from "lucide-react";

const ORNAMENTS = [
  {
    id: 1,
    word: "Warmth",
    emoji: "🕯️",
    blessing: "May your home feel warm and full of love today.",
    top: "27%",
    left: "50%",
  },
  {
    id: 2,
    word: "Grace",
    emoji: "✨",
    blessing: "May every door you knock on in the new year open with ease.",
    top: "46%",
    left: "37%",
  },
  {
    id: 3,
    word: "Style",
    emoji: "💅",
    blessing: "May you always shine effortlessly wherever you walk in.",
    top: "49%",
    left: "63%",
  },
  {
    id: 4,
    word: "Joy",
    emoji: "🎄",
    blessing: "May genuine laughter find you on ordinary days too.",
    top: "69%",
    left: "31%",
  },
  {
    id: 5,
    word: "Peace",
    emoji: "❄️",
    blessing: "May your heart stay calm, protected, and happy.",
    top: "71%",
    left: "67%",
  },
];

const TREATS = [
  { emoji: "☕", title: "Coffee & dessert date", note: "Somewhere calm, cozy, and aesthetic." },
  { emoji: "🎬", title: "K-Drama & cozy treats", note: "You pick the drama, I handle the snacks." },
  { emoji: "🎁", title: "A surprise holiday gift", note: "Something pretty wrapped just for you." },
  { emoji: "🍽️", title: "A calm dinner out", note: "Good food, great dress, warm atmosphere." },
];

export function ChristmasTree() {
  const [lit, setLit] = useState<number[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [pickedTreat, setPickedTreat] = useState<number | null>(null);

  const toggleLight = (id: number) => {
    setActiveId(id);
    if (!lit.includes(id)) {
      setLit((prev) => [...prev, id]);
    }
  };

  const allLit = lit.length === ORNAMENTS.length;
  const activeOrnament = ORNAMENTS.find((o) => o.id === activeId);

  return (
    <section className="relative z-30 w-full bg-[#0B1210] text-[#FAF6F0] py-24 sm:py-32 border-t border-[#DFC086]/15 overflow-hidden">
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Playful Interactive Light-Up Tree */}
          <div className="lg:col-span-6 text-center">
            <p className="font-hand text-3xl text-[#DFC086]">
              light up the tree ({lit.length}/{ORNAMENTS.length})
            </p>
            <h2 className="font-editorial mt-1 text-4xl sm:text-5xl font-light">
              Tap every ornament,{" "}
              <span className="italic text-[#DFC086]">Temi.</span>
            </h2>

            <div className="relative mx-auto mt-8 h-[350px] w-[290px] sm:h-[380px] sm:w-[320px]">
              <motion.div
                animate={
                  allLit
                    ? { scale: [1, 1.3, 1.1], rotate: [0, 10, -10, 0], opacity: 1 }
                    : { scale: 1, opacity: 0.4 }
                }
                transition={{ duration: 0.9 }}
                className="absolute top-2 left-1/2 -translate-x-1/2 z-20"
              >
                <Star
                  className={`h-9 w-9 transition-colors duration-500 ${
                    allLit
                      ? "fill-[#DFC086] text-[#DFC086] drop-shadow-[0_0_24px_rgba(223,192,134,1)]"
                      : "text-[#DFC086]/60"
                  }`}
                />
              </motion.div>

              <svg viewBox="0 0 300 360" className="h-full w-full pointer-events-none">
                <polygon
                  points="150,42 36,308 264,308"
                  fill="rgba(22, 42, 34, 0.95)"
                  stroke="rgba(223, 192, 134, 0.45)"
                  strokeWidth="1.5"
                />
                <path
                  d="M95,180 Q150,210 205,180"
                  fill="none"
                  stroke="rgba(223, 192, 134, 0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M65,250 Q150,285 235,250"
                  fill="none"
                  stroke="rgba(223, 192, 134, 0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <rect x="138" y="308" width="24" height="34" fill="#5C3A21" />
              </svg>

              {ORNAMENTS.map((orn) => {
                const isLit = lit.includes(orn.id);
                return (
                  <motion.button
                    key={orn.id}
                    type="button"
                    onClick={() => toggleLight(orn.id)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.88 }}
                    animate={isLit ? { scale: [1, 1.2, 1] } : {}}
                    style={{ top: orn.top, left: orn.left }}
                    aria-label={`Light ${orn.word}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 text-lg transition-all duration-300 cursor-pointer ${
                      isLit
                        ? "border-[#DFC086] bg-[#DFC086] shadow-[0_0_28px_rgba(223,192,134,0.9)]"
                        : "border-[#DFC086]/50 bg-[#9E1B32] hover:border-[#DFC086]"
                    }`}
                  >
                    {orn.emoji}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-5 min-h-[68px]">
              {activeOrnament ? (
                <motion.div
                  key={activeOrnament.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#DFC086]">
                    {activeOrnament.word}
                  </p>
                  <p className="font-editorial mt-1 text-2xl italic text-[#FAF6F0]">
                    &ldquo;{activeOrnament.blessing}&rdquo;
                  </p>
                </motion.div>
              ) : (
                <p className="text-xs uppercase tracking-[0.2em] text-[#A6A095]">
                  Tap the red ornaments to light them up
                </p>
              )}
            </div>
          </div>

          {/* Right: Playful Holiday Treat Picker */}
          <div className="lg:col-span-6 rounded-[28px] border border-[#DFC086]/25 bg-[#131F1B] p-6 sm:p-9">
            <div className="flex items-center gap-2.5 text-[#DFC086]">
              <Gift className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                Pick One Whenever You Want
              </span>
            </div>

            <h3 className="font-editorial mt-3 text-3xl sm:text-4xl italic text-[#FAF6F0]">
              Your Christmas Treat
            </h3>
            <p className="mt-2 text-sm text-[#FAF6F0]/70">
              Tap one to pick your favorite holiday treat (just for fun, screenshot if you want to claim it).
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TREATS.map((t, idx) => {
                const selected = pickedTreat === idx;
                return (
                  <motion.button
                    key={t.title}
                    type="button"
                    onClick={() => setPickedTreat(idx)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[#DFC086] bg-[#DFC086] text-[#0B1210] shadow-[0_10px_30px_rgba(223,192,134,0.28)]"
                        : "border-[#FAF6F0]/15 bg-[#0B1210]/60 text-[#FAF6F0] hover:border-[#DFC086]/60"
                    }`}
                  >
                    <span className="text-2xl">{t.emoji}</span>
                    <p className="mt-2 font-semibold text-sm">{t.title}</p>
                    <p
                      className={`mt-1 text-xs ${
                        selected ? "text-[#0B1210]/80" : "text-[#FAF6F0]/60"
                      }`}
                    >
                      {t.note}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {pickedTreat !== null && (
              <motion.p
                key={pickedTreat}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 font-hand text-2xl text-[#DFC086] text-center"
              >
                Locked in: {TREATS[pickedTreat].title} ✨
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

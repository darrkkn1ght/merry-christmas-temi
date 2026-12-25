"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const WISH_CARDS = [
  {
    number: "01",
    chapter: "Peace & Soft Days",
    image: "/images/cozy-cocoa.jpg",
    emoji: "☕",
    title: "Calm & Good Energy",
    body: "Wishing you a slow, cozy Christmas filled with warm laughter, great food, and zero stress around you.",
  },
  {
    number: "02",
    chapter: "Effortless Style",
    image: "/media/temi-portrait.jpg",
    emoji: "✨",
    title: "Always Put Together",
    body: "To always keeping your taste unmatched and stepping into every room looking completely effortless.",
  },
  {
    number: "03",
    chapter: "The Year Ahead",
    image: "/images/christmas-tree.jpg",
    emoji: "✨",
    title: "A Bright New Chapter",
    body: "Hoping this next year brings you answered prayers, soft moments, and even more reasons to smile every single day.",
  },
];

export function HolidayCards() {
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  const toggle = (num: string) =>
    setOpened((prev) => ({ ...prev, [num]: !prev[num] }));

  return (
    <section className="relative z-30 w-full bg-[#FAF6F0] text-[#0B1210] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-hand text-3xl font-bold text-[#9E1B32]">
            three little holiday wishes
          </p>
          <h2 className="font-editorial mt-2 text-4xl sm:text-6xl font-light text-[#0B1210]">
            Tap each postcard,{" "}
            <span className="italic text-[#9E1B32]">Temi.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E675F]">
            Each winter postcard has a little note tucked inside.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {WISH_CARDS.map((card, i) => {
            const isOpen = !!opened[card.number];
            return (
              <motion.button
                key={card.number}
                type="button"
                onClick={() => toggle(card.number)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, rotate: i === 1 ? 0 : i === 0 ? -1.5 : 1.5 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#0B1210]/12 bg-white text-left shadow-[0_20px_50px_rgba(11,18,16,0.09)] cursor-pointer"
              >
                {/* Lush Holiday Photography Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1210]">
                  <img
                    src={card.image}
                    alt={card.chapter}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md">
                    {card.emoji}
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC086]">
                      Wish {card.number}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                      <Sparkles className="h-3 w-3 text-[#DFC086]" />
                      {isOpen ? "Opened" : "Tap to open"}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  {!isOpen ? (
                    <div className="py-4 text-center">
                      <h3 className="font-editorial text-3xl italic text-[#0B1210]">
                        {card.chapter}
                      </h3>
                      <p className="mt-2 font-hand text-xl text-[#9E1B32]">
                        tap to read your note ✨
                      </p>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <h3 className="font-editorial text-2xl italic text-[#9E1B32]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#57514A]">
                        {card.body}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { SnowCanvas } from "@/components/SnowCanvas";
import { WinterGiftIntro } from "@/components/WinterGiftIntro";
import { MemoriesReel } from "@/components/MemoriesReel";
import { HolidayCards } from "@/components/HolidayCards";
import { ChristmasTree } from "@/components/ChristmasTree";

const FAIRY_LIGHTS = Array.from({ length: 14 }, (_, i) => i);
const MISTLETOE_AUDIO =
  "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/38/8f/80388fe0-4216-8c97-7418-6f7bc3f99dff/mzaf_169641992222543390.plus.aac.p.m4a";

export default function MerryChristmasTemiPage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [unwrapped, setUnwrapped] = useState(false);
  const [flurryCount, setFlurryCount] = useState(0);
  const [musicOn, setMusicOn] = useState(false);

  const handleUnwrap = () => {
    setUnwrapped(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.55;
      audioRef.current
        .play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    }
  };

  const toggleMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    if (musicOn) {
      el.pause();
      setMusicOn(false);
    } else {
      el.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1210] text-[#FAF6F0]">
      {/* Justin Bieber: Mistletoe Background Soundtrack */}
      <audio ref={audioRef} src={MISTLETOE_AUDIO} loop preload="auto" />

      <SnowCanvas flurryBoost={flurryCount} />

      <AnimatePresence>
        {!unwrapped && <WinterGiftIntro onUnwrap={handleUnwrap} />}
      </AnimatePresence>

      {/* Floating Mistletoe Audio Control */}
      {unwrapped && (
        <button
          type="button"
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-full border border-[#DFC086]/60 bg-[#0B1210]/85 px-4 py-2.5 text-xs font-semibold text-[#FAF6F0] shadow-2xl backdrop-blur-md hover:border-[#DFC086] transition-colors cursor-pointer"
        >
          {musicOn ? (
            <>
              <Volume2 className="h-4 w-4 text-[#DFC086]" />
              <span>Mistletoe · Playing</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#A6A095]" />
              <span>Play Mistletoe</span>
            </>
          )}
        </button>
      )}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: unwrapped ? 1 : 0 }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* ACT I: Live Moving K-Drama Video Backdrop + Her Velvet Crimson Portrait */}
        <section className="relative z-30 flex min-h-screen flex-col items-center justify-center px-5 sm:px-10 py-24 text-center overflow-hidden">
          <video
            src="/media/moment-video-2.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 blur-[2px] scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1210]/70 via-[#0B1210]/55 to-[#0B1210]" />

          {/* Twinkling Fairy Lights Garland */}
          <div className="pointer-events-none absolute top-0 inset-x-0 flex justify-around px-4 pt-3 z-20">
            {FAIRY_LIGHTS.map((i) => (
              <motion.span
                key={i}
                animate={{
                  opacity: [0.35, 1, 0.35],
                  scale: [0.9, 1.25, 0.9],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2 + (i % 3) * 0.5,
                  delay: i * 0.18,
                }}
                style={{
                  backgroundColor:
                    i % 3 === 0 ? "#DFC086" : i % 3 === 1 ? "#FF6B8B" : "#FFF5D6",
                }}
                className="h-2.5 w-2.5 rounded-full shadow-[0_0_12px_rgba(223,192,134,0.9)]"
              />
            ))}
          </div>

          <div className="relative z-10 max-w-3xl flex flex-col items-center">
            {/* Glowing Portrait Arch Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6 h-36 w-28 sm:h-44 sm:w-36 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#DFC086] shadow-[0_0_45px_rgba(223,192,134,0.35)]"
            >
              <img
                src="/media/temi-portrait.jpg"
                alt="Lady Temi"
                className="h-full w-full object-cover object-top"
              />
            </motion.div>

            <p className="font-hand text-3xl sm:text-4xl text-[#DFC086]">
              December 25 · First Snow ✨
            </p>

            <h1 className="font-editorial mt-2 text-[clamp(3.2rem,9.5vw,7.2rem)] font-light leading-[0.94] tracking-[-0.02em] text-[#FAF6F0] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
              Merry Christmas,
              <br />
              <span className="italic text-[#DFC086]">Lady Temi.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base font-normal leading-relaxed text-[#FAF6F0]/85">
              In every K-drama, the first snow is supposed to bring a wish. So I
              put together a warm little winter snowfall and some of my favorite
              moments just for you today.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFlurryCount((c) => c + 1)}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#DFC086] bg-[#9E1B32] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF6F0] shadow-[0_12px_35px_rgba(158,27,50,0.45)] transition-colors hover:bg-[#DFC086] hover:text-[#0B1210] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {flurryCount > 0 ? "Send More Golden Snow ❄️" : "Make a Snowfall Wish ✨"}
              </motion.button>
            </div>
          </div>
        </section>

        {/* ACT II: Real Videos & Call Snapshots Gallery */}
        <MemoriesReel />

        {/* ACT III: Holiday Postcards */}
        <HolidayCards />

        {/* ACT IV: Playful Light-Up Tree & Treat Picker */}
        <ChristmasTree />

        {/* ACT V: Warm Closing Christmas Card with Subtle Moving Video Atmosphere */}
        <section className="relative z-30 w-full overflow-hidden bg-[#0B1210] text-[#0B1210] py-24 sm:py-32 px-5 sm:px-10">
          <video
            src="/media/moment-video-1.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 blur-[4px] scale-105"
          />
          <div className="relative z-10 mx-auto max-w-2xl rounded-[28px] border border-[#DFC086]/40 bg-[#FAF6F0]/95 backdrop-blur-md p-8 sm:p-14 text-center shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
            <p className="font-hand text-3xl text-[#9E1B32]">
              season&apos;s greetings 🎄
            </p>

            <h2 className="font-editorial mt-2 text-3xl sm:text-5xl font-light italic text-[#0B1210]">
              Wishing you the warmest Christmas, Temi.
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#57514A]">
              <p>
                No pressure at all, I just genuinely wanted to wish you a
                beautiful Christmas today. I hope your day is peaceful, bright,
                and surrounded by the people who make you happiest.
              </p>
              <p>
                Take care of yourself, enjoy the holidays, and keep shining the
                way you always do.
              </p>
            </div>

            <p className="font-hand mt-8 text-3xl font-bold text-[#9E1B32]">
              Merry Christmas, Peter ✨
            </p>
          </div>
        </section>
      </motion.main>
    </div>
  );
}

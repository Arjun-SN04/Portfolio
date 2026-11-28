"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { markIntroDone } from "./intro";

const SEEN_KEY = "intro-seen";
const EASE = [0.76, 0, 0.24, 1] as [number, number, number, number];
const NAME = "ARJUN S NAIR";

/**
 * First-visit intro: name rises in, a counter runs to 100, then the screen
 * splits open like a curtain. Skipped on later visits in the same session
 * and for people who prefer reduced motion.
 */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem(SEEN_KEY) || reduce) {
      markIntroDone();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot skip on mount
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (counterRef.current) counterRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        sessionStorage.setItem(SEEN_KEY, "1");
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          markIntroDone();
        }, 250);
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="preloader" className="fixed inset-0 z-[200]" aria-hidden>
          {/* Curtain halves */}
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-x-0 top-0 h-1/2 bg-background"
          />
          <motion.div
            exit={{ y: "100%" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-background"
          />

          {/* Content */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
          >
            <div className="flex overflow-hidden font-hanken text-[11vw] sm:text-[8vw] md:text-[6vw] font-black leading-none tracking-tight text-accent-white">
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.04 }}
                  className="inline-block"
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 font-mono text-[10px] uppercase tracking-[0.35em] text-text-muted"
            >
              Full Stack · AI Integration
            </motion.p>
            <div className="mt-10 w-48 sm:w-64">
              <div className="h-px w-full bg-white/10">
                <div ref={barRef} className="h-full origin-left scale-x-0 bg-accent-white" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] text-text-muted">
                <span>Loading</span>
                <span ref={counterRef} className="tabular-nums text-accent-white">000</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

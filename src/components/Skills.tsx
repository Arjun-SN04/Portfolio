"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import RevealText from "./fx/RevealText";
import { techStack, type Tech } from "@/data/tech";
import SkillSphere from "./fx/SkillSphere";

function TechIcon({ tech, index }: { tech: Tech; index: number }) {
  const { Icon, color, name } = tech;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.82 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.04,
      }}
      whileHover={{ scale: 1.1 }}
      className="group relative flex flex-col items-center justify-center gap-2.5 p-3.5 border border-border-subtle bg-surface-dim cursor-default transition-all duration-300"
      style={
        {
          "--glow": `${color}14`,
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = `${color}45`;
        (e.currentTarget as HTMLDivElement).style.backgroundColor = `${color}0d`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "";
        (e.currentTarget as HTMLDivElement).style.backgroundColor = "";
      }}
    >
      {Icon ? (
        <Icon
          className="text-[26px] sm:text-[30px] transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
          style={{ color }}
        />
      ) : (
        <span
          className="flex h-[26px] sm:h-[30px] items-center font-hanken text-[18px] sm:text-[21px] font-extrabold transition-transform duration-300 group-hover:scale-110"
          style={{ color }}
        >
          {name.slice(0, 2)}
        </span>
      )}
      <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-wider text-text-muted group-hover:text-accent-white/70 transition-colors duration-300 text-center leading-tight">
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 20%"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.65], [0, 1]);
  const y = useSpring(rawY, { stiffness: 65, damping: 18 });
  const opacity = useSpring(rawOpacity, { stiffness: 65, damping: 18 });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-section-gap px-margin-page relative z-20 border-t border-border-subtle"
    >
      <motion.div
        style={{ y, opacity }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-gutter-grid"
      >
        {/* Left column */}
        <div className="lg:col-span-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent/80 mb-4 block"
          >
            03 / Capabilities
          </motion.span>

          <div className="overflow-hidden mb-6">
            <RevealText lines={["Technical", "Stack"]} className="font-hanken text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-hanken text-sm text-text-muted max-w-sm leading-relaxed"
          >
            I build AI-native products end to end: LLM assistants that call tools, voice and vision features, real-time apps, and the infrastructure that keeps them running in production at IFOA and in my own projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 space-y-3"
          >
            <div className="font-mono text-[9px] text-text-muted uppercase tracking-widest mb-3">
              What I Build
            </div>
            {[
              { name: "LLM Agents & Tool Calling", detail: "Gemini · OpenAI · Groq" },
              { name: "Voice & Multimodal AI",     detail: "Whisper · TTS · Vision" },
              { name: "Real-time Systems",         detail: "Socket.IO · WebRTC · SSE" },
              { name: "Production Infra",          detail: "Docker · Nginx · Oracle Cloud" },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.55 + i * 0.1 }}
                className="group flex items-start gap-3"
              >
                <span
                  className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
                  style={{ boxShadow: "0 0 10px var(--color-accent)" }}
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-accent-white">
                    {item.name}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-text-muted/70 mt-1">
                    {item.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right column — 3D sphere on desktop, icon grid on smaller screens */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <SkillSphere items={techStack} />
            <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted/60">
              Move your cursor to spin
            </p>
          </motion.div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 lg:hidden">
            {techStack.map((tech, i) => (
              <TechIcon key={tech.name} tech={tech} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

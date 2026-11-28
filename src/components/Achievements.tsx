"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import RevealText from "./fx/RevealText";
import { GraduationCap, Award, CheckCircle2, type LucideIcon } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const honors = [
  { label: "Patent", badge: "Holder", strong: true },
  { label: "Technical Quiz Event", badge: "Winner", strong: true },
  { label: "Circuit Design Competition", badge: "Winner", strong: true },
  { label: "Hackathon Competition", badge: "Runner-Up", strong: false },
  { label: "Smart India Hackathon (SIH)", badge: "Qualifier", strong: false },
  { label: "Microsoft Imagine Cup", badge: "Qualifier", strong: false },
  { label: "Developer Bootcamp", badge: "Selected", strong: false },
];

const certifications = [
  "Full-Stack Web Development",
  "Data Structures & Algorithms",
  "Cisco Cybersecurity",
];

function Card({
  eyebrow,
  title,
  Icon,
  delay = 0,
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  Icon: LucideIcon;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={`group rounded-lg border border-border-subtle bg-surface-dim p-6 hover:border-white/10 transition-colors duration-300 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.2em]">
          {eyebrow}
        </span>
        <Icon className="h-4 w-4 text-text-muted group-hover:text-accent-white transition-colors duration-300" />
      </div>
      <h3 className="font-hanken text-lg font-extrabold uppercase tracking-tight text-accent-white mb-4">
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.65], [0, 1]);
  const y = useSpring(rawY, { stiffness: 65, damping: 18 });
  const opacity = useSpring(rawOpacity, { stiffness: 65, damping: 18 });

  return (
    <section
      ref={sectionRef}
      id="honors"
      className="py-section-gap px-margin-page relative z-20 border-t border-border-subtle"
    >
      <motion.div style={{ y, opacity }}>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 relative pb-6">
          <div className="overflow-hidden">
            <RevealText lines={["Education & Honors"]} className="font-hanken text-4xl md:text-5xl font-bold uppercase tracking-tight" />
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-400/70 mt-2 md:mt-0"
          >
            04 — Credentials
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE }}
            className="absolute bottom-0 left-0 right-0 h-px bg-border-subtle origin-left"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Education + Certifications */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card eyebrow="Academic Record" title="Education" Icon={GraduationCap}>
              <h4 className="font-hanken text-[15px] font-bold text-accent-white">
                B.Tech, Computer Science &amp; Engineering
              </h4>
              <p className="font-hanken text-[13px] text-text-muted mt-1">
                Dronacharya Group of Institutions (AKTU)
              </p>
              <div className="flex items-center gap-2 mt-3 font-mono text-[10px] text-text-muted">
                <span>2022 – 2026</span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-emerald-300 uppercase tracking-wider">
                  Graduated
                </span>
              </div>
            </Card>

            <Card eyebrow="Verified" title="Certifications" Icon={CheckCircle2} delay={0.1} className="flex-1">
              <ul className="divide-y divide-border-subtle/60">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-center gap-2.5 py-2.5 first:pt-0 last:pb-0 font-hanken text-[13px] text-text-muted"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
                    {cert}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Right: Honors */}
          <Card
            eyebrow="Competition"
            title="Honors & Hackathons"
            Icon={Award}
            delay={0.15}
            className="lg:col-span-7"
          >
            <ul className="divide-y divide-border-subtle/60">
              {honors.map((honor, i) => (
                <motion.li
                  key={honor.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="font-hanken text-[14px] text-accent-white/85">{honor.label}</span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-wider rounded-sm px-2 py-0.5 shrink-0 border ${
                      honor.strong
                        ? "border-white/25 bg-white/5 text-accent-white/90"
                        : "border-border-accent text-text-muted"
                    }`}
                  >
                    {honor.badge}
                  </span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </div>
      </motion.div>
    </section>
  );
}

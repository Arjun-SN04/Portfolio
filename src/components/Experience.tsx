"use client";

import { useRef } from "react";
import Tilt from "./fx/Tilt";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import RevealText from "./fx/RevealText";
import {
  MapPin,
  ArrowRight,
  ClipboardCheck,
  CreditCard,
  BookOpen,
  Globe,
  Users,
  CodeXml,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

interface Highlight {
  title: string;
  Icon: LucideIcon;
  text: string;
  tags: string[];
}

interface ExpJob {
  title: string;
  company: string;
  companyFull?: string;
  location: string;
  period: string;
  current: boolean;
  steps?: string[]; // role progression, e.g. intern → full-time
  highlights: Highlight[];
}

const jobs: ExpJob[] = [
  {
    title: "Full Stack AI Integration Developer",
    company: "IFOA",
    companyFull: "International Flight Operations Academy",
    location: "New Delhi, IN",
    period: "Mar 2026 – Present",
    current: true,
    steps: ["Intern · Mar – Jun 2026", "Full-time · Jun 2026 – Now"],
    highlights: [
      {
        title: "Training Management Platform",
        Icon: ClipboardCheck,
        text: "Grew a certificate generator into a 100K-line MERN platform for exams, attendance, feedback and EASA/ICAO certificates. Auto-graded exams, live quizzes over SSE, and a Gemini assistant with OpenAI fallback and voice input.",
        tags: ["MERN", "SSE", "Gemini", "PDFKit", "R2"],
      },
      {
        title: "Subscription & Billing",
        Icon: CreditCard,
        text: "Individual and airline plans with Stripe PaymentIntents and signed webhooks, JWT + email OTP login, renewal reminders, atomic invoicing, live support chat and a Gemini support bot.",
        tags: ["React 19", "Stripe", "Socket.IO", "node-cron"],
      },
      {
        title: "Learning Platform",
        Icon: BookOpen,
        text: "SCORM course player with progress tracking, an AI tutor on Groq (Llama 3.3) and Gemini, text-to-speech with word highlighting, quizzes and admin analytics.",
        tags: ["SCORM", "Groq", "Gemini", "TTS"],
      },
      {
        title: "Company Website",
        Icon: Globe,
        text: "React site prerendered at build time for SEO, an admin CMS for courses and pages, schema-driven enrollment forms with PDF export, and live course ratings.",
        tags: ["React", "SEO", "CMS"],
      },
      {
        title: "HR & Project Management",
        Icon: Users,
        text: "90+ Express endpoints with JWT and 5 user roles, Socket.IO notifications, sprint boards, leave approvals and MongoDB aggregation reports.",
        tags: ["Express", "RBAC", "Socket.IO", "Aggregation"],
      },
    ],
  },
  {
    title: "Web Development Intern",
    company: "Brainpulse",
    location: "Noida, IN",
    period: "Jun 2025 – Aug 2025",
    current: false,
    highlights: [
      {
        title: "Client Websites",
        Icon: CodeXml,
        text: "Built React.js components for client sites and Python scripts for content formatting; UI responsiveness improved by about 20%.",
        tags: ["React.js", "JavaScript", "Python"],
      },
    ],
  },
];

function HighlightCard({ item, index }: { item: Highlight; index: number }) {
  const { Icon } = item;
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, ease: EASE, delay: index * 0.1 }}
      className="group flex h-full gap-4 rounded-lg border border-border-subtle bg-surface-dim/80 p-5 hover:border-white/15 hover:bg-white/[0.03] transition-colors duration-300"
    >
      <motion.div
        initial={{ scale: 0, rotate: -60 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.25 + index * 0.1 }}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-accent bg-white/[0.03] text-text-muted group-hover:text-accent-white group-hover:border-white/25 group-hover:-translate-y-0.5 transition-[color,border-color,translate] duration-300"
      >
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </motion.div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className="font-hanken text-[14px] font-bold text-accent-white leading-snug">
          {item.title}
        </h4>
        <p className="mt-1.5 font-hanken text-[13px] text-text-muted leading-relaxed">
          {item.text}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {item.tags.map((t, ti) => (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.45 + index * 0.1 + ti * 0.05 }}
              key={t}
              className="font-mono text-[9px] uppercase tracking-wider rounded-sm px-1.5 py-0.5 bg-white/[0.04] text-text-muted"
            >
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function TimelineItem({ job }: { job: ExpJob }) {
  const count = job.highlights.length;
  return (
    <div className="relative pl-14 md:pl-16">
      {/* Timeline node */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
        className={`absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border ${
          job.current
            ? "border-white bg-accent-white text-black shadow-[0_0_24px_rgba(255,255,255,0.25)]"
            : "border-border-accent bg-background text-text-muted"
        }`}
      >
        <Briefcase className="h-4 w-4" strokeWidth={2} />
        {job.current && (
          <span className="absolute inset-0 rounded-full border border-white/50 animate-ping [animation-duration:2.5s]" />
        )}
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: -32, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className="mb-5"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-hanken text-lg md:text-xl font-extrabold tracking-tight text-accent-white">
            {job.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] text-text-muted tracking-wide">
            {job.period}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-hanken text-[13px] text-text-muted">
          <span className="font-semibold text-accent-white/90">{job.company}</span>
          {job.companyFull && <span className="hidden md:inline">· {job.companyFull}</span>}
          <span className="inline-flex items-center gap-1">
            · <MapPin className="h-3 w-3" /> {job.location}
          </span>
        </div>
        {job.steps && (
          <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-text-muted">
            {job.steps.map((s, i) => (
              <span key={s} className="inline-flex items-center gap-2">
                {i > 0 && <ArrowRight className="h-3 w-3 opacity-60" />}
                <span
                  className={`rounded-full border px-2.5 py-1 ${
                    i === job.steps!.length - 1
                      ? "border-white/25 text-accent-white/90"
                      : "border-border-accent"
                  }`}
                >
                  {s}
                </span>
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {job.highlights.map((h, i) => {
          const wide = count === 1 || (i === count - 1 && count % 2 === 1);
          return (
            <Tilt key={h.title} max={4} className={wide ? "md:col-span-2" : ""}>
              <HighlightCard item={h} index={i} />
            </Tilt>
          );
        })}
      </div>
    </div>
  );
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Rail "draws" itself as the timeline scrolls through the viewport
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const railScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const headTop = useTransform(railScale, (v) => `calc(40px + ${v} * (100% - 40px))`);
  const headOpacity = useTransform(railScale, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <section
      id="experience"
      className="py-section-gap px-margin-page relative z-20 border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-gutter-grid">
        {/* Left column */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-400/70 mb-4 block"
            >
              02 — Professional History
            </motion.span>
            <div className="overflow-hidden">
              <RevealText lines={["Work", "Experience"]} className="font-hanken text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none" />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative lg:col-span-9">
          <div className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-border-subtle" />
          <motion.div
            style={{ scaleY: railScale }}
            className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 origin-top bg-linear-to-b from-white/90 via-white/50 to-white/20"
          />
          <motion.div
            style={{ top: headTop, opacity: headOpacity }}
            className="pointer-events-none absolute left-5 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_5px_rgba(255,255,255,0.45)]"
          />
          <div className="space-y-14">
            {jobs.map((job) => (
              <TimelineItem key={job.company} job={job} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

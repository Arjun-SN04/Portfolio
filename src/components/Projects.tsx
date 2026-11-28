"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import RevealText from "./fx/RevealText";
import { ExternalLink, GitFork } from "lucide-react";
import { useIsTouch, useMediaQuery } from "@/hooks/useMediaQuery";
import Tilt from "./fx/Tilt";
import Magnetic from "./fx/Magnetic";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  tech: string[];
  category: "fullstack" | "frontend";
  year: string;
  liveLink: string;
  githubLink: string;
  image: string; // static fallback shown on phones
}

const projects: Project[] = [
  {
    title: "Kova",
    subtitle: "Messaging & Calling App",
    description:
      "Started as NexChat and grew into a 40K+ line messaging and calling app with 220+ REST endpoints and 22 Mongoose models. Supports groups, channels, read receipts, presence and an AI assistant.",
    points: [
      "Real-time groups, channels, read receipts and presence over Socket.IO, backed by 220+ REST endpoints.",
      "Voice and video calls over WebRTC, including group calls for up to 8 people and screen sharing.",
      "Groq-powered assistant that picks the right tool per request: scheduled messages, web search, image reading, Whisper transcription, TTS and image generation.",
      "Messages encrypted at rest with AES-256-GCM. Backend runs in Docker behind Nginx on Oracle Cloud; frontend is a PWA with push notifications.",
    ],
    tech: ["React 19", "Zustand", "Node.js", "Express.js", "Socket.IO", "WebRTC", "MongoDB", "Groq", "Docker", "Nginx"],
    category: "fullstack",
    year: "2025",
    liveLink: "https://kova-im.vercel.app/home",
    githubLink: "https://github.com/Arjun-SN04/Kova",
    image: "/images/nexchat.png",
  },
  {
    title: "Horizn",
    subtitle: "Travel Listing & Booking Platform",
    description:
      "A travel listing and booking platform where users discover, list, book and review stays, with a clustered map view, street-level imagery and admin tooling.",
    points: [
      "REST API for listings, bookings, reviews and wishlists, with Joi validation, Passport.js sessions and owner/admin checks.",
      "Map view with MapLibre GL and Supercluster for grouping markers, plus Nominatim geocoding and Mapillary street view.",
      "Admin pages for bookings and user reports, in-app notifications, rate limiting, and a Dockerized backend.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Passport.js", "MapLibre GL", "Cloudinary", "Docker"],
    category: "fullstack",
    year: "2024",
    liveLink: "https://horizn-og89.vercel.app/",
    githubLink: "https://github.com/Arjun-SN04/Horizn",
    image: "/images/horizn.png",
  },
  {
    title: "WorldAtlas",
    subtitle: "Country Data Explorer",
    description:
      "A React app for browsing 250+ countries with search, region filters, A-Z sorting and a detail page per country.",
    points: [
      "Search, region filters and A-Z sorting across 250+ countries from the REST Countries API.",
      "Detail page per country using React Router params.",
      "useTransition keeps filtering smooth on large lists; API calls go through a small Axios layer.",
    ],
    tech: ["React.js", "React Router", "Axios", "Tailwind CSS", "REST Countries API"],
    category: "frontend",
    year: "2023",
    liveLink: "https://worldatlas2004.netlify.app/",
    githubLink: "https://github.com/Arjun-SN04/WorldAtlas",
    image: "/images/worldatlas.png",
  },
];

type FilterCategory = "all" | "fullstack" | "frontend";

const filterTabs: { label: string; value: FilterCategory }[] = [
  { label: "All",        value: "all"       },
  { label: "Full-Stack", value: "fullstack" },
  { label: "Frontend",   value: "frontend"  },
];

// Renders the live site in an iframe at a fixed desktop viewport and scales it
// down to the card width, so the preview looks like a real browser screenshot.
const PREVIEW_W = 1280;
const PREVIEW_H = 800;

// Live iframes are heavy (full web apps), so phones/tablets get the screenshot.
function LivePreview({ url, title, image }: { url: string; title: string; image: string }) {
  const isDesktop = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / PREVIEW_W);
    });
    ro.observe(el);
    // Only mount the iframe once the card is near the viewport
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden bg-surface-container-low">
      {!isDesktop && (
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes="100vw"
          className="object-cover object-top grayscale transition-[filter] duration-500 group-hover:grayscale-0"
        />
      )}
      {isDesktop && !loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted animate-pulse">
            Loading live preview…
          </span>
        </div>
      )}
      {isDesktop && inView && scale > 0 && (
        <iframe
          src={url}
          title={`${title} live preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 left-0 origin-top-left border-0 pointer-events-none grayscale transition-[filter,opacity] duration-500 group-hover:grayscale-0 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: PREVIEW_W,
            height: PREVIEW_H,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}

function ProjectPreview({ project, className = "" }: { project: Project; className?: string }) {
  // Live Preview — clicks through to the live demo
  return (
    <Tilt className={className} max={7}>
    <motion.a
      href={project.liveLink}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full aspect-[16/10] overflow-hidden border border-border-subtle group relative cursor-pointer"
      data-cursor="view"
    >
      {/* Live site preview — real page rendered at desktop size, scaled to fit */}
      <LivePreview url={project.liveLink} title={project.title} image={project.image} />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/25 group-hover:bg-transparent transition-colors duration-500 z-10" />

      {/* Corner accents */}
      <motion.div
        initial={{ opacity: 0.3 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 right-4 w-6 h-6 border-t border-r border-white/50 z-20"
      />
      <motion.div
        initial={{ opacity: 0.3 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-white/50 z-20"
      />
    </motion.a>
    </Tilt>
  );
}

function ProjectInfo({
  project,
  isEven,
  className = "",
  reveal = true,
}: {
  project: Project;
  isEven: boolean;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <>
      {/* ── Project Info — staggered text reveal ── */}
      <div className={`space-y-6 ${className}`}>
        <div className="flex justify-between items-start">
          <div>
            <motion.span
              initial={reveal ? { opacity: 0, x: isEven ? -12 : 12 } : false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-mono text-xs text-text-muted tracking-widest uppercase mb-1 block"
            >
              {project.subtitle}
            </motion.span>
            <div className="overflow-hidden">
              <motion.h3
                initial={reveal ? { y: "100%" } : false}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="font-hanken text-2xl md:text-3xl font-extrabold uppercase tracking-tight"
              >
                {project.title}
              </motion.h3>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-text-muted">
              {project.category === "fullstack" ? "Full-Stack" : "Frontend"}
            </span>
          </div>
        </div>

        <motion.p
          initial={reveal ? { opacity: 0, y: 12 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-hanken text-sm text-text-muted leading-relaxed"
        >
          {project.description}
        </motion.p>

        {/* Bullet points — each staggers in */}
        <ul className="space-y-3">
          {project.points.map((pt, i) => (
            <motion.li
              key={i}
              initial={reveal ? { opacity: 0, x: isEven ? -20 : 20 } : false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.25 + i * 0.1 }}
              className="flex gap-3 font-hanken text-[13px] text-accent-white/80 leading-relaxed"
            >
              <span className="text-text-muted font-mono text-[10px] select-none mt-0.5 shrink-0">
                {(i + 1).toString().padStart(2, "0")}/
              </span>
              <span>{pt}</span>
            </motion.li>
          ))}
        </ul>

        {/* Tech Pills */}
        <motion.div
          initial={reveal ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap gap-2 pt-2"
        >
          {project.tech.map((tech, ti) => (
            <motion.span
              key={tech}
              initial={reveal ? { opacity: 0, scale: 0.85 } : false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.45 + ti * 0.04 }}
              whileHover={{ scale: 1.06, borderColor: "rgba(255,255,255,0.3)" }}
              className="font-mono text-[10px] uppercase tracking-wider bg-surface-container-low border border-border-subtle hover:text-accent-white px-2.5 py-1 text-text-muted transition-colors duration-200 cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Links */}
        <motion.div
          initial={reveal ? { opacity: 0, y: 8 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center gap-6 pt-4 border-t border-border-subtle/40"
        >
          <Magnetic strength={0.2}>
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent-white border border-accent-white/30 px-4 py-2 hover:bg-accent-white hover:text-black transition-all duration-300 group"
          >
            Live Demo
            <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
          </Magnetic>

          <Magnetic strength={0.2}>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-text-muted border border-border-subtle px-4 py-2 hover:text-accent-white hover:border-accent-white/40 transition-all duration-300 group"
          >
            <GitFork className="h-3.5 w-3.5 group-hover:rotate-12 transition-transform duration-300" />
            GitHub
          </a>
          </Magnetic>
        </motion.div>
      </div>
    </>
  );
}

// ── Per-card scroll-stacking animation ──
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;

  const isMobile = useIsTouch();

  // Full scroll range through viewport — drives all card transforms
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress,
    [0, 0.18, 0.82, 1],
    [isMobile ? 20 : 60, 0, 0, isMobile ? -5 : -20]
  );
  const rawScale = useTransform(scrollYProgress,
    [0, 0.15, 0.82, 1],
    [0.97, 1, 1, 0.98]
  );

  // 3D entrance: card starts tipped back and flattens as it scrolls in
  const rawRotX = useTransform(scrollYProgress, [0, 0.22], [isMobile ? 0 : 16, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.15], [0.2, 1]);

  const y     = useSpring(rawY,     { stiffness: 80, damping: 22 });
  const rotateX = useSpring(rawRotX, { stiffness: 80, damping: 22 });
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 22 });
  const scale = useSpring(rawScale, { stiffness: 80, damping: 22 });

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, rotateX, opacity, transformPerspective: 1400 }}
      className={`flex flex-col lg:flex-row gap-8 lg:gap-14 items-center
        ${isEven ? "" : "lg:flex-row-reverse"}
      `}
    >
      <ProjectPreview project={project} className="w-full lg:w-[50%]" />

      <ProjectInfo project={project} isEven={isEven} className="w-full lg:w-[50%]" />
    </motion.div>
  );
}

// ── Desktop: pinned showcase ──
// The section sticks to the screen while you scroll; previews swap with a 3D
// flip and the project details cross-fade alongside.
function FlipFace({
  project,
  i,
  n,
  progress,
  active,
}: {
  project: Project;
  i: number;
  n: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const seg = 1 / n;
  const c = (i + 0.5) * seg;
  const first = i === 0;
  const last = i === n - 1;

  // Scroll-linked transforms may run on the browser's native animation engine,
  // which requires offsets within [0, 1] and in order — so clamp and de-dupe.
  const fit = (input: number[], output: number[]): [number[], number[]] => {
    const xs: number[] = [];
    const ys: number[] = [];
    input.forEach((x, k) => {
      const cx = Math.min(1, Math.max(0, x));
      if (xs.length && cx <= xs[xs.length - 1]) {
        ys[ys.length - 1] = output[k];
        return;
      }
      xs.push(cx);
      ys.push(output[k]);
    });
    return [xs, ys];
  };

  const flip = [c - seg, c - seg * 0.3, c + seg * 0.3, c + seg];
  const fade = [c - seg * 0.8, c - seg * 0.45, c + seg * 0.45, c + seg * 0.8];
  const rotateY = useTransform(progress, ...fit(flip, [first ? 0 : 80, 0, 0, last ? 0 : -80]));
  const z = useTransform(progress, ...fit(flip, [first ? 0 : -260, 0, 0, last ? 0 : -260]));
  const opacity = useTransform(progress, ...fit(fade, [first ? 1 : 0, 1, 1, last ? 1 : 0]));
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div
      style={{ rotateY, z, opacity, visibility, pointerEvents: active ? "auto" : "none" }}
      className="absolute inset-0 will-change-transform [backface-visibility:hidden]"
    >
      <ProjectPreview project={project} className="h-full w-full" />
    </motion.div>
  );
}

function PinnedShowcase({ items }: { items: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = items.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Lenis already smooths the scroll, so drive the 3D flip directly from it
  const progress = scrollYProgress;
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  const jumpTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + scrollable * ((i + 0.5) / n), behavior: "smooth" });
  };

  const project = items[active];

  return (
    <div ref={ref} style={{ height: `${n * 100}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center pt-16">
        <div className="grid w-full grid-cols-12 items-center gap-12">
          {/* Details */}
          <div className="col-span-5">
            <div className="mb-6 flex items-center gap-4 font-mono text-[11px] text-text-muted">
              <span className="text-accent-white">{String(active + 1).padStart(2, "0")}</span>
              <div className="relative h-px w-24 bg-border-accent">
                <motion.div
                  style={{ scaleX: progress }}
                  className="absolute inset-0 origin-left bg-accent-white"
                />
              </div>
              <span>{String(n).padStart(2, "0")}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectInfo project={project} isEven reveal={false} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D flipping previews */}
          <div className="col-span-7">
            <div className="relative aspect-[16/10]" style={{ perspective: 1800, transformStyle: "preserve-3d" }}>
              {items.map((p, i) => (
                <FlipFace key={p.title} project={p} i={i} n={n} progress={progress} active={i === active} />
              ))}
            </div>
            <div className="mt-6 flex justify-center gap-2">
              {items.map((p, i) => (
                <button
                  key={p.title}
                  onClick={() => jumpTo(i)}
                  aria-label={`Show ${p.title}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? "w-8 bg-accent-white" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const pinned = useMediaQuery("(min-width: 1024px) and (min-height: 700px) and (pointer: fine)");

  const filtered = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  return (
    <section id="work" className="pt-16 pb-section-gap px-margin-page relative z-20 border-t border-border-subtle">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 relative pb-6">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-400/70 mb-3 block"
          >
            01 — Selected Works
          </motion.span>
          <RevealText lines={["Featured Projects"]} className="font-hanken text-4xl md:text-5xl font-bold uppercase tracking-tight" />
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-mono text-xs text-text-muted mt-2 md:mt-0"
        >
          ({projects.length.toString().padStart(2, "0")}) PROJECTS
        </motion.span>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="absolute bottom-0 left-0 right-0 h-px bg-border-subtle origin-left"
        />
      </div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex gap-2 mb-6 md:mb-8"
      >
        {filterTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveFilter(tab.value)}
            className={`font-mono text-[10px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${
              activeFilter === tab.value
                ? "border-accent-white bg-accent-white text-background"
                : "border-border-subtle text-text-muted hover:border-border-accent hover:text-accent-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Projects — scroll-stacking cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col"
        >
          {pinned && filtered.length > 1 ? (
            <PinnedShowcase items={filtered} />
          ) : (
            filtered.map((project, index) => (
              <div key={project.title} className="py-10 md:py-14">
                <ProjectCard project={project} index={index} />
              </div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

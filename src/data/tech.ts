import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiSocketdotio, SiTailwindcss,
  SiJavascript, SiPython, SiOpenjdk, SiGit, SiGithub, SiVercel, SiPostman,
  SiMysql, SiMongoose, SiGooglegemini, SiOpenai, SiStripe, SiJsonwebtokens,
  SiDocker, SiNginx, SiWebrtc, SiVite, SiCloudflare,
} from "react-icons/si";
import type { IconType } from "react-icons";

export interface Tech {
  name: string;
  Icon?: IconType;
  color: string;
}

// Mirrors the "Technical Skills" section of the resume.
// Items without a brand icon (Groq, Zustand, Oracle Cloud) render a monogram.
export const techStack: Tech[] = [
  // Languages
  { name: "JavaScript",   Icon: SiJavascript,    color: "#F7DF1E" },
  { name: "Python",       Icon: SiPython,        color: "#FFD43B" },
  { name: "Java",         Icon: SiOpenjdk,       color: "#F89820" },
  // Frontend
  { name: "React",        Icon: SiReact,         color: "#61DAFB" },
  { name: "Tailwind",     Icon: SiTailwindcss,   color: "#38bdf8" },
  { name: "Zustand",                             color: "#d8a35a" },
  { name: "Vite",         Icon: SiVite,          color: "#a78bfa" },
  // Backend
  { name: "Node.js",      Icon: SiNodedotjs,     color: "#6DB33F" },
  { name: "Express",      Icon: SiExpress,       color: "#c8c8c8" },
  { name: "Socket.IO",    Icon: SiSocketdotio,   color: "#c8c8c8" },
  { name: "WebRTC",       Icon: SiWebrtc,        color: "#e0e0e0" },
  // Databases
  { name: "MongoDB",      Icon: SiMongodb,       color: "#47A248" },
  { name: "Mongoose",     Icon: SiMongoose,      color: "#c94a4a" },
  { name: "SQL",          Icon: SiMysql,         color: "#4479A1" },
  // AI & LLM
  { name: "Gemini",       Icon: SiGooglegemini,  color: "#8E75FF" },
  { name: "OpenAI",       Icon: SiOpenai,        color: "#d0d0d0" },
  { name: "Groq",                                color: "#F55036" },
  // Security
  { name: "JWT",          Icon: SiJsonwebtokens, color: "#d63aff" },
  // Cloud & DevOps
  { name: "Docker",       Icon: SiDocker,        color: "#2496ED" },
  { name: "Nginx",        Icon: SiNginx,         color: "#009639" },
  { name: "Oracle Cloud",                        color: "#F80000" },
  { name: "Cloudflare R2", Icon: SiCloudflare,   color: "#F38020" },
  // Tools
  { name: "Git",          Icon: SiGit,           color: "#F05032" },
  { name: "GitHub",       Icon: SiGithub,        color: "#d0d0d0" },
  { name: "Vercel",       Icon: SiVercel,        color: "#d0d0d0" },
  { name: "Stripe",       Icon: SiStripe,        color: "#635BFF" },
  { name: "Postman",      Icon: SiPostman,       color: "#FF6C37" },
];

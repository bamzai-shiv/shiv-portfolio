// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { PROJECTS } from "../../data";
// import Section from "./Section";

// gsap.registerPlugin(ScrollTrigger);

// /* ------------------------------------------------------------------

// *   8 DUMMY PROJECTS*

// *   Your real projects from ../data come first. Dummy ones only fill the*

// *   remaining slots up to 8, so as you add real projects they replace*

// *   the dummy ones automatically. Same shape as your data:*

// *   { name, line, tags, category, link | url, image }*

// *------------------------------------------------------------------ */

// const TARGET = 8;

// const DUMMY = [
//   {
//     name: "HR Assistant Bot",

//     category: "AI",

//     line: "An LLM chatbot that answers employee HR questions, drafts policy replies and routes requests to the right team.",

//     tags: ["React", "Node.js", "LLM"],

//     link: "https://example.com",
//   },

//   {
//     name: "Resume Analyzer",

//     category: "AI",

//     line: "Upload a resume and get a structured skills summary, a role-fit score and clear suggestions for improvement.",

//     tags: ["React", "Express", "LLM"],

//     link: "https://example.com",
//   },

//   {
//     name: "Interview Generator",

//     category: "AI",

//     line: "Turns a job description into role-specific interview questions with a scoring rubric for each one.",

//     tags: ["React", "REST API", "LLM"],

//     link: "https://example.com",
//   },

//   {
//     name: "Company Website",

//     category: "Web",

//     line: "A fast, responsive marketing site built on a reusable component library and a polished brand identity.",

//     tags: ["React", "Tailwind", "Design System"],

//     link: "https://example.com",
//   },

//   {
//     name: "Monitoring Dashboard",

//     category: "Dashboard",

//     line: "Live service health, uptime and alert views designed so the important signal is never buried.",

//     tags: ["React", "Charts", "WebSockets"],

//     link: "https://example.com",
//   },

//   {
//     name: "Analytics Console",

//     category: "Dashboard",

//     line: "A reporting workspace with filters, saved views and exportable charts for non-technical teams.",

//     tags: ["React", "Node.js", "REST API"],

//     link: "https://example.com",
//   },

//   {
//     name: "Brand Identity Kit",

//     category: "Design",

//     line: "Logo, colour system, typography and social templates packaged into one clear brand guideline.",

//     tags: ["Figma", "Branding", "Typography"],

//     link: "https://example.com",
//   },

//   {
//     name: "Campaign Banner System",

//     category: "Design",

//     line: "A flexible template system for hero, category and social banners across campaigns.",

//     tags: ["Figma", "Campaigns", "Visual Design"],

//     link: "https://example.com",
//   },
// ];

// const REAL = Array.isArray(PROJECTS) ? PROJECTS : [];

// const LIST = [...REAL, ...DUMMY.slice(0, Math.max(0, TARGET - REAL.length))];

// const ACCENTS = [
//   "#3b8bff",
//   "#a78bfa",
//   "#f472b6",
//   "#34d399",
//   "#fbbf24",
//   "#22d3ee",
//   "#fb7185",
//   "#a3e635",
// ];

// const getCategory = (p) => p.category || "Featured";

// const pad = (n) => String(n).padStart(2, "0");

// const slug = (s) =>
//   s
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-|-$/g, "");

// const prefersReduced = () =>
//   typeof window !== "undefined" &&
//   window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// const startClip = (d) =>
//   d > 0
//     ? "inset(-20% -20% -20% 120% round 28px)"
//     : "inset(-20% 120% -20% -20% round 28px)";

// const FULL_CLIP = "inset(-20% -20% -20% -20% round 28px)";


// /* ---------- generated screens (used when a project has no image) ---------- */

// const GRAD = (n) => (
//   <defs>
//     <linearGradient id={"sc-g-" + n} x1="0" y1="0" x2="1" y2="1">
//       <stop offset="0" style={{ stopColor: "var(--sa)" }} />

//       <stop offset="1" stopColor="#ec4899" />
//     </linearGradient>

//     <linearGradient id={"sc-v-" + n} x1="0" y1="0" x2="0" y2="1">
//       <stop offset="0" style={{ stopColor: "var(--sa)", stopOpacity: 0.55 }} />

//       <stop offset="1" style={{ stopColor: "var(--sa)", stopOpacity: 0 }} />
//     </linearGradient>
//   </defs>
// );

// function ArtDashboard({ n }) {
//   const bars = [34, 58, 44, 78, 62, 92, 68, 104, 80];

//   return (
//     <svg
//       className="sc-art"
//       viewBox="0 0 480 300"
//       preserveAspectRatio="xMidYMid slice"
//       aria-hidden="true"
//     >
//       {GRAD(n)}

//       <rect className="f1" x="0" y="0" width="84" height="300" />

//       <circle className="ac" cx="42" cy="38" r="14" />

//       {[92, 128, 164].map((y) => (
//         <circle key={y} className="f2" cx="42" cy={y} r="8" />
//       ))}

//       <rect className="f2" x="104" y="22" width="150" height="14" rx="7" />

//       <rect className="ac" x="400" y="19" width="58" height="20" rx="10" />

//       {[104, 214, 324].map((x, i) => (
//         <g key={x}>
//           <rect className="f1" x={x} y="58" width="100" height="62" rx="13" />

//           <rect className="f2" x={x + 14} y="74" width="38" height="6" rx="3" />

//           <rect
//             className={i === 1 ? "ac" : "f2"}
//             x={x + 14}
//             y="92"
//             width={58 - i * 8}
//             height="14"
//             rx="7"
//           />
//         </g>
//       ))}

//       {bars.map((h, i) => (
//         <rect
//           key={i}
//           x={112 + i * 38}
//           y={286 - h}
//           width="24"
//           height={h}
//           rx="5"
//           fill={"url(#sc-v-" + n + ")"}
//           stroke="var(--sa)"
//           strokeOpacity=".5"
//         />
//       ))}
//     </svg>
//   );
// }

// function ArtChat() {
//   return (
//     <svg
//       className="sc-art"
//       viewBox="0 0 480 300"
//       preserveAspectRatio="xMidYMid slice"
//       aria-hidden="true"
//     >
//       <rect className="f1" x="0" y="0" width="480" height="50" />

//       <circle className="ac" cx="34" cy="25" r="12" />

//       <rect className="f2" x="56" y="19" width="90" height="10" rx="5" />

//       <circle cx="450" cy="25" r="4" fill="#28c840" className="dot" />

//       <rect className="f1" x="28" y="70" width="214" height="46" rx="18" />

//       <rect className="f2" x="44" y="84" width="140" height="7" rx="3.5" />

//       <rect className="f2" x="44" y="97" width="92" height="7" rx="3.5" />

//       <rect className="ac" x="228" y="130" width="224" height="42" rx="18" />

//       <rect
//         x="246"
//         y="146"
//         width="150"
//         height="7"
//         rx="3.5"
//         fill="#fff"
//         opacity=".85"
//       />

//       <rect className="f1" x="28" y="186" width="112" height="34" rx="17" />

//       {[56, 74, 92].map((x, i) => (
//         <circle
//           key={x}
//           className="f2 dot"
//           style={{ animationDelay: i * 0.2 + "s" }}
//           cx={x}
//           cy="203"
//           r="4"
//         />
//       ))}

//       <rect className="f1" x="28" y="256" width="424" height="30" rx="15" />

//       <circle className="ac" cx="432" cy="271" r="10" />
//     </svg>
//   );
// }

// function ArtMonitor({ n }) {
//   const pts = "28,230 80,206 128,218 184,160 240,182 296,126 352,148 452,92";

//   return (
//     <svg
//       className="sc-art"
//       viewBox="0 0 480 300"
//       preserveAspectRatio="xMidYMid slice"
//       aria-hidden="true"
//     >
//       {GRAD(n)}

//       {[28, 168, 308].map((x) => (
//         <g key={x}>
//           <rect className="f1" x={x} y="18" width="136" height="40" rx="12" />

//           <rect className="f2" x={x + 12} y="30" width="44" height="6" rx="3" />

//           <rect className="ac" x={x + 12} y="42" width="62" height="8" rx="4" />
//         </g>
//       ))}

//       {[100, 140, 180, 220, 260].map((y) => (
//         <line key={y} className="gl" x1="28" x2="452" y1={y} y2={y} />
//       ))}

//       <polygon points={pts + " 452,290 28,290"} fill={"url(#sc-v-" + n + ")"} />

//       <polyline
//         points={pts}
//         fill="none"
//         style={{ stroke: "var(--sa)" }}
//         strokeWidth="3"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />

//       <line
//         x1="28"
//         x2="452"
//         y1="130"
//         y2="130"
//         stroke="#ec4899"
//         strokeOpacity=".7"
//         strokeDasharray="4 6"
//       />

//       <circle cx="296" cy="126" r="5" fill="#ec4899" />

//       <circle className="ac dot" cx="452" cy="92" r="6" />
//     </svg>
//   );
// }

// function ArtLanding({ n }) {
//   return (
//     <svg
//       className="sc-art"
//       viewBox="0 0 480 300"
//       preserveAspectRatio="xMidYMid slice"
//       aria-hidden="true"
//     >
//       {GRAD(n)}

//       <circle className="ac" cx="36" cy="28" r="10" />

//       {[90, 150, 210].map((x) => (
//         <rect
//           key={x}
//           className="f2"
//           x={x}
//           y="24"
//           width="44"
//           height="8"
//           rx="4"
//         />
//       ))}

//       <rect className="ac" x="392" y="16" width="64" height="24" rx="12" />

//       <rect className="f2" x="36" y="84" width="230" height="24" rx="9" />

//       <rect className="f2" x="36" y="116" width="176" height="24" rx="9" />

//       <rect className="f1" x="36" y="154" width="206" height="8" rx="4" />

//       <rect className="f1" x="36" y="170" width="168" height="8" rx="4" />

//       <rect className="ac" x="36" y="200" width="104" height="34" rx="17" />

//       <rect className="f1" x="150" y="200" width="104" height="34" rx="17" />

//       <circle
//         cx="372"
//         cy="156"
//         r="82"
//         fill={"url(#sc-g-" + n + ")"}
//         opacity=".85"
//       />

//       <circle className="f1" cx="326" cy="204" r="42" />

//       <rect className="f0" x="376" y="84" width="84" height="52" rx="13" />

//       <rect className="ac" x="388" y="98" width="40" height="8" rx="4" />

//       <rect className="f2" x="388" y="114" width="56" height="6" rx="3" />
//     </svg>
//   );
// }

// function ArtBrand({ n }) {
//   return (
//     <svg
//       className="sc-art"
//       viewBox="0 0 480 300"
//       preserveAspectRatio="xMidYMid slice"
//       aria-hidden="true"
//     >
//       {GRAD(n)}

//       <rect
//         x="40"
//         y="56"
//         width="124"
//         height="124"
//         rx="32"
//         fill={"url(#sc-g-" + n + ")"}
//       />

//       <circle
//         cx="102"
//         cy="118"
//         r="32"
//         fill="var(--bg, #0b0d12)"
//         opacity=".85"
//       />

//       <circle className="ac" cx="102" cy="118" r="12" />

//       <text
//         x="198"
//         y="128"
//         fontSize="76"
//         fontWeight="800"
//         fontStyle="italic"
//         style={{ fill: "var(--tx, #fff)" }}
//       >
//         Aa
//       </text>

//       <rect className="f2" x="198" y="148" width="170" height="8" rx="4" />

//       <rect className="f1" x="198" y="164" width="130" height="8" rx="4" />

//       {[60, 110, 160, 210].map((x, i) => (
//         <circle
//           key={x}
//           cx={x}
//           cy="238"
//           r="22"
//           className={i === 0 ? "ac" : i === 3 ? "f2" : undefined}
//           fill={i === 1 ? "#a78bfa" : i === 2 ? "#f472b6" : undefined}
//         />
//       ))}

//       <rect className="f1" x="352" y="56" width="92" height="190" rx="16" />

//       {[78, 100, 122].map((y, i) => (
//         <rect
//           key={y}
//           className={i === 0 ? "ac" : "f2"}
//           x="366"
//           y={y}
//           width={i === 0 ? 40 : 64}
//           height="8"
//           rx="4"
//         />
//       ))}

//       <rect className="f2" x="366" y="156" width="64" height="64" rx="12" />
//     </svg>
//   );
// }

// const ARTS = [ArtDashboard, ArtChat, ArtMonitor, ArtLanding, ArtBrand];

// const Arrow = ({ size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d="M7 17 17 7M8 7h9v9" />
//   </svg>
// );

// const Chevron = ({ dir }) => (
//   <svg
//     width="20"
//     height="20"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
//   </svg>
// );

// /* ---------- carousel ----------

// *   All slides stay in the DOM, stacked. GSAP timelines wipe the next browser*

// *   frame in with a clip-path, slide the title in word by word, cross-fade the*

// *   colour wash and ghost number, and drive the autoplay bar on the thumbnails. */

// function Showcase({ projects }) {
//   const n = projects.length;

//   const reduced = prefersReduced();

//   const rootRef = useRef(null);

//   const stageRef = useRef(null);

//   const tiltRef = useRef(null);

//   const railRef = useRef(null);

//   const infos = useRef([]);

//   const covers = useRef([]);

//   const ghosts = useRef([]);

//   const glows = useRef([]);

//   const thumbs = useRef([]);

//   const cur = useRef(0);

//   const busy = useRef(true);

//   const pending = useRef(null);

//   const auto = useRef(null);

//   const hover = useRef(false);

//   const visible = useRef(false);

//   const playingRef = useRef(!reduced);

//   const drag = useRef({ x: 0, y: 0, down: false, block: false }).current;

//   const tiltTo = useRef({});

//   const [active, setActive] = useState(0);

//   const [playing, setPlaying] = useState(!reduced);

//   const words = (el) => el.querySelectorAll(".sc-w > span");

//   const fades = (el) => el.querySelectorAll(".sc-fade");

//   const fills = () =>
//     thumbs.current.map((t) => t?.querySelector(".sc-fill")).filter(Boolean);

//   /* ----- autoplay (progress bar lives on the active thumbnail) ----- */

//   const resetFills = () => {
//     gsap.set(fills(), { scaleX: 0 });

//     if (!playingRef.current) {
//       const f = thumbs.current[cur.current]?.querySelector(".sc-fill");

//       if (f) gsap.set(f, { scaleX: 1 });
//     }
//   };

//   const startAuto = () => {
//     auto.current?.kill();

//     resetFills();

//     if (!playingRef.current || reduced || n < 2) return;

//     const f = thumbs.current[cur.current]?.querySelector(".sc-fill");

//     if (!f) return;

//     auto.current = gsap.to(f, {
//       scaleX: 1,
//       duration: 6,
//       ease: "none",
//       onComplete: () => next(),
//     });

//     if (hover.current || !visible.current) auto.current.pause();
//   };

//   const pauseAuto = () => auto.current?.pause();

//   const resumeAuto = () => {
//     if (!hover.current && visible.current && !drag.down) auto.current?.play();
//   };

//   /* ----- go to a slide ----- */

//   const go = (to, forcedDir) => {
//     if (to === cur.current) return;

//     if (busy.current) {
//       pending.current = to;
//       return;
//     }

//     busy.current = true;

//     auto.current?.kill();

//     const from = cur.current;

//     cur.current = to;

//     setActive(to);

//     const d =
//       forcedDir ?? (gsap.utils.wrap(-n / 2, n / 2, to - from) >= 0 ? 1 : -1);

//     const dur = reduced ? 0 : 1;

//     const oc = covers.current[from],
//       ic = covers.current[to];

//     const oi = infos.current[from],
//       ii = infos.current[to];

//     const imedia = ic.querySelector(".sc-media");

//     const tl = gsap.timeline({
//       onComplete: () => {
//         busy.current = false;

//         const p = pending.current;

//         pending.current = null;

//         if (p != null && p !== cur.current) go(p);
//         else startAuto();
//       },
//     });

//     // frames*

//     tl.set(ic, { visibility: "visible", zIndex: 2, clipPath: startClip(d) }, 0)

//       .set(oc, { zIndex: 1 }, 0)

//       .set(imedia, { scale: 1.3, xPercent: d * 14 }, 0)

//       .to(
//         oc,
//         { xPercent: -d * 10, scale: 0.94, duration: dur, ease: "power3.inOut" },
//         0,
//       )

//       .to(ic, { clipPath: FULL_CLIP, duration: dur, ease: "power3.inOut" }, 0)

//       .to(
//         imedia,
//         { scale: 1, xPercent: 0, duration: dur * 1.2, ease: "power3.out" },
//         0,
//       )

//       .set(oc, { visibility: "hidden", xPercent: 0, scale: 1 }, dur);

//     // colour wash + ghost number*

//     tl.to(glows.current[from], { opacity: 0, duration: dur }, 0)

//       .to(glows.current[to], { opacity: 1, duration: dur }, 0)

//       .to(
//         ghosts.current[from],
//         { opacity: 0, yPercent: -15, duration: dur * 0.5, ease: "power2.in" },
//         0,
//       )

//       .fromTo(
//         ghosts.current[to],
//         { opacity: 0, yPercent: 15 },
//         { opacity: 1, yPercent: 0, duration: dur * 0.8, ease: "power3.out" },
//         dur * 0.3,
//       );

//     // text out, then in*

//     tl.to(
//       words(oi),
//       {
//         yPercent: -115,
//         duration: dur * 0.45,
//         stagger: 0.025,
//         ease: "power3.in",
//       },
//       0,
//     )

//       .to(
//         fades(oi),
//         { opacity: 0, y: -14, duration: dur * 0.35, stagger: 0.03 },
//         0,
//       )

//       .set(oi, { visibility: "hidden" }, dur * 0.5)

//       .set(ii, { visibility: "visible" }, dur * 0.4)

//       .fromTo(
//         words(ii),
//         { yPercent: 115 },
//         {
//           yPercent: 0,
//           duration: dur * 0.85,
//           stagger: 0.04,
//           ease: "power3.out",
//         },
//         dur * 0.4,
//       )

//       .fromTo(
//         fades(ii),
//         { opacity: 0, y: 24 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: dur * 0.7,
//           stagger: 0.07,
//           ease: "power3.out",
//           clearProps: "transform",
//         },
//         dur * 0.55,
//       );
//   };

//   const next = () => go((cur.current + 1) % n, 1);

//   const prev = () => go((cur.current - 1 + n) % n, -1);

//   const togglePlay = () => {
//     const v = !playingRef.current;

//     playingRef.current = v;

//     setPlaying(v);

//     if (v) startAuto();
//     else {
//       auto.current?.kill();
//       resetFills();
//     }
//   };

//   /* ----- first paint: hide everything, play the intro on scroll ----- */

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const i0 = infos.current[0],
//         c0 = covers.current[0];

//       gsap.set(glows.current, { opacity: 0 });

//       gsap.set(glows.current[0], { opacity: 1 });

//       gsap.set(ghosts.current, { opacity: 0 });

//       if (reduced) {
//         gsap.set(ghosts.current[0], { opacity: 1 });

//         busy.current = false;

//         return;
//       }

//       gsap.set(c0, { clipPath: startClip(1) });

//       gsap.set(c0.querySelector(".sc-media"), { scale: 1.3, xPercent: 14 });

//       gsap.set(words(i0), { yPercent: 115 });

//       gsap.set(fades(i0), { opacity: 0, y: 24 });

//       gsap.set(thumbs.current, { opacity: 0, y: 24 });

//       ScrollTrigger.create({
//         trigger: stageRef.current,

//         start: "top 78%",

//         once: true,

//         onEnter: () => {
//           gsap
//             .timeline({
//               onComplete: () => {
//                 busy.current = false;
//                 startAuto();
//               },
//             })

//             .to(
//               c0,
//               { clipPath: FULL_CLIP, duration: 1.3, ease: "power3.inOut" },
//               0,
//             )

//             .to(
//               c0.querySelector(".sc-media"),
//               { scale: 1, xPercent: 0, duration: 1.5, ease: "power3.out" },
//               0,
//             )

//             .to(
//               words(i0),
//               { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power3.out" },
//               0.35,
//             )

//             .to(
//               fades(i0),
//               {
//                 opacity: 1,
//                 y: 0,
//                 duration: 0.7,
//                 stagger: 0.08,
//                 ease: "power3.out",
//                 clearProps: "transform",
//               },
//               0.6,
//             )

//             .to(ghosts.current[0], { opacity: 1, duration: 1 }, 0.3)

//             .to(
//               thumbs.current,
//               {
//                 opacity: 1,
//                 y: 0,
//                 duration: 0.6,
//                 stagger: 0.05,
//                 ease: "power3.out",
//                 clearProps: "transform",
//               },
//               0.7,
//             );
//         },
//       });

//       // autoplay only while the carousel is on screen*

//       ScrollTrigger.create({
//         trigger: rootRef.current,

//         start: "top bottom",

//         end: "bottom top",

//         onToggle: (self) => {
//           visible.current = self.isActive;

//           if (self.isActive) resumeAuto();
//           else pauseAuto();
//         },
//       });

//       // cursor tilt on the browser frame*

//       gsap.set(tiltRef.current, { transformPerspective: 1200 });

//       tiltTo.current = {
//         rx: gsap.quickTo(tiltRef.current, "rotationX", {
//           duration: 0.7,
//           ease: "power3.out",
//         }),

//         ry: gsap.quickTo(tiltRef.current, "rotationY", {
//           duration: 0.7,
//           ease: "power3.out",
//         }),
//       };
//     }, rootRef);

//     return () => {
//       auto.current?.kill();

//       ctx.revert();
//     };
//   }, []);

//   // only the visible slide is reachable by keyboard / screen readers*

//   useEffect(() => {
//     infos.current.forEach((el, i) => {
//       if (el) {
//         el.inert = i !== active;
//         el.setAttribute("aria-hidden", String(i !== active));
//       }
//     });

//     covers.current.forEach((el, i) => {
//       if (el) {
//         el.inert = i !== active;
//         el.setAttribute("aria-hidden", String(i !== active));
//       }
//     });

//     // keep the active thumbnail in view on small screens*

//     const rail = railRef.current,
//       t = thumbs.current[active];

//     if (rail && t && rail.scrollWidth > rail.clientWidth) {
//       rail.scrollTo({
//         left: t.offsetLeft - (rail.clientWidth - t.offsetWidth) / 2,
//         behavior: "smooth",
//       });
//     }
//   }, [active]);

//   /* ----- input: swipe, keys, tilt ----- */

//   const onPointerDown = (e) => {
//     drag.down = true;
//     drag.x = e.clientX;
//     drag.y = e.clientY;
//     drag.block = false;

//     pauseAuto();
//   };

//   const onPointerUp = (e) => {
//     if (!drag.down) return;

//     drag.down = false;

//     const dx = e.clientX - drag.x,
//       dy = e.clientY - drag.y;

//     if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
//       drag.block = true;

//       if (dx < 0) next();
//       else prev();
//     }

//     resumeAuto();
//   };

//   const onClickCapture = (e) => {
//     if (drag.block) {
//       e.preventDefault();
//       e.stopPropagation();
//       drag.block = false;
//     }
//   };

//   const onPointerMove = (e) => {
//     if (e.pointerType !== "mouse" || reduced || !tiltTo.current.rx) return;

//     const r = tiltRef.current.getBoundingClientRect();

//     const nx = Math.max(
//       -1,
//       Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width),
//     );

//     const ny = Math.max(
//       -1,
//       Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height),
//     );

//     tiltTo.current.ry(nx * 7);

//     tiltTo.current.rx(-ny * 6);
//   };

//   const onPointerLeave = () => {
//     tiltTo.current.rx?.(0);
//     tiltTo.current.ry?.(0);
//   };

//   const onKeyDown = (e) => {
//     if (e.key === "ArrowRight") {
//       e.preventDefault();
//       next();
//     }

//     if (e.key === "ArrowLeft") {
//       e.preventDefault();
//       prev();
//     }
//   };

//   const enter = () => {
//     hover.current = true;
//     pauseAuto();
//   };

//   const leave = () => {
//     hover.current = false;
//     resumeAuto();
//   };

//   return (
//     <div
//       ref={rootRef}
//       className="sc"
//       role="region"
//       aria-roledescription="carousel"
//       aria-label="Projects"
//       tabIndex={0}
//       onKeyDown={onKeyDown}
//       onMouseEnter={enter}
//       onMouseLeave={leave}
//       onFocus={enter}
//       onBlur={leave}
//     >
//       <p className="sr-only" aria-live="polite">
//         Project {active + 1} of {n}: {projects[active]?.name}
//       </p>

//       {/* colour wash */}

//       <div className="sc-glows" aria-hidden="true">
//         {projects.map((p, i) => (
//           <div
//             key={p.name}
//             ref={(el) => (glows.current[i] = el)}
//             className="sc-glow"
//             style={{
//               "--sa": ACCENTS[i % ACCENTS.length],
//               opacity: i === 0 ? 1 : 0,
//             }}
//           />
//         ))}
//       </div>

//       <div
//         ref={stageRef}
//         className="sc-stage"
//         onPointerDown={onPointerDown}
//         onPointerUp={onPointerUp}
//         onPointerCancel={onPointerUp}
//         onPointerMove={onPointerMove}
//         onPointerLeave={onPointerLeave}
//         onClickCapture={onClickCapture}
//       >
//         {/* text */}

//         <div className="sc-infos">
//           {projects.map((p, i) => {
//             const accent = ACCENTS[i % ACCENTS.length];

//             const url = p.link || p.url;

//             return (
//               <div
//                 key={p.name}
//                 ref={(el) => (infos.current[i] = el)}
//                 className="sc-info"
//                 style={{
//                   "--sa": accent,
//                   visibility: i === 0 ? "visible" : "hidden",
//                 }}
//                 role="group"
//                 aria-roledescription="slide"
//                 aria-label={`${i + 1} of ${n}`}
//               >
//                 <div className="sc-fade flex flex-wrap items-center gap-3">
//                   <span className="sc-cat">{getCategory(p)}</span>

//                   <span className="font-mono text-xs text-[var(--mut)]">
//                     Project {pad(i + 1)}
//                   </span>
//                 </div>

//                 <h3 className="sc-title" aria-label={p.name}>
//                   {p.name.split(" ").map((w, k) => (
//                     <span key={k}>
//                       <span className="sc-w" aria-hidden="true">
//                         <span>{w}</span>
//                       </span>{" "}
//                     </span>
//                   ))}
//                 </h3>

//                 <p className="sc-fade sc-desc">{p.line}</p>

//                 {(p.tags || []).length > 0 && (
//                   <div className="sc-fade mt-6 flex flex-wrap gap-2">
//                     {p.tags.map((t) => (
//                       <span key={t} className="sc-tag">
//                         {t}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {url && (
//                   <div className="sc-fade mt-8">
//                     <a
//                       href={url}
//                       target="\_blank"
//                       rel="noreferrer"
//                       draggable={false}
//                       className="sc-btn"
//                       aria-label={"View " + p.name}
//                     >
//                       View project <Arrow />
//                     </a>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         {/* browser frames */}

//         <div className="sc-media-col">
//           <div className="sc-ghosts" aria-hidden="true">
//             {projects.map((p, i) => (
//               <span
//                 key={p.name}
//                 ref={(el) => (ghosts.current[i] = el)}
//                 className="sc-ghost"
//                 style={{ "--sa": ACCENTS[i % ACCENTS.length], opacity: 0 }}
//               >
//                 {pad(i + 1)}
//               </span>
//             ))}
//           </div>

//           <div ref={tiltRef} className="sc-tilt">
//             <div className="sc-covers">
//               {projects.map((p, i) => {
//                 const Art = ARTS[i % ARTS.length];

//                 return (
//                   <div
//                     key={p.name}
//                     ref={(el) => (covers.current[i] = el)}
//                     className="sc-cover"
//                     style={{
//                       "--sa": ACCENTS[i % ACCENTS.length],
//                       visibility: i === 0 ? "visible" : "hidden",
//                       clipPath: FULL_CLIP,
//                     }}
//                   >
//                     <div className="sc-frame">
//                       <div className="sc-chrome">
//                         <span className="sc-dots" aria-hidden="true">
//                           <i />
//                           <i />
//                           <i />
//                         </span>

//                         <span className="sc-url">{slug(p.name)}.app</span>

//                         <span className="sc-chrome-n" aria-hidden="true">
//                           {pad(i + 1)}
//                         </span>
//                       </div>

//                       <div className="sc-body">
//                         <div className="sc-media">
//                           {p.image ? (
//                             <img
//                               src={p.image}
//                               alt={p.name + " preview"}
//                               loading="lazy"
//                               draggable={false}
//                             />
//                           ) : (
//                             <Art n={i} />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* controls */}

//       <div className="relative z-10 mt-4 flex items-center justify-between gap-4">
//         <div className="flex items-baseline gap-3 font-mono text-xs text-[var(--mut)]">
//           <span className="sc-count">{pad(active + 1)}</span>/ {pad(n)}
//         </div>

//         <div className="flex items-center gap-3">
//           <button
//             type="button"
//             className="sc-ctrl sm"
//             onClick={togglePlay}
//             aria-label={playing ? "Pause autoplay" : "Start autoplay"}
//           >
//             {playing ? (
//               <svg
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="currentColor"
//                 aria-hidden="true"
//               >
//                 <rect x="6" y="5" width="4" height="14" rx="1" />
//                 <rect x="14" y="5" width="4" height="14" rx="1" />
//               </svg>
//             ) : (
//               <svg
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="currentColor"
//                 aria-hidden="true"
//               >
//                 <path d="M8 5v14l11-7z" />
//               </svg>
//             )}
//           </button>

//           <button
//             type="button"
//             className="sc-ctrl"
//             onClick={prev}
//             aria-label="Previous project"
//           >
//             <Chevron dir="left" />
//           </button>

//           <button
//             type="button"
//             className="sc-ctrl"
//             onClick={next}
//             aria-label="Next project"
//           >
//             <Chevron dir="right" />
//           </button>
//         </div>
//       </div>

//       {/* thumbnails double as the progress indicator */}

//       <div
//         ref={railRef}
//         className="sc-rail"
//         style={{
//           gridTemplateColumns: `repeat(${Math.min(n, 4)}, minmax(0, 1fr))`,
//         }}
//       >
//         {projects.map((p, i) => (
//           <button
//             key={p.name}
//             ref={(el) => (thumbs.current[i] = el)}
//             type="button"
//             className="sc-thumb"
//             data-on={i === active}
//             aria-current={i === active}
//             aria-label={"Go to " + p.name}
//             style={{ "--sa": ACCENTS[i % ACCENTS.length] }}
//             onClick={() => go(i)}
//           >
//             <span className="sc-tn">{pad(i + 1)}</span>

//             <span className="sc-tt">{p.name}</span>

//             <span className="sc-tc">{getCategory(p)}</span>

//             <span className="sc-bar">
//               <span className="sc-fill" />
//             </span>
//           </button>
//         ))}
//       </div>

//       <p className="relative z-10 mt-3 hidden text-center text-xs text-[var(--mut)] sm:block">
//         Swipe, click a thumbnail or use ← → to browse
//       </p>
//     </div>
//   );
// }

// export default function Projects() {
//   const rootRef = useRef(null);

//   useEffect(() => {
//     if (prefersReduced()) return;

//     const ctx = gsap.context(() => {
//       gsap.from(".pj-head > *", {
//         y: 40,
//         opacity: 0,
//         duration: 0.9,
//         stagger: 0.12,
//         ease: "power3.out",

//         scrollTrigger: { trigger: ".pj-head", start: "top 88%", once: true },
//       });
//     }, rootRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <Section id="projects" title="Projects">

//       <div ref={rootRef}>
//         <div className="pj-head mb-12 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end">
//           <div>
//             <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">
//               <span className="h-px w-8 bg-[var(--ac)]" />
//               Selected works / 2025—2026
//             </p>

//             <h2 className="pj-h2 max-w-4xl text-5xl text-[var(--tx)] md:text-7xl lg:text-8xl">
//               Ideas into
//               <span className="pj-grad">digital experiences.</span>
//             </h2>
//           </div>

//           <div className="md:pb-2">
//             <p className="max-w-xs text-sm leading-7 text-[var(--mut)]">
//               A collection of things I’ve designed, developed and brought to
//               life through technology.
//             </p>

//             <p className="mt-4 font-mono text-xs text-[var(--mut)]">
//               <span className="text-[var(--tx)]">{pad(LIST.length)}</span>{" "}
//               projects
//             </p>
//           </div>
//         </div>

//         <Showcase projects={LIST} />

//         <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center">
//           <div>
//             <p className="text-lg italic font-semibold tracking-tight text-[var(--tx)]">
//               Always exploring. Always creating.
//             </p>

//             <p className="mt-2 text-xs tracking-[0.2em] text-[var(--mut)]">
//               Design <span className="text-[var(--ac)]">×</span> Code{" "}
//               <span className="text-[var(--ac)]">×</span> AI
//             </p>
//           </div>

//           <a href="#contact" className="btn btn-p self-start sm:self-auto">
//             Have a project in mind? Let’s talk
//           </a>
//         </div>
//       </div>
//     </Section>
//   );
// }



import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../../data";
import Section from "./Section";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------

*   8 DUMMY PROJECTS*

*   Your real projects from ../data come first. Dummy ones only fill the*

*   remaining slots up to 8, so as you add real projects they replace*

*   the dummy ones automatically. Same shape as your data:*

*   { name, line, tags, category, link | url, image }*

*------------------------------------------------------------------ */

const TARGET = 8;

const DUMMY = [
  {
    name: "HR Assistant Bot",

    category: "AI",

    line: "An LLM chatbot that answers employee HR questions, drafts policy replies and routes requests to the right team.",

    tags: ["React", "Node.js", "LLM"],

    link: "https://example.com",
  },

  {
    name: "Resume Analyzer",

    category: "AI",

    line: "Upload a resume and get a structured skills summary, a role-fit score and clear suggestions for improvement.",

    tags: ["React", "Express", "LLM"],

    link: "https://example.com",
  },

  {
    name: "Interview Generator",

    category: "AI",

    line: "Turns a job description into role-specific interview questions with a scoring rubric for each one.",

    tags: ["React", "REST API", "LLM"],

    link: "https://example.com",
  },

  {
    name: "Company Website",

    category: "Web",

    line: "A fast, responsive marketing site built on a reusable component library and a polished brand identity.",

    tags: ["React", "Tailwind", "Design System"],

    link: "https://example.com",
  },

  {
    name: "Monitoring Dashboard",

    category: "Dashboard",

    line: "Live service health, uptime and alert views designed so the important signal is never buried.",

    tags: ["React", "Charts", "WebSockets"],

    link: "https://example.com",
  },

  {
    name: "Analytics Console",

    category: "Dashboard",

    line: "A reporting workspace with filters, saved views and exportable charts for non-technical teams.",

    tags: ["React", "Node.js", "REST API"],

    link: "https://example.com",
  },

  {
    name: "Brand Identity Kit",

    category: "Design",

    line: "Logo, colour system, typography and social templates packaged into one clear brand guideline.",

    tags: ["Figma", "Branding", "Typography"],

    link: "https://example.com",
  },

  {
    name: "Campaign Banner System",

    category: "Design",

    line: "A flexible template system for hero, category and social banners across campaigns.",

    tags: ["Figma", "Campaigns", "Visual Design"],

    link: "https://example.com",
  },
];

const REAL = Array.isArray(PROJECTS) ? PROJECTS : [];

const LIST = [...REAL, ...DUMMY.slice(0, Math.max(0, TARGET - REAL.length))];

const ACCENTS = [
  "#3b8bff",
  "#a78bfa",
  "#f472b6",
  "#34d399",
  "#fbbf24",
  "#22d3ee",
  "#fb7185",
  "#a3e635",
];

const getCategory = (p) => p.category || "Featured";

const pad = (n) => String(n).padStart(2, "0");

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const startClip = (d) =>
  d > 0
    ? "inset(-20% -20% -20% 120% round 28px)"
    : "inset(-20% 120% -20% -20% round 28px)";

const FULL_CLIP = "inset(-20% -20% -20% -20% round 28px)";


/* ---------- generated screens (used when a project has no image) ---------- */

const GRAD = (n) => (
  <defs>
    <linearGradient id={"sc-g-" + n} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" style={{ stopColor: "var(--sa)" }} />

      <stop offset="1" stopColor="#ec4899" />
    </linearGradient>

    <linearGradient id={"sc-v-" + n} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style={{ stopColor: "var(--sa)", stopOpacity: 0.55 }} />

      <stop offset="1" style={{ stopColor: "var(--sa)", stopOpacity: 0 }} />
    </linearGradient>
  </defs>
);

function ArtDashboard({ n }) {
  const bars = [34, 58, 44, 78, 62, 92, 68, 104, 80];

  return (
    <svg
      className="sc-art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {GRAD(n)}

      <rect className="f1" x="0" y="0" width="84" height="300" />

      <circle className="ac" cx="42" cy="38" r="14" />

      {[92, 128, 164].map((y) => (
        <circle key={y} className="f2" cx="42" cy={y} r="8" />
      ))}

      <rect className="f2" x="104" y="22" width="150" height="14" rx="7" />

      <rect className="ac" x="400" y="19" width="58" height="20" rx="10" />

      {[104, 214, 324].map((x, i) => (
        <g key={x}>
          <rect className="f1" x={x} y="58" width="100" height="62" rx="13" />

          <rect className="f2" x={x + 14} y="74" width="38" height="6" rx="3" />

          <rect
            className={i === 1 ? "ac" : "f2"}
            x={x + 14}
            y="92"
            width={58 - i * 8}
            height="14"
            rx="7"
          />
        </g>
      ))}

      {bars.map((h, i) => (
        <rect
          key={i}
          x={112 + i * 38}
          y={286 - h}
          width="24"
          height={h}
          rx="5"
          fill={"url(#sc-v-" + n + ")"}
          stroke="var(--sa)"
          strokeOpacity=".5"
        />
      ))}
    </svg>
  );
}

function ArtChat() {
  return (
    <svg
      className="sc-art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect className="f1" x="0" y="0" width="480" height="50" />

      <circle className="ac" cx="34" cy="25" r="12" />

      <rect className="f2" x="56" y="19" width="90" height="10" rx="5" />

      <circle cx="450" cy="25" r="4" fill="#28c840" className="dot" />

      <rect className="f1" x="28" y="70" width="214" height="46" rx="18" />

      <rect className="f2" x="44" y="84" width="140" height="7" rx="3.5" />

      <rect className="f2" x="44" y="97" width="92" height="7" rx="3.5" />

      <rect className="ac" x="228" y="130" width="224" height="42" rx="18" />

      <rect
        x="246"
        y="146"
        width="150"
        height="7"
        rx="3.5"
        fill="#fff"
        opacity=".85"
      />

      <rect className="f1" x="28" y="186" width="112" height="34" rx="17" />

      {[56, 74, 92].map((x, i) => (
        <circle
          key={x}
          className="f2 dot"
          style={{ animationDelay: i * 0.2 + "s" }}
          cx={x}
          cy="203"
          r="4"
        />
      ))}

      <rect className="f1" x="28" y="256" width="424" height="30" rx="15" />

      <circle className="ac" cx="432" cy="271" r="10" />
    </svg>
  );
}

function ArtMonitor({ n }) {
  const pts = "28,230 80,206 128,218 184,160 240,182 296,126 352,148 452,92";

  return (
    <svg
      className="sc-art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {GRAD(n)}

      {[28, 168, 308].map((x) => (
        <g key={x}>
          <rect className="f1" x={x} y="18" width="136" height="40" rx="12" />

          <rect className="f2" x={x + 12} y="30" width="44" height="6" rx="3" />

          <rect className="ac" x={x + 12} y="42" width="62" height="8" rx="4" />
        </g>
      ))}

      {[100, 140, 180, 220, 260].map((y) => (
        <line key={y} className="gl" x1="28" x2="452" y1={y} y2={y} />
      ))}

      <polygon points={pts + " 452,290 28,290"} fill={"url(#sc-v-" + n + ")"} />

      <polyline
        points={pts}
        fill="none"
        style={{ stroke: "var(--sa)" }}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line
        x1="28"
        x2="452"
        y1="130"
        y2="130"
        stroke="#ec4899"
        strokeOpacity=".7"
        strokeDasharray="4 6"
      />

      <circle cx="296" cy="126" r="5" fill="#ec4899" />

      <circle className="ac dot" cx="452" cy="92" r="6" />
    </svg>
  );
}

function ArtLanding({ n }) {
  return (
    <svg
      className="sc-art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {GRAD(n)}

      <circle className="ac" cx="36" cy="28" r="10" />

      {[90, 150, 210].map((x) => (
        <rect
          key={x}
          className="f2"
          x={x}
          y="24"
          width="44"
          height="8"
          rx="4"
        />
      ))}

      <rect className="ac" x="392" y="16" width="64" height="24" rx="12" />

      <rect className="f2" x="36" y="84" width="230" height="24" rx="9" />

      <rect className="f2" x="36" y="116" width="176" height="24" rx="9" />

      <rect className="f1" x="36" y="154" width="206" height="8" rx="4" />

      <rect className="f1" x="36" y="170" width="168" height="8" rx="4" />

      <rect className="ac" x="36" y="200" width="104" height="34" rx="17" />

      <rect className="f1" x="150" y="200" width="104" height="34" rx="17" />

      <circle
        cx="372"
        cy="156"
        r="82"
        fill={"url(#sc-g-" + n + ")"}
        opacity=".85"
      />

      <circle className="f1" cx="326" cy="204" r="42" />

      <rect className="f0" x="376" y="84" width="84" height="52" rx="13" />

      <rect className="ac" x="388" y="98" width="40" height="8" rx="4" />

      <rect className="f2" x="388" y="114" width="56" height="6" rx="3" />
    </svg>
  );
}

function ArtBrand({ n }) {
  return (
    <svg
      className="sc-art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {GRAD(n)}

      <rect
        x="40"
        y="56"
        width="124"
        height="124"
        rx="32"
        fill={"url(#sc-g-" + n + ")"}
      />

      <circle
        cx="102"
        cy="118"
        r="32"
        fill="var(--bg, #0b0d12)"
        opacity=".85"
      />

      <circle className="ac" cx="102" cy="118" r="12" />

      <text
        x="198"
        y="128"
        fontSize="76"
        fontWeight="800"
        fontStyle="italic"
        style={{ fill: "var(--tx, #fff)" }}
      >
        Aa
      </text>

      <rect className="f2" x="198" y="148" width="170" height="8" rx="4" />

      <rect className="f1" x="198" y="164" width="130" height="8" rx="4" />

      {[60, 110, 160, 210].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy="238"
          r="22"
          className={i === 0 ? "ac" : i === 3 ? "f2" : undefined}
          fill={i === 1 ? "#a78bfa" : i === 2 ? "#f472b6" : undefined}
        />
      ))}

      <rect className="f1" x="352" y="56" width="92" height="190" rx="16" />

      {[78, 100, 122].map((y, i) => (
        <rect
          key={y}
          className={i === 0 ? "ac" : "f2"}
          x="366"
          y={y}
          width={i === 0 ? 40 : 64}
          height="8"
          rx="4"
        />
      ))}

      <rect className="f2" x="366" y="156" width="64" height="64" rx="12" />
    </svg>
  );
}

const ARTS = [ArtDashboard, ArtChat, ArtMonitor, ArtLanding, ArtBrand];

const Arrow = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const Chevron = ({ dir }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

/* ---------- carousel ----------

*   All slides stay in the DOM, stacked. GSAP timelines wipe the next browser*

*   frame in with a clip-path, slide the title in word by word, cross-fade the*

*   colour wash and ghost number, and drive the autoplay bar on the thumbnails. */

function Showcase({ projects }) {
  const n = projects.length;

  const reduced = prefersReduced();

  const rootRef = useRef(null);

  const stageRef = useRef(null);

  const tiltRef = useRef(null);

  const railRef = useRef(null);

  const infos = useRef([]);

  const covers = useRef([]);

  const ghosts = useRef([]);

  const glows = useRef([]);

  const thumbs = useRef([]);

  const cur = useRef(0);

  const busy = useRef(false);

  const introPlayed = useRef(false);

  const hasInteracted = useRef(false);

  const pending = useRef(null);

  const auto = useRef(null);

  const hover = useRef(false);

  const visible = useRef(false);

  const playingRef = useRef(!reduced);

  const drag = useRef({ x: 0, y: 0, down: false, block: false }).current;

  const tiltTo = useRef({});

  const [active, setActive] = useState(0);

  const [playing, setPlaying] = useState(!reduced);

  const words = (el) => el.querySelectorAll(".sc-w > span");

  const fades = (el) => el.querySelectorAll(".sc-fade");

  const fills = () =>
    thumbs.current.map((t) => t?.querySelector(".sc-fill")).filter(Boolean);

  /* ----- autoplay (progress bar lives on the active thumbnail) ----- */

  const resetFills = () => {
    gsap.set(fills(), { scaleX: 0 });

    if (!playingRef.current) {
      const f = thumbs.current[cur.current]?.querySelector(".sc-fill");

      if (f) gsap.set(f, { scaleX: 1 });
    }
  };

  const startAuto = () => {
    auto.current?.kill();

    resetFills();

    if (!playingRef.current || reduced || n < 2) return;

    const f = thumbs.current[cur.current]?.querySelector(".sc-fill");

    if (!f) return;

    auto.current = gsap.to(f, {
      scaleX: 1,
      duration: 6,
      ease: "none",
      onComplete: () => next(),
    });

    if (hover.current || !visible.current) auto.current.pause();
  };

  const pauseAuto = () => auto.current?.pause();

  const resumeAuto = () => {
    if (!hover.current && visible.current && !drag.down) auto.current?.play();
  };

  /* ----- go to a slide ----- */

  const go = (to, forcedDir) => {
    if (n < 2) return;

    const target = ((to % n) + n) % n;

    if (target === cur.current) return;

    if (busy.current) {
      pending.current = target;
      return;
    }

    hasInteracted.current = true;
    busy.current = true;

    auto.current?.kill();

    const from = cur.current;

    cur.current = target;

    setActive(target);

    const d =
      forcedDir ?? (gsap.utils.wrap(-n / 2, n / 2, to - from) >= 0 ? 1 : -1);

    const dur = reduced ? 0 : 1;

    const oc = covers.current[from],
      ic = covers.current[target];

    const oi = infos.current[from],
      ii = infos.current[target];

    if (!oc || !ic || !oi || !ii) {
      busy.current = false;
      return;
    }

    const imedia = ic.querySelector(".sc-media");

    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;

        const p = pending.current;

        pending.current = null;

        if (p != null && p !== cur.current) go(p);
        else startAuto();
      },
    });

    // frames*

    tl.set(ic, { visibility: "visible", zIndex: 2, clipPath: startClip(d) }, 0)

      .set(oc, { zIndex: 1 }, 0)

      .set(imedia, { scale: 1.3, xPercent: d * 14 }, 0)

      .to(
        oc,
        { xPercent: -d * 10, scale: 0.94, duration: dur, ease: "power3.inOut" },
        0,
      )

      .to(ic, { clipPath: FULL_CLIP, duration: dur, ease: "power3.inOut" }, 0)

      .to(
        imedia,
        { scale: 1, xPercent: 0, duration: dur * 1.2, ease: "power3.out" },
        0,
      )

      .set(oc, { visibility: "hidden", xPercent: 0, scale: 1 }, dur);

    // colour wash + ghost number*

    tl.to(glows.current[from], { opacity: 0, duration: dur }, 0)

      .to(glows.current[to], { opacity: 1, duration: dur }, 0)

      .to(
        ghosts.current[from],
        { opacity: 0, yPercent: -15, duration: dur * 0.5, ease: "power2.in" },
        0,
      )

      .fromTo(
        ghosts.current[to],
        { opacity: 0, yPercent: 15 },
        { opacity: 1, yPercent: 0, duration: dur * 0.8, ease: "power3.out" },
        dur * 0.3,
      );

    // text out, then in*

    tl.to(
      words(oi),
      {
        yPercent: -115,
        duration: dur * 0.45,
        stagger: 0.025,
        ease: "power3.in",
      },
      0,
    )

      .to(
        fades(oi),
        { opacity: 0, y: -14, duration: dur * 0.35, stagger: 0.03 },
        0,
      )

      .set(oi, { visibility: "hidden" }, dur * 0.5)

      .set(ii, { visibility: "visible" }, dur * 0.4)

      .fromTo(
        words(ii),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: dur * 0.85,
          stagger: 0.04,
          ease: "power3.out",
        },
        dur * 0.4,
      )

      .fromTo(
        fades(ii),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: dur * 0.7,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        },
        dur * 0.55,
      );
  };

  const next = () => {
    if (n > 1) go((cur.current + 1) % n, 1);
  };

  const prev = () => {
    if (n > 1) go((cur.current - 1 + n) % n, -1);
  };

  const togglePlay = () => {
    const v = !playingRef.current;

    playingRef.current = v;

    setPlaying(v);

    if (v) startAuto();
    else {
      auto.current?.kill();
      resetFills();
    }
  };

  /* ----- first paint: hide everything, play the intro on scroll ----- */

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const i0 = infos.current[0],
        c0 = covers.current[0];

      gsap.set(glows.current, { opacity: 0 });

      gsap.set(glows.current[0], { opacity: 1 });

      gsap.set(ghosts.current, { opacity: 0 });

      if (reduced) {
        gsap.set(ghosts.current[0], { opacity: 1 });
        busy.current = false;
        introPlayed.current = true;
        return;
      }

      gsap.set(c0, { clipPath: startClip(1) });

      gsap.set(c0.querySelector(".sc-media"), { scale: 1.3, xPercent: 14 });

      gsap.set(words(i0), { yPercent: 115 });

      gsap.set(fades(i0), { opacity: 0, y: 24 });

      gsap.set(thumbs.current, { opacity: 0, y: 24 });

      ScrollTrigger.create({
        trigger: stageRef.current,

        start: "top 78%",

        once: true,

        onEnter: () => {
          if (introPlayed.current || hasInteracted.current) return;
          introPlayed.current = true;
          busy.current = true;

          gsap
            .timeline({
              onComplete: () => {
                busy.current = false;
                startAuto();
                if (pending.current != null) {
                  const queued = pending.current;
                  pending.current = null;
                  go(queued);
                }
              },
            })

            .to(
              c0,
              { clipPath: FULL_CLIP, duration: 1.3, ease: "power3.inOut" },
              0,
            )

            .to(
              c0.querySelector(".sc-media"),
              { scale: 1, xPercent: 0, duration: 1.5, ease: "power3.out" },
              0,
            )

            .to(
              words(i0),
              { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power3.out" },
              0.35,
            )

            .to(
              fades(i0),
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform",
              },
              0.6,
            )

            .to(ghosts.current[0], { opacity: 1, duration: 1 }, 0.3)

            .to(
              thumbs.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.05,
                ease: "power3.out",
                clearProps: "transform",
              },
              0.7,
            );
        },
      });

      // autoplay only while the carousel is on screen*

      ScrollTrigger.create({
        trigger: rootRef.current,

        start: "top bottom",

        end: "bottom top",

        onToggle: (self) => {
          visible.current = self.isActive;

          if (self.isActive) resumeAuto();
          else pauseAuto();
        },
      });

      ScrollTrigger.refresh();

      // cursor tilt on the browser frame*

      gsap.set(tiltRef.current, { transformPerspective: 1200 });

      tiltTo.current = {
        rx: gsap.quickTo(tiltRef.current, "rotationX", {
          duration: 0.7,
          ease: "power3.out",
        }),

        ry: gsap.quickTo(tiltRef.current, "rotationY", {
          duration: 0.7,
          ease: "power3.out",
        }),
      };
    }, rootRef);

    return () => {
      auto.current?.kill();

      ctx.revert();
    };
  }, []);

  // only the visible slide is reachable by keyboard / screen readers*

  useEffect(() => {
    infos.current.forEach((el, i) => {
      if (el) {
        el.inert = i !== active;
        el.setAttribute("aria-hidden", String(i !== active));
      }
    });

    covers.current.forEach((el, i) => {
      if (el) {
        el.inert = i !== active;
        el.setAttribute("aria-hidden", String(i !== active));
      }
    });

    // keep the active thumbnail in view on small screens*

    const rail = railRef.current,
      t = thumbs.current[active];

    if (rail && t && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({
        left: t.offsetLeft - (rail.clientWidth - t.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  /* ----- input: swipe, keys, tilt ----- */

  const onPointerDown = (e) => {
    drag.down = true;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.block = false;

    pauseAuto();
  };

  const onPointerUp = (e) => {
    if (!drag.down) return;

    drag.down = false;

    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      drag.block = true;

      if (dx < 0) next();
      else prev();
    }

    resumeAuto();
  };

  const onClickCapture = (e) => {
    if (drag.block) {
      e.preventDefault();
      e.stopPropagation();
      drag.block = false;
    }
  };

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || reduced || !tiltTo.current.rx) return;

    const r = tiltRef.current.getBoundingClientRect();

    const nx = Math.max(
      -1,
      Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width),
    );

    const ny = Math.max(
      -1,
      Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height),
    );

    tiltTo.current.ry(nx * 7);

    tiltTo.current.rx(-ny * 6);
  };

  const onPointerLeave = () => {
    tiltTo.current.rx?.(0);
    tiltTo.current.ry?.(0);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const enter = () => {
    hover.current = true;
    pauseAuto();
  };

  const leave = () => {
    hover.current = false;
    resumeAuto();
  };

  return (
    <div
      ref={rootRef}
      className="sc"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
    >
      <p className="sr-only" aria-live="polite">
        Project {active + 1} of {n}: {projects[active]?.name}
      </p>

      {/* colour wash */}

      <div className="sc-glows" aria-hidden="true">
        {projects.map((p, i) => (
          <div
            key={p.name}
            ref={(el) => (glows.current[i] = el)}
            className="sc-glow"
            style={{
              "--sa": ACCENTS[i % ACCENTS.length],
              opacity: i === 0 ? 1 : 0,
            }}
          />
        ))}
      </div>

      <div
        ref={stageRef}
        className="sc-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onClickCapture={onClickCapture}
      >
        {/* text */}

        <div className="sc-infos">
          {projects.map((p, i) => {
            const accent = ACCENTS[i % ACCENTS.length];

            const url = p.link || p.url;

            return (
              <div
                key={p.name}
                ref={(el) => (infos.current[i] = el)}
                className="sc-info"
                style={{
                  "--sa": accent,
                  visibility: i === 0 ? "visible" : "hidden",
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
              >
                <div className="sc-fade flex flex-wrap items-center gap-3">
                  <span className="sc-cat">{getCategory(p)}</span>

                  <span className="font-mono text-xs text-[var(--mut)]">
                    Project {pad(i + 1)}
                  </span>
                </div>

                <h3 className="sc-title" aria-label={p.name}>
                  {p.name.split(" ").map((w, k) => (
                    <span key={k}>
                      <span className="sc-w" aria-hidden="true">
                        <span>{w}</span>
                      </span>{" "}
                    </span>
                  ))}
                </h3>

                <p className="sc-fade sc-desc">{p.line}</p>

                {(p.tags || []).length > 0 && (
                  <div className="sc-fade mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="sc-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {url && (
                  <div className="sc-fade mt-8">
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      draggable={false}
                      className="sc-btn"
                      aria-label={"View " + p.name}
                    >
                      View project <Arrow />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* browser frames */}

        <div className="sc-media-col">
          <div className="sc-ghosts" aria-hidden="true">
            {projects.map((p, i) => (
              <span
                key={p.name}
                ref={(el) => (ghosts.current[i] = el)}
                className="sc-ghost"
                style={{ "--sa": ACCENTS[i % ACCENTS.length], opacity: 0 }}
              >
                {pad(i + 1)}
              </span>
            ))}
          </div>

          <div ref={tiltRef} className="sc-tilt">
            <div className="sc-covers">
              {projects.map((p, i) => {
                const Art = ARTS[i % ARTS.length];

                return (
                  <div
                    key={p.name}
                    ref={(el) => (covers.current[i] = el)}
                    className="sc-cover"
                    style={{
                      "--sa": ACCENTS[i % ACCENTS.length],
                      visibility: i === 0 ? "visible" : "hidden",
                      clipPath: FULL_CLIP,
                    }}
                  >
                    <div className="sc-frame">
                      <div className="sc-chrome">
                        <span className="sc-dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>

                        <span className="sc-url">{slug(p.name)}.app</span>

                        <span className="sc-chrome-n" aria-hidden="true">
                          {pad(i + 1)}
                        </span>
                      </div>

                      <div className="sc-body">
                        <div className="sc-media">
                          {p.image ? (
                            <img
                              src={p.image}
                              alt={p.name + " preview"}
                              loading="lazy"
                              draggable={false}
                            />
                          ) : (
                            <Art n={i} />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* controls */}

      <div className="relative z-10 mt-4 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3 font-mono text-xs text-[var(--mut)]">
          <span className="sc-count">{pad(active + 1)}</span>/ {pad(n)}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="sc-ctrl sm"
            onClick={togglePlay}
            aria-label={playing ? "Pause autoplay" : "Start autoplay"}
          >
            {playing ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="sc-ctrl"
            onClick={prev}
            aria-label="Previous project"
          >
            <Chevron dir="left" />
          </button>

          <button
            type="button"
            className="sc-ctrl"
            onClick={next}
            aria-label="Next project"
          >
            <Chevron dir="right" />
          </button>
        </div>
      </div>

      {/* thumbnails double as the progress indicator */}

      <div
        ref={railRef}
        className="sc-rail"
        style={{
          gridTemplateColumns: `repeat(${Math.min(n, 4)}, minmax(0, 1fr))`,
        }}
      >
        {projects.map((p, i) => (
          <button
            key={p.name}
            ref={(el) => (thumbs.current[i] = el)}
            type="button"
            className="sc-thumb"
            data-on={i === active}
            aria-current={i === active}
            aria-label={"Go to " + p.name}
            style={{ "--sa": ACCENTS[i % ACCENTS.length] }}
            onClick={() => go(i)}
          >
            <span className="sc-tn">{pad(i + 1)}</span>

            <span className="sc-tt">{p.name}</span>

            <span className="sc-tc">{getCategory(p)}</span>

            <span className="sc-bar">
              <span className="sc-fill" />
            </span>
          </button>
        ))}
      </div>

      <p className="relative z-10 mt-3 hidden text-center text-xs text-[var(--mut)] sm:block">
        Swipe, click a thumbnail or use ← → to browse
      </p>
    </div>
  );
}

export default function Projects() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReduced()) return;

    const ctx = gsap.context(() => {
      gsap.from(".pj-head > *", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",

        scrollTrigger: { trigger: ".pj-head", start: "top 88%", once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="projects" title="Projects">

      <div ref={rootRef}>
        <div className="pj-head mb-12 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">
              <span className="h-px w-8 bg-[var(--ac)]" />
              Selected works / 2025—2026
            </p>

            <h2 className="pj-h2 max-w-4xl text-5xl text-[var(--tx)] md:text-7xl lg:text-8xl">
              Ideas into
              <span className="pj-grad">digital experiences.</span>
            </h2>
          </div>

          <div className="md:pb-2">
            <p className="max-w-xs text-sm leading-7 text-[var(--mut)]">
              A collection of things I’ve designed, developed and brought to
              life through technology.
            </p>

            <p className="mt-4 font-mono text-xs text-[var(--mut)]">
              <span className="text-[var(--tx)]">{pad(LIST.length)}</span>{" "}
              projects
            </p>
          </div>
        </div>

        <Showcase projects={LIST} />

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg italic font-semibold tracking-tight text-[var(--tx)]">
              Always exploring. Always creating.
            </p>

            <p className="mt-2 text-xs tracking-[0.2em] text-[var(--mut)]">
              Design <span className="text-[var(--ac)]">×</span> Code{" "}
              <span className="text-[var(--ac)]">×</span> AI
            </p>
          </div>

          <a href="#contact" className="btn btn-p self-start sm:self-auto">
            Have a project in mind? Let’s talk
          </a>
        </div>
      </div>
    </Section>
  );
}

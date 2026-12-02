import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "./Section";

gsap.registerPlugin(ScrollTrigger);

const DESIGN_HISTORY = [
  {
    year: "2019 — 2023",
    title: "Communication Design",
    desc: "Studied visual communication, typography, branding and design fundamentals at GD Goenka University.",
  },
  {
    year: "Creative Experience",
    title: "Digital Campaigns",
    desc: "Worked on creative campaigns for LG India, Delhi Airport and Amity Global School.",
  },
  {
    year: "Core Strength",
    title: "Visual Thinking",
    desc: "Learned to turn complex ideas into clear visual stories through design and creative direction.",
  },
];

const DEV_HISTORY = [
  {
    year: "February 2025 — Present",
    title: "AI Tech Labs",
    desc: "Building frontend experiences, APIs, monitoring dashboards and AI-powered applications.",
  },
  {
    year: "Frontend",
    title: "Building Interfaces",
    desc: "Creating responsive interfaces using React, JavaScript and modern frontend tools.",
  },
  {
    year: "Backend & AI",
    title: "Connecting Systems",
    desc: "Working with Node.js, Express, REST APIs, databases and LLM-powered features.",
  },
];

/* ---------- artwork (used faint on the front, full on the back) ---------- */
function DesignArtwork({ className, uid }) {
  const g = "designGradient-" + uid;
  return (
    <svg className={className} viewBox="0 0 300 210" fill="none" aria-hidden="true">
      <rect x="48" y="24" width="204" height="154" rx="12" stroke="currentColor" strokeOpacity=".35" />
      <rect x="64" y="40" width="172" height="92" rx="5" fill={`url(#${g})`} fillOpacity=".15" />
      <circle cx="112" cy="83" r="24" fill="#5B8CFF" fillOpacity=".8" />
      <path d="M64 120L112 80L145 110L177 72L236 132H64Z" fill="#A78BFA" fillOpacity=".55" />
      <path d="M65 146H160M65 157H132" stroke="currentColor" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
      <rect x="185" y="144" width="51" height="19" rx="9" fill="#EC4899" fillOpacity=".8" />
      <path d="M28 48L34 34L40 48L54 54L40 60L34 74L28 60L14 54L28 48Z" fill="#5B8CFF" />
      <path d="M250 20L254 10L258 20L268 24L258 28L254 38L250 28L240 24L250 20Z" fill="#EC4899" />
      <defs>
        <linearGradient id={g} x1="64" y1="40" x2="236" y2="132" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5B8CFF" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DeveloperArtwork({ className }) {
  return (
    <svg className={className} viewBox="0 0 300 210" fill="none" aria-hidden="true">
      <rect x="35" y="25" width="230" height="155" rx="12" stroke="currentColor" strokeOpacity=".35" />
      <path d="M35 57H265" stroke="currentColor" strokeOpacity=".3" />
      <circle cx="52" cy="42" r="4" fill="#EC4899" />
      <circle cx="66" cy="42" r="4" fill="#A78BFA" />
      <circle cx="80" cy="42" r="4" fill="#5B8CFF" />
      <path d="M91 91L70 111L91 131" stroke="#5B8CFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M209 91L230 111L209 131" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M163 82L137 140" stroke="#A78BFA" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 153H190" stroke="currentColor" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      <circle cx="150" cy="111" r="65" stroke="#5B8CFF" strokeOpacity=".18" strokeDasharray="4 8" />
      <circle cx="150" cy="46" r="5" fill="#5B8CFF" />
      <circle cx="215" cy="111" r="5" fill="#EC4899" />
      <circle cx="150" cy="176" r="5" fill="#A78BFA" />
    </svg>
  );
}

/* Creative + engineering visual for the intro */
function Venn() {
  return (
    <div className="about-venn-wrap" aria-hidden="true">
      <svg
        className="about-venn"
        viewBox="0 0 300 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="creativeBridge" x1="120" y1="75" x2="180" y2="75">
            <stop stopColor="#5B8CFF" />
            <stop offset=".5" stopColor="#A78BFA" />
            <stop offset="1" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="designPanel" x1="15" y1="25" x2="127" y2="125">
            <stop stopColor="#5B8CFF" stopOpacity=".2" />
            <stop offset="1" stopColor="#5B8CFF" stopOpacity=".03" />
          </linearGradient>
          <linearGradient id="codePanel" x1="173" y1="25" x2="285" y2="125">
            <stop stopColor="#A78BFA" stopOpacity=".2" />
            <stop offset="1" stopColor="#EC4899" stopOpacity=".04" />
          </linearGradient>
          <filter id="bridgeGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Design panel */}
        <g className="venn-design">
          <rect
            x="15" y="25" width="112" height="100" rx="17"
            fill="url(#designPanel)"
            stroke="#5B8CFF"
            strokeOpacity=".5"
          />
          <rect x="34" y="43" width="30" height="30" rx="7" fill="#5B8CFF" fillOpacity=".2" />
          <circle cx="49" cy="58" r="8" fill="#5B8CFF" />
          <path
            d="M76 47H105M76 57H97M76 67H102"
            stroke="currentColor" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round"
          />
          <path
            d="M35 88L48 78L60 90L76 78L107 103H35Z"
            fill="#5B8CFF" fillOpacity=".55"
          />
          <text x="71" y="116" className="venn-label" textAnchor="middle">DESIGN</text>
        </g>

        {/* Engineering panel */}
        <g className="venn-code">
          <rect
            x="173" y="25" width="112" height="100" rx="17"
            fill="url(#codePanel)"
            stroke="#A78BFA"
            strokeOpacity=".5"
          />
          <path
            d="M207 49L194 63L207 77"
            stroke="#5B8CFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          />
          <path
            d="M251 49L264 63L251 77"
            stroke="#EC4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          />
          <path d="M237 45L222 81" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M197 91H261"
            stroke="currentColor" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round"
          />
          <text x="229" y="116" className="venn-label" textAnchor="middle">ENGINEERING</text>
        </g>

        {/* Gradient connection */}
        <path
          d="M122 75H178"
          stroke="url(#creativeBridge)"
          strokeWidth="8"
          strokeLinecap="round"
          filter="url(#bridgeGlow)"
          opacity=".7"
        />
        <path
          d="M122 75H178"
          stroke="url(#creativeBridge)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="150" cy="75" r="9" fill="#A78BFA" fillOpacity=".2" />
        <circle cx="150" cy="75" r="4" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

function HistoryTimeline({ items }) {
  return (
    <div className="history-list">
      {items.map((item, index) => (
        <div className="history-item" key={item.title}>
          <div className="history-marker">{String(index + 1).padStart(2, "0")}</div>
          <div>
            <span className="history-year">{item.year}</span>
            <h4 className="mt-1 font-semibold italic tracking-tight text-[var(--tx)]">{item.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-[var(--mut)]">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function FlipCard({ type, number, chapter, label, title, description, tags, Artwork, history }) {
  return (
    <article
      className={`about-card about-card-${type}`}
      data-flip-card
      tabIndex={0}
      role="button"
      aria-label={`${title}. Hover or tap to explore the history.`}
      aria-pressed="false"
    >
      <div className="about-card-inner">
        {/* FRONT */}
        <div className="about-card-face about-card-front">
          <div className="about-spot" aria-hidden="true" />
          <Artwork className="about-wm" uid={type} />

          <div className="about-card-content about-front-content">
            <div className="mb-7 flex items-start justify-between">
              <span className="about-num" aria-hidden="true">{number}</span>
              <span className="about-label">{label}</span>
            </div>

            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">{chapter}</p>

            <h3 className="about-title mb-4 text-3xl md:text-4xl">
              {title}
              <span className="about-dot">.</span>
            </h3>

            <p className="leading-relaxed text-[var(--mut)]">{description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map(tag => (
                <span className="about-tag" key={tag}>{tag}</span>
              ))}
            </div>

            <div className="about-hint">
              <span className="about-flip-icon">↻</span>
              Explore my journey
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="about-card-face about-card-back">
          <div className="about-card-content history-scroll">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">The journey</span>
              <span className="about-label">{label}</span>
            </div>

            <Artwork className="history-art" uid={type + "-back"} />
            {history}

            <p className="history-end">The journey continues…</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...section.querySelectorAll("[data-flip-card]")];

    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        const intro = section.querySelector(".about-intro");
        gsap.fromTo(
          intro.children,
          { y: 40, opacity: 0, filter: "blur(10px)" },
          {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1, stagger: 0.15, ease: "power3.out",
            scrollTrigger: { trigger: intro, start: "top 88%", toggleActions: "play none none reverse" },
          }
        );

        gsap.fromTo(
          cards,
          { y: 55, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.18, ease: "power3.out",
            scrollTrigger: { trigger: cards[0], start: "top 85%", toggleActions: "play none none reverse" },
          }
        );

        const closing = section.querySelector(".about-closing");
        const line = section.querySelector(".about-closing-line");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: closing, start: "top 88%", toggleActions: "play none none reverse" },
        });
        tl.fromTo(line, { scaleY: 0, transformOrigin: "top" }, { scaleY: 1, duration: 0.7, ease: "power3.out" })
          .fromTo(closing.querySelector("p"), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.3");
      }

      cards.forEach(card => {
        const inner = card.querySelector(".about-card-inner");
        const back = card.querySelector(".history-scroll");
        const historyItems = card.querySelectorAll(".history-item");
        const artwork = card.querySelector(".history-art");

        let isOpen = false;

        const flipTween = gsap.to(inner, {
          rotateY: 180,
          duration: reduceMotion ? 0 : 0.8,
          ease: "power3.inOut",
          paused: true,
        });

        const openCard = () => {
          if (isOpen) return;
          isOpen = true;
          card.dataset.flipped = "true";
          card.setAttribute("aria-pressed", "true");
          back.scrollTop = 0;
          flipTween.play();

          if (!reduceMotion) {
            gsap.fromTo(historyItems, { y: 15, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.45, delay: 0.35, ease: "power3.out" });
            gsap.fromTo(artwork, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, delay: 0.3, ease: "back.out(1.5)" });
          }
        };

        const closeCard = () => {
          if (!isOpen) return;
          isOpen = false;
          card.dataset.flipped = "false";
          card.setAttribute("aria-pressed", "false");
          gsap.to(back, { scrollTop: 0, duration: 0.2, ease: "power2.out" });
          flipTween.reverse();
        };

        const handlePointerEnter = e => { if (e.pointerType === "mouse") openCard(); };
        const handlePointerLeave = e => { if (e.pointerType === "mouse") closeCard(); };
        const handlePointerMove = e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", e.clientX - r.left + "px");
          card.style.setProperty("--my", e.clientY - r.top + "px");
        };

        const handleClick = e => {
          if (e.detail !== 0 && window.matchMedia("(hover: hover)").matches) return;
          if (isOpen) closeCard();
          else openCard();
        };

        const handleKeyDown = e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (isOpen) closeCard();
            else openCard();
          }
          if (e.key === "Escape") closeCard();
        };

        card.addEventListener("pointerenter", handlePointerEnter);
        card.addEventListener("pointerleave", handlePointerLeave);
        card.addEventListener("pointermove", handlePointerMove);
        card.addEventListener("click", handleClick);
        card.addEventListener("keydown", handleKeyDown);

        card._flipCleanup = () => {
          gsap.killTweensOf([back, inner, historyItems, artwork]);
          card.removeEventListener("pointerenter", handlePointerEnter);
          card.removeEventListener("pointerleave", handlePointerLeave);
          card.removeEventListener("pointermove", handlePointerMove);
          card.removeEventListener("click", handleClick);
          card.removeEventListener("keydown", handleKeyDown);
          flipTween.kill();
        };
      });
    }, section);

    return () => {
      cards.forEach(card => card._flipCleanup?.());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={aboutRef} className="about-section">
      <style>{`
        .about-card-design{ --ca:#5b8cff; }
        .about-card-dev{ --ca:#a78bfa; }

        .about-card{ position:relative; height:500px; perspective:1400px; outline:none; cursor:pointer; --mx:50%; --my:50%; }
        .about-card:focus-visible{ border-radius:28px; outline:2px solid var(--ca); outline-offset:5px; }
        .about-card-inner{ position:relative; width:100%; height:100%; transform-style:preserve-3d; }

        .about-card-face{
          position:absolute; inset:0; overflow:hidden; border-radius:28px;
          background:linear-gradient(180deg, color-mix(in srgb, var(--ca) 13%, var(--card, #12141b)), color-mix(in srgb, var(--ca) 3%, var(--card, #12141b)));
          border:1px solid color-mix(in srgb, var(--ca) 28%, var(--line, rgba(255,255,255,.1)));
          -webkit-backface-visibility:hidden; backface-visibility:hidden;
          transition:border-color .3s ease, box-shadow .5s ease;
        }
        .about-card:hover .about-card-face{ border-color:color-mix(in srgb, var(--ca) 60%, transparent); box-shadow:0 40px 80px -44px var(--ca); }
        .about-card-front{ transform:rotateY(0deg); }
        .about-card-back{ transform:rotateY(180deg); }
        .about-card-back::before{ content:""; position:absolute; inset:0; pointer-events:none;
          background:radial-gradient(circle at 85% 12%, color-mix(in srgb, var(--ca) 20%, transparent), transparent 42%); }

        .about-spot{ position:absolute; inset:0; z-index:1; pointer-events:none; opacity:0; transition:opacity .35s ease;
          background:radial-gradient(300px circle at var(--mx) var(--my), color-mix(in srgb, var(--ca) 22%, transparent), transparent 70%); }
        .about-card:hover .about-spot{ opacity:1; }

        .about-wm{ position:absolute; right:-40px; top:46px; width:290px; height:auto; opacity:.12; color:var(--tx, #fff); pointer-events:none;
          transition:opacity .5s ease, transform .6s cubic-bezier(.2,.8,.2,1); }
        .about-card:hover .about-wm{ opacity:.22; transform:translate(-8px,-6px) rotate(-2deg); }

        .about-card-content{ position:relative; z-index:2; padding:28px; }
        .about-front-content{ display:flex; flex-direction:column; height:100%; }

        .about-num{ font-size:3.4rem; font-weight:800; font-style:italic; letter-spacing:-.05em; line-height:1;
          color:transparent; -webkit-text-stroke:1.5px color-mix(in srgb, var(--tx, #fff) 38%, transparent); transition:color .4s ease, -webkit-text-stroke-color .4s ease; }
        .about-card:hover .about-num{ -webkit-text-stroke-color:var(--ca); color:color-mix(in srgb, var(--ca) 22%, transparent); }

        .about-title{ font-weight:700; font-style:italic; letter-spacing:-.04em; line-height:1.05; color:var(--tx, #fff); }
        .about-dot{ color:var(--ca); }

        .about-label{ display:inline-flex; align-items:center; padding:6px 13px; border-radius:999px; font-size:11px; font-weight:600;
          color:color-mix(in srgb, var(--ca) 78%, var(--tx, #fff)); background:color-mix(in srgb, var(--ca) 11%, transparent); border:1px solid color-mix(in srgb, var(--ca) 32%, transparent); }

        .about-tag{ display:inline-flex; align-items:center; gap:7px; padding:7px 12px; border-radius:999px; font-size:11px; color:var(--mut, #999);
          border:1px solid var(--line, rgba(255,255,255,.12)); background:color-mix(in srgb, var(--tx, #fff) 3%, transparent); transition:.3s ease; }
        .about-tag::before{ content:""; width:5px; height:5px; border-radius:50%; background:var(--ca); }
        .about-tag:hover{ border-color:color-mix(in srgb, var(--ca) 55%, transparent); color:var(--tx, #fff); transform:translateY(-2px); }

        .about-hint{ margin-top:auto; padding-top:22px; display:flex; align-items:center; gap:10px; font-size:12px; font-weight:600; letter-spacing:.04em; color:var(--mut, #999); }
        .about-flip-icon{ display:inline-grid; place-items:center; width:28px; height:28px; border-radius:50%; font-size:16px; color:var(--ca);
          border:1px solid color-mix(in srgb, var(--ca) 45%, transparent); transition:transform .5s ease, background .3s ease; }
        .about-card:hover .about-flip-icon{ transform:rotate(180deg); background:color-mix(in srgb, var(--ca) 16%, transparent); }

        /* back: internal scroll */
        .history-scroll{ height:100%; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:color-mix(in srgb, var(--ca) 60%, transparent) transparent; padding-bottom:20px; }
        .history-scroll::-webkit-scrollbar{ width:4px; }
        .history-scroll::-webkit-scrollbar-track{ background:transparent; margin-block:22px; }
        .history-scroll::-webkit-scrollbar-thumb{ background:linear-gradient(180deg,#5b8cff,#a78bfa,#ec4899); border-radius:20px; min-height:28px; }
        .history-scroll::-webkit-scrollbar-button{ display:none; width:0; height:0; }

        .history-art{ display:block; width:100%; max-width:300px; height:140px; margin:0 auto 14px; color:var(--tx, #fff); }
        .history-list{ position:relative; display:grid; gap:18px; margin-top:10px; }
        .history-list::before{ content:""; position:absolute; left:14px; top:16px; bottom:16px; width:2px; border-radius:2px; background:linear-gradient(180deg, var(--ca), color-mix(in srgb, var(--ca) 10%, transparent)); }
        .history-item{ position:relative; display:grid; grid-template-columns:30px minmax(0,1fr); gap:14px; align-items:start; }
        .history-marker{ display:grid; place-items:center; width:30px; height:30px; border-radius:50%; color:#fff; font-size:10px; font-weight:700;
          background:linear-gradient(135deg, #4285ff, #8b5cf6); box-shadow:0 5px 18px color-mix(in srgb, var(--ca) 40%, transparent); }
        .history-year{ color:var(--mut, #999); font-size:10px; letter-spacing:.1em; text-transform:uppercase; }
        .history-end{ padding:24px 0 12px; text-align:center; color:var(--mut, #999); font-size:11px; letter-spacing:.14em; }

        /* creative + engineering intro visual */
        .about-venn-wrap{ display:flex; align-items:center; justify-content:center; flex:none; }
        .about-venn{ width:260px; height:auto; overflow:visible; }
        .about-venn .venn-label{ fill:var(--tx, #fff); font:700 9px ui-sans-serif, system-ui, sans-serif; letter-spacing:1.3px; }
        .venn-design,.venn-code{ transform-box:fill-box; transform-origin:center; transition:transform .5s cubic-bezier(.2,.8,.2,1); }
        .about-venn:hover .venn-design{ transform:translateY(-5px) rotate(-2deg); }
        .about-venn:hover .venn-code{ transform:translateY(5px) rotate(2deg); }

        .about-grad{ background:linear-gradient(90deg,#5aa0ff,#a78bfa,#ec4899); -webkit-background-clip:text; background-clip:text; color:transparent; }

        @media (max-width:767px){
          .about-card{ height:560px; }
          .about-card-content{ padding:22px; }
          .about-wm{ width:230px; top:70px; }
          .history-art{ height:120px; }
          .about-venn{ width:220px; }
        }
        @media (prefers-reduced-motion: reduce){
          .about-tag,.about-flip-icon,.about-wm,.about-card-face,.about-spot{ transition:none; }
          .venn-design,.venn-code{ transition:none; }
        }
      `}</style>

      <Section id="about" title="From designing experiences to engineering applications">
        <div className="space-y-10">
          <div className="about-intro flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-3xl text-lg leading-relaxed text-[var(--mut)] md:text-xl">
              I bring together{" "}
              <span className="font-semibold text-[var(--tx)]">design thinking and engineering</span>{" "}
              to build digital products that are intuitive, functional, and visually engaging.
            </p>
            <Venn />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <FlipCard
              type="design"
              number="01"
              chapter="Chapter 01"
              label="Design"
              title="Where it started"
              description={
                <>
                  I studied Communication Design at GD Goenka University and started my career as a graphic
                  design trainee, working on digital campaigns for{" "}
                  <span className="font-medium text-[var(--tx)]">LG India</span>,{" "}
                  <span className="font-medium text-[var(--tx)]">Delhi Airport</span>, and{" "}
                  <span className="font-medium text-[var(--tx)]">Amity Global School</span>. Working with
                  brand guidelines and tight deadlines taught me visual clarity and attention to detail.
                </>
              }
              tags={["Communication Design", "Visual Design", "Branding"]}
              Artwork={DesignArtwork}
              history={<HistoryTimeline items={DESIGN_HISTORY} />}
            />

            <FlipCard
              type="dev"
              number="02"
              chapter="Chapter 02"
              label="Engineering"
              title="Where I am now"
              description={
                <>
                  My interest in digital experiences led me into software development. Since February 2025,
                  I’ve been working at{" "}
                  <span className="font-medium text-[var(--tx)]">AI Tech Labs</span>, building responsive
                  frontends, backend APIs, monitoring dashboards, and LLM-powered tools.
                </>
              }
              tags={["React", "JavaScript", "Node.js", "APIs", "LLMs"]}
              Artwork={DeveloperArtwork}
              history={<HistoryTimeline items={DEV_HISTORY} />}
            />
          </div>

          <div className="about-closing relative py-2 pl-5 md:pl-7">
            <div className="about-closing-line absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400" />
            <p className="max-w-3xl text-xl font-semibold italic leading-snug tracking-tight text-[var(--tx)] md:text-3xl">
              "I don’t see design and development as separate disciplines. I use{" "}
              <span className="about-grad">both</span> to turn ideas into meaningful digital experiences."
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
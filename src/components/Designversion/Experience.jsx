import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "./Section";

gsap.registerPlugin(Draggable, ScrollTrigger);

const experiences = [
  {
    id: "01",
    role: "AI Engineer",
    company: "AI Tech Labs Pvt. Ltd.",
    period: "Feb 2025 — Present",
    category: "Engineering · AI",
    location: "Professional Experience",
    accent: "#9B8CFF",
    accent2: "#5B8CFF",
    description:
      "Building digital experiences at the intersection of frontend engineering, product development and artificial intelligence.",
    highlights: [
      "Led the development of the company's official website, from brand identity and UI/UX to frontend architecture.",
      "Created reusable and scalable UI components with consistent design patterns.",
      "Developed responsive web applications and internal AI tools, including HR automation chatbots, resume analysis and interview generation.",
      "Collaborated with backend developers, designers and AI engineers to deliver production-ready applications.",
    ],
    skills: ["React", "JavaScript", "Node.js", "REST APIs", "AI / LLM"],
  },
  {
    id: "02",
    role: "Graphic Designer Trainee",
    company: "HSAD India",
    period: "Apr 2023 — Feb 2024",
    category: "Design · Creative",
    location: "Professional Experience",
    accent: "#FF9878",
    accent2: "#FF6B9A",
    description:
      "Translating brand ideas into engaging visual communication and digital campaign experiences.",
    highlights: [
      "LG Electronics India: Designed hero and category banners, feature images and promotional creatives following global brand guidelines.",
      "Supported LG campaigns, including the K-Pop campaign and Facebook creatives for Room Air Conditioner campaigns.",
      "Created social media creatives for GMR Group (Delhi Airport) and Amity Global School across Instagram and Facebook.",
    ],
    skills: ["Visual Design", "Branding", "Campaigns", "Social Media"],
  },
  {
    id: "03",
    role: "Graphic Design Intern",
    company: "LG Electronics",
    period: "Apr 2023 — Dec 2023",
    category: "Design · Packaging",
    location: "Noida, India",
    accent: "#65D9B5",
    accent2: "#3FA7D6",
    description:
      "Worked as part of the design team at LG Electronics, contributing to packaging design and visual communication while following established brand guidelines.",
    highlights: [
      "Contributed to the design team, working on packaging concepts for LG Microwave Bowl products.",
      "Handled concept development, layout design, typography, and final artwork preparation.",
      "Gained practical experience with Adobe Creative Suite and professional packaging design workflows.",
      "Collaborated with the team to understand product positioning, consumer preferences, and visual communication strategies.",
    ],
    skills: ["Graphic Design", "Packaging Design", "Adobe Creative Suite", "Typography", "Brand Communication"],
  },
];

const AUTOPLAY = 7; // seconds per slide
const pad = v => String(v).padStart(2, "0");

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
    <circle cx="12" cy="12" r="10" fill="var(--xa)" fillOpacity=".18" />
    <path d="m8 12.5 2.8 2.8L16 9.5" stroke="var(--xa)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = ({ dir = "right" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: dir === "left" ? "scaleX(-1)" : "none" }}>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SplitTitle = ({ text }) => (
  <h3 className="xs-title" aria-label={text}>
    {text.split(" ").map((word, wi) => (
      <span className="xs-word" key={wi} aria-hidden="true">
        {[...word].map((c, ci) => (
          <span className="xs-char" key={ci}>{c}</span>
        ))}
      </span>
    ))}
  </h3>
);

export default function Experience() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cursorRef = useRef(null);
  const rollRef = useRef(null);
  const api = useRef({ next: () => {}, goTo: () => {} });
  const progRef = useRef(null);
  const hoverRef = useRef(false);
  const firstActive = useRef(true);
  const [active, setActive] = useState(0);
  const n = experiences.length;

  /* ───────── engine: infinite loop, drag + momentum, wheel, cursor ───────── */
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const cursor = cursorRef.current;
    if (!root || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gsap.utils.toArray(".xs-card", stage);
    const inners = cards.map(c => c.querySelector(".xs-visual-inner"));

    const st = { p: 0 };                    // progress, measured in "cards"
    const sp = { v: reduce ? 1 : 0.001 };   // intro spread factor
    const L = Math.min(2, n / 2);           // distance at which a card is fully hidden
    let step = 0;
    let cur = 0;
    let tw = null;

    const measure = () => { step = cards[0].offsetWidth * 0.86; };

    const render = () => {
      cards.forEach((card, i) => {
        const off = gsap.utils.wrap(-n / 2, n / 2, i - st.p);
        const a = Math.abs(off);
        gsap.set(card, {
          x: off * step * sp.v,
          scale: 1 - Math.min(a, 1.5) * 0.1,
          rotateY: gsap.utils.clamp(-1, 1, off) * -16,
          opacity: a <= 1 ? 1 - a * 0.5 : gsap.utils.clamp(0, 0.5, ((L - a) * 0.5) / (L - 1)),
          "--dim": Math.min(a, 1),
          zIndex: Math.round(100 - a * 10),
        });
        card.style.pointerEvents = a < 1.4 ? "auto" : "none";
        gsap.set(inners[i], { x: -off * 36 }); // parallax inside the card
      });
      const idx = gsap.utils.wrap(0, n, Math.round(st.p));
      if (idx !== cur) { cur = idx; setActive(idx); }
    };

    const to = (target, dur = 1.15) => {
      tw && tw.kill();
      if (reduce) { st.p = target; render(); return; }
      tw = gsap.to(st, { p: target, duration: dur, ease: "power4.out", onUpdate: render });
    };

    api.current = {
      next: d => to(Math.round(st.p) + d),
      goTo: i => {
        const base = Math.round(st.p);
        let diff = i - gsap.utils.wrap(0, n, base);
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        to(base + diff);
      },
    };

    gsap.set(cards, { transformPerspective: 1400 });
    measure();
    render();

    /* drag with a flick-to-snap feel */
    const proxy = document.createElement("div");
    let startP = 0, vel = 0, lastX = 0, lastT = 0;

    const [drag] = Draggable.create(proxy, {
      type: "x",
      trigger: stage,
      minimumMovement: 5,
      cursor: "inherit",
      activeCursor: "inherit",
      onPress() {
        tw && tw.kill();
        startP = st.p;
        vel = 0;
        lastX = this.x;
        lastT = performance.now();
        progRef.current && progRef.current.pause();
        gsap.to(cursor, { scale: 0.78, duration: 0.3, ease: "power3.out", overwrite: "auto" });
      },
      onDrag() {
        st.p = startP - (this.x - this.startX) / step;
        const now = performance.now();
        const dt = now - lastT;
        if (dt > 0) vel = vel * 0.6 + ((this.x - lastX) / dt) * 0.4;
        lastX = this.x;
        lastT = now;
        render();
      },
      onRelease() {
        if (performance.now() - lastT > 80) vel = 0;
        const projected = st.p - (vel * 260) / step;
        to(Math.round(gsap.utils.clamp(st.p - 1.5, st.p + 1.5, projected)), 1.2);
        gsap.to(cursor, { scale: 1, duration: 0.4, ease: "back.out(2)", overwrite: "auto" });
      },
      onClick(e) {
        if (e.target.closest("a,button")) return;
        const card = e.target.closest(".xs-card");
        if (card) api.current.goTo(cards.indexOf(card));
      },
    });

    /* trackpad / horizontal wheel */
    let acc = 0, lock = false, lockT;
    const onWheel = e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (lock) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 50) {
        api.current.next(acc > 0 ? 1 : -1);
        acc = 0;
        lock = true;
        lockT = setTimeout(() => (lock = false), 550);
      }
    };
    stage.addEventListener("wheel", onWheel, { passive: false });

    /* "Drag" cursor follower + pause autoplay on hover */
    gsap.set(cursor, { scale: 0, opacity: 0 });
    const cx = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
    const cy = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });

    const onMove = e => {
      if (e.pointerType === "touch") return;
      const r = stage.getBoundingClientRect();
      cx(e.clientX - r.left);
      cy(e.clientY - r.top);
    };
    const onEnter = e => {
      hoverRef.current = true;
      progRef.current && progRef.current.pause();
      if (e.pointerType === "touch") return;
      const r = stage.getBoundingClientRect();
      gsap.set(cursor, { x: e.clientX - r.left, y: e.clientY - r.top });
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)", overwrite: "auto" });
    };
    const onLeave = () => {
      hoverRef.current = false;
      progRef.current && progRef.current.resume();
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, ease: "power3.in", overwrite: "auto" });
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);

    const onResize = () => { measure(); render(); };
    window.addEventListener("resize", onResize);

    /* ambient + intro */
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.to(".xs-blob", {
          x: "random(-34, 34)", y: "random(-26, 26)", scale: "random(0.9, 1.15)",
          duration: "random(4, 7)", repeat: -1, yoyo: true, repeatRefresh: true,
          ease: "sine.inOut", stagger: { each: 0.15, from: "random" },
        });

        gsap.from(".xs-head > *", {
          y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".xs-head", start: "top 88%", once: true },
        });

        // cards fan out from a single stack
        gsap.to(sp, {
          v: 1, duration: 1.6, ease: "expo.out", onUpdate: render,
          scrollTrigger: { trigger: stage, start: "top 85%", once: true },
        });

        gsap.from(".xs-info, .xs-controls, .xs-foot", {
          y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: stage, start: "top 70%", once: true },
        });
      }
    }, root);

    return () => {
      tw && tw.kill();
      gsap.killTweensOf(st);
      gsap.killTweensOf(sp);
      clearTimeout(lockT);
      drag.kill();
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [n]);

  /* ───────── per-slide: accent glow, number roll, story-style progress, text reveal ───────── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const [r, g, b] = gsap.utils.splitColor(experiences[active].accent);
    gsap.to(root, { "--ag": `${r}, ${g}, ${b}`, duration: reduce ? 0 : 1.1, ease: "power2.out" });
    gsap.to(rollRef.current, { yPercent: -active * (100 / n), duration: reduce ? 0 : 0.8, ease: "power4.out" });

    const seg = root.querySelector(".xs-seg.on i");
    let prog = null;
    if (seg && !reduce) {
      prog = gsap.fromTo(
        seg,
        { scaleX: 0 },
        { scaleX: 1, duration: AUTOPLAY, ease: "none", onComplete: () => api.current.next(1) }
      );
      if (hoverRef.current) prog.pause();
      progRef.current = prog;
    }

    let ctx = null;
    if (!firstActive.current && !reduce) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".xs-panel.on .xs-char",
          { yPercent: 115, rotate: 8 },
          { yPercent: 0, rotate: 0, duration: 1, stagger: 0.025, ease: "expo.out" }
        );
        gsap.fromTo(
          ".xs-panel.on .xs-fade",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, delay: 0.12, ease: "power3.out", clearProps: "transform,opacity" }
        );
        gsap.fromTo(
          ".xs-panel.on .xs-li",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, delay: 0.3, ease: "power3.out", clearProps: "transform,opacity" }
        );
      }, root);
    }
    firstActive.current = false;

    return () => {
      prog && prog.kill();
      seg && gsap.set(seg, { clearProps: "transform" });
      ctx && ctx.revert();
    };
  }, [active, n]);

  const onKeyDown = e => {
    if (e.key === "ArrowRight") api.current.next(1);
    if (e.key === "ArrowLeft") api.current.next(-1);
  };

  return (
    <Section id="experience" title="Experience">
      <div ref={rootRef} className="xs w-full">
        <div className="xs-glow" aria-hidden="true" />

        {/* heading */}
        <div className="xs-head mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">
              <span className="h-px w-8 bg-[var(--ac)]" />
              My professional journey
            </p>
            <h2 className="xs-h2 max-w-4xl text-5xl text-[var(--tx)] md:text-7xl lg:text-8xl">
              Experience
              <span className="xs-grad">that shapes.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[var(--mut)]">
            A journey through design, development and building meaningful digital experiences.
          </p>
        </div>

        {/* carousel */}
        <div
          ref={stageRef}
          className="xs-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Work experience"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          {experiences.map(item => {
            const live = /present/i.test(item.period);
            return (
              <article
                key={item.id}
                className="xs-card"
                style={{ "--ca": item.accent, "--cb": item.accent2 }}
                aria-label={`${item.role} at ${item.company}`}
              >
                <div className="xs-visual">
                  <div className="xs-visual-inner">
                    <i className="xs-blob a" />
                    <i className="xs-blob b" />
                    <i className="xs-blob c" />
                    <span className="xs-grid" />
                  </div>
                </div>

                <div className="xs-meta">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="xs-chip">{item.category}</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {live && <span className="xs-live"><i />Present</span>}
                      <span className="xs-chip">{item.period}</span>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h4 className="xs-card-title">{item.role}</h4>
                      <p className="xs-card-sub">{item.company}</p>
                    </div>
                    <span className="xs-num" aria-hidden="true">{item.id}</span>
                  </div>
                </div>
              </article>
            );
          })}

          <div ref={cursorRef} className="xs-cursor" aria-hidden="true">
            <span>Drag</span>
          </div>
        </div>

        {/* active role details — all panels share one grid cell so the height never jumps */}
        <div className="xs-info mt-10 md:mt-14">
          {experiences.map((item, i) => (
            <div
              key={item.id}
              className={"xs-panel" + (i === active ? " on" : "")}
              style={{ "--xa": item.accent }}
              aria-hidden={i !== active}
            >
              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-12">
                <div className="xs-fade md:pt-4">
                  <p className="font-mono text-xs tracking-[0.2em] text-[var(--mut)]">{item.period}</p>
                  <p className="mt-2 text-xs tracking-wide text-[var(--mut)] opacity-70">{item.location}</p>
                </div>
                <div>
                  <SplitTitle text={item.role} />
                  <p className="xs-fade xs-company mt-3 text-lg">{item.company}</p>
                </div>
              </div>

              <div className="mt-10 grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-[1fr_1.3fr] md:gap-12">
                <div>
                  <p className="xs-fade max-w-md text-sm leading-7 text-[var(--mut)]">{item.description}</p>
                  <div className="xs-fade mt-6 flex flex-wrap items-center gap-2">
                    <span className="mr-2 text-xs tracking-[0.2em] text-[var(--mut)]">Focus</span>
                    {item.skills.map(s => (
                      <span key={s} className="xs-skill">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="xs-fade mb-5 text-xs font-semibold tracking-[0.2em] text-[var(--tx)]">What I worked on</h4>
                  <ul className="space-y-3">
                    {item.highlights.map((point, k) => (
                      <li key={k} className="xs-li flex items-start gap-3 text-sm leading-6 text-[var(--mut)]">
                        <Check />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* controls */}
        <div className="xs-controls mt-12 flex items-center gap-6 border-t border-[var(--line)] pt-7">
          <div className="xs-count font-mono" aria-hidden="true">
            <div className="xs-count-win">
              <div ref={rollRef} className="xs-roll">
                {experiences.map(item => <span key={item.id}>{item.id}</span>)}
              </div>
            </div>
            <span className="text-xs text-[var(--mut)]">/ {pad(n)}</span>
          </div>

          <div className="xs-segs" role="tablist" aria-label="Select role">
            {experiences.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to ${item.role}`}
                className={"xs-seg" + (i === active ? " on" : i < active ? " done" : "")}
                onClick={() => api.current.goTo(i)}
              >
                <span className="xs-seg-track"><i /></span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="xs-btn" onClick={() => api.current.next(-1)} aria-label="Previous role">
              <Arrow dir="left" />
            </button>
            <button className="xs-btn" onClick={() => api.current.next(1)} aria-label="Next role">
              <Arrow />
            </button>
          </div>
        </div>

        <div className="xs-foot mt-14 flex flex-col gap-4 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold italic tracking-tight text-[var(--tx)]">The journey continues…</p>
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--mut)]">
            Design <span className="text-[var(--ac)]">×</span> Engineering <span className="text-[var(--ac)]">×</span> AI
          </p>
        </div>
      </div>
    </Section>
  );
}


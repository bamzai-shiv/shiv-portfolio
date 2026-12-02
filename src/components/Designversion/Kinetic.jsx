import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* s = which step the word belongs to (omit for neutral words) */
const WORDS = [
  ["I"],
  ["design", 0], ["the", 0], ["interface,", 0],
  ["build", 1], ["the", 1], ["frontend,", 1],
  ["wire", 2], ["up", 2], ["the", 2], ["APIs", 2],
  ["and"],
  ["connect", 3], ["the", 3], ["AI.", 3],
];

const STEPS = [
  { t: "Design", p: "Layouts, visuals and flows, from first sketch to the final Figma file." },
  { t: "Frontend", p: "Responsive React interfaces that match the design pixel for pixel." },
  { t: "APIs", p: "Node and Express services that keep the data flowing both ways." },
  { t: "AI", p: "LLM-powered features wired into the product, not bolted on." },
];

/* neural net layout for the AI illustration */
const NET = [
  [60, [90, 150, 210]],
  [150, [60, 120, 180, 240]],
  [250, [60, 120, 180, 240]],
  [340, [110, 190]],
];
const NET_LINES = [];
{
  let k = 0;
  for (let l = 0; l < NET.length - 1; l++)
    for (const a of NET[l][1])
      for (const b of NET[l + 1][1]) NET_LINES.push([NET[l][0], a, NET[l + 1][0], b, k++]);
}

/* [indent, width, colour] for the code illustration */
const CODE = [[0, 90, "v"], [16, 120, "a"], [16, 70, "p"], [32, 100, "m"], [32, 84, "a"], [16, 40, "p"], [0, 30, "v"]];


/* ---------- illustrations ---------- */
const ArtDesign = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="kn-g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2f80ff" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect className="k-frame" x="20" y="20" width="360" height="260" rx="16" />
    <circle cx="40" cy="38" r="4" fill="#ff5f57" /><circle cx="54" cy="38" r="4" fill="#febc2e" /><circle cx="68" cy="38" r="4" fill="#28c840" />
    <rect className="k-fill" x="36" y="56" width="328" height="22" rx="8" />
    <rect className="k-fill2" x="36" y="96" width="170" height="16" rx="5" />
    <rect className="k-fill" x="36" y="120" width="128" height="10" rx="5" />
    <rect className="k-fill" x="36" y="138" width="100" height="10" rx="5" />
    <rect className="k-acc" x="36" y="162" width="82" height="28" rx="14" />
    <rect x="226" y="92" width="138" height="110" rx="12" fill="url(#kn-g1)" opacity=".85" />
    <text x="295" y="152" textAnchor="middle" fill="#fff" opacity=".85" fontSize="11" fontWeight="600">138 × 110</text>
    {[36, 150, 264].map((x, i) => (
      <rect key={x} className="k-fill pop" style={{ "--k": i }} x={x} y="222" width="100" height="44" rx="10" />
    ))}
    <rect className="ants" x="220" y="86" width="150" height="122" fill="none" stroke="var(--ac, #2f80ff)" strokeWidth="1.5" />
    {[[220, 86], [370, 86], [220, 208], [370, 208]].map(([x, y]) => (
      <rect key={x + "" + y} x={x - 4} y={y - 4} width="8" height="8" rx="2" fill="#fff" stroke="var(--ac, #2f80ff)" strokeWidth="1.5" />
    ))}
    <g className="float">
      <path d="M356 196 L356 212 L360.5 208 L364 216 L367 214.5 L363.5 207 L369 207 Z" fill="var(--tx, #fff)" stroke="var(--bg, #0b0d12)" strokeWidth="1" />
    </g>
  </svg>
);

const ArtFrontend = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <rect className="k-frame" x="20" y="20" width="360" height="260" rx="16" />
    <line className="k-ln" x1="20" y1="52" x2="380" y2="52" />
    <circle cx="40" cy="36" r="4" fill="#ff5f57" /><circle cx="54" cy="36" r="4" fill="#febc2e" /><circle cx="68" cy="36" r="4" fill="#28c840" />
    {CODE.map(([ind, w, c], i) => (
      <rect key={i} className={"grow c-" + c} style={{ "--k": i }} x={36 + ind} y={74 + i * 24} width={w} height="8" rx="4" />
    ))}
    <rect className="caret k-acc" x={36 + 30 + 8} y={74 + 6 * 24 - 1} width="3" height="10" />
    <line className="k-ln" x1="232" y1="52" x2="232" y2="280" />
    <rect className="k-fill" x="250" y="72" width="114" height="124" rx="14" />
    <circle cx="276" cy="98" r="12" fill="url(#kn-g1b)" />
    <defs>
      <linearGradient id="kn-g1b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2f80ff" /><stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect className="k-fill2" x="296" y="92" width="56" height="7" rx="3.5" />
    <rect className="k-fill" x="296" y="106" width="40" height="6" rx="3" />
    <rect className="k-fill2" x="264" y="130" width="86" height="8" rx="4" />
    <rect className="k-fill2" x="264" y="146" width="70" height="8" rx="4" />
    <g className="pop" style={{ "--k": 6 }}>
      <rect className="k-acc" x="264" y="166" width="72" height="22" rx="11" />
      <text x="300" y="181" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Click me</text>
    </g>
    <rect className="k-ln" x="252" y="214" width="22" height="42" rx="5" />
    <rect className="k-ln" x="284" y="224" width="44" height="32" rx="5" />
    <rect className="k-ln" x="338" y="218" width="28" height="38" rx="5" />
  </svg>
);

const ArtApi = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    {/* nodes */}
    <rect className="k-frame" x="30" y="118" width="90" height="64" rx="16" />
    <rect className="k-frame" x="155" y="118" width="90" height="64" rx="16" style={{ stroke: "var(--ac, #2f80ff)" }} />
    <rect className="k-frame" x="280" y="118" width="90" height="64" rx="16" />
    <rect className="ring" x="155" y="118" width="90" height="64" rx="16" fill="none" stroke="var(--ac, #2f80ff)" strokeWidth="2" />
    {/* client icon */}
    <rect className="k-ln" x="58" y="132" width="34" height="22" rx="4" />
    <line className="k-ln" x1="66" y1="164" x2="84" y2="164" />
    {/* server icon */}
    <rect className="k-fill2" x="183" y="130" width="34" height="11" rx="3" />
    <rect className="k-fill2" x="183" y="145" width="34" height="11" rx="3" />
    <circle className="k-acc" cx="189" cy="135.5" r="1.8" /><circle className="k-acc" cx="189" cy="150.5" r="1.8" />
    {/* db icon */}
    <path className="k-ln" d="M307 138 v22 a18 6 0 0 0 36 0 v-22" />
    <ellipse className="k-ln" cx="325" cy="138" rx="18" ry="6" />
    {/* flows */}
    <path className="flow" d="M120 140 H155" fill="none" stroke="var(--ac, #2f80ff)" strokeWidth="2.5" strokeLinecap="round" />
    <path className="flow" d="M245 140 H280" fill="none" stroke="var(--ac, #2f80ff)" strokeWidth="2.5" strokeLinecap="round" />
    <path className="flow rev" d="M155 160 H120" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" />
    <path className="flow rev" d="M280 160 H245" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" />
    {/* labels */}
    <text className="k-mut" x="75" y="204" textAnchor="middle">Client</text>
    <text className="k-mut" x="200" y="204" textAnchor="middle">API</text>
    <text className="k-mut" x="325" y="204" textAnchor="middle">Data</text>
    {/* requests */}
    <g className="pop" style={{ "--k": 0 }}>
      <rect x="30" y="62" width="112" height="26" rx="13" fill="var(--ac, #2f80ff)" fillOpacity=".18" stroke="var(--ac, #2f80ff)" />
      <text className="k-txt" x="86" y="79" textAnchor="middle">GET /projects</text>
    </g>
    <g className="pop" style={{ "--k": 1 }}>
      <rect x="188" y="62" width="104" height="26" rx="13" fill="#a78bfa" fillOpacity=".18" stroke="#a78bfa" />
      <text className="k-txt" x="240" y="79" textAnchor="middle">POST /chat</text>
    </g>
    <g className="pop" style={{ "--k": 3 }}>
      <rect x="155" y="228" width="90" height="26" rx="13" fill="#28c840" fillOpacity=".16" stroke="#28c840" />
      <text x="200" y="245" textAnchor="middle" fill="#28c840" fontSize="12" fontWeight="700">200 OK</text>
    </g>
  </svg>
);

const ArtAi = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="kn-g2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2f80ff" /><stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    {NET_LINES.map(([x1, y1, x2, y2, k]) => (
      <line key={k} className="fire" style={{ "--k": k }} x1={x1} y1={y1} x2={x2} y2={y2} />
    ))}
    {NET.map(([x, ys], l) =>
      ys.map((y, i) => (
        <circle
          key={l + "-" + i}
          className={l === NET.length - 1 ? "pop" : "k-acc pop"}
          style={{ "--k": l * 2 + i }}
          cx={x} cy={y}
          r={l === NET.length - 1 ? 10 : 6}
          fill={l === NET.length - 1 ? "url(#kn-g2)" : undefined}
        />
      ))
    )}
    <g className="spark">
      <path d="M372 18 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" fill="#ec4899" />
    </g>
    <text className="k-mut" x="60" y="276" textAnchor="middle">prompt</text>
    <text className="k-mut" x="340" y="276" textAnchor="middle">response</text>
  </svg>
);

const ARTS = [ArtDesign, ArtFrontend, ArtApi, ArtAi];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Kinetic() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const sentenceRef = useRef(null);
  const sceneRef = useRef(null);
  const stRef = useRef(null);
  const applyRef = useRef(() => {});

  useEffect(() => {
    const section = sectionRef.current;
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    const sentence = sentenceRef.current;
    const scene = sceneRef.current;

    if (!section || !row1 || !row2 || !sentence || !scene) return;

    const words = [...sentence.querySelectorAll(".sw")];
    const arts = [...scene.querySelectorAll(".kn-art")];
    const tabs = [...scene.querySelectorAll(".kn-tab")];
    const caps = [...scene.querySelectorAll(".kn-caps p")];

    let cur = -1;
    const applyStep = step => {
      if (step === cur) return;
      cur = step;
      arts.forEach((el, i) => (el.dataset.on = String(i === step)));
      tabs.forEach((el, i) => (el.dataset.on = String(i === step)));
      caps.forEach((el, i) => (el.dataset.on = String(i === step)));
      words.forEach(w => {
        if (w.dataset.s !== undefined) w.dataset.cur = String(Number(w.dataset.s) === step);
      });
    };
    applyRef.current = applyStep;

    // scroll progress (0..1) drives the words, the tabs and the active illustration
    const render = p => {
      const N = words.length;
      words.forEach((w, i) => w.style.setProperty("--l", clamp(p * (N + 2) - i).toFixed(3)));
      tabs.forEach((t, i) => t.style.setProperty("--f", clamp(p * 4 - i).toFixed(3)));
      applyStep(Math.min(3, Math.floor(p * 4)));
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      words.forEach(w => w.style.setProperty("--l", "1"));
      tabs.forEach(t => t.style.setProperty("--f", "1"));
      applyStep(0);
      return;
    }

    let handleMouseEnter, handleMouseLeave;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // =====================================
      // SEAMLESS INFINITE MARQUEE (unchanged)
      // =====================================

      let isVisible = false;
      let isHovered = false;

      // First row: left direction
      const marquee1 = gsap.fromTo(
        row1,
        { xPercent: 0 },
        { xPercent: -50, duration: 22, ease: "none", repeat: -1, paused: true }
      );

      // Second row: right direction
      const marquee2 = gsap.fromTo(
        row2,
        { xPercent: -50 },
        { xPercent: 0, duration: 28, ease: "none", repeat: -1, paused: true }
      );

      // Play only when visible and not hovered
      const updateMarquee = () => {
        if (isVisible && !isHovered) {
          marquee1.play();
          marquee2.play();
        } else {
          marquee1.pause();
          marquee2.pause();
        }
      };

      // Start and stop based on viewport
      ScrollTrigger.create({
        trigger: section,
        start: "top 90%",
        end: "bottom 10%",
        onEnter: () => { isVisible = true; updateMarquee(); },
        onEnterBack: () => { isVisible = true; updateMarquee(); },
        onLeave: () => { isVisible = false; updateMarquee(); },
        onLeaveBack: () => { isVisible = false; updateMarquee(); },
      });

      // Pause on hover
      handleMouseEnter = () => { isHovered = true; updateMarquee(); };
      handleMouseLeave = () => { isHovered = false; updateMarquee(); };
      section.addEventListener("mouseenter", handleMouseEnter);
      section.addEventListener("mouseleave", handleMouseLeave);

      // =====================================
      // SCROLL-DRIVEN SCENE
      // desktop: pinned while the sentence fills in
      // mobile: same scrub, no pin
      // =====================================

      render(0);

      mm.add("(min-width: 768px)", () => {
        const st = ScrollTrigger.create({
          trigger: scene,
          start: "top 14%",
          end: "+=1800",
          pin: true,
          anticipatePin: 1,
          onUpdate: self => render(self.progress),
        });
        stRef.current = st;
        return () => { stRef.current = null; };
      });

      mm.add("(max-width: 767px)", () => {
        const st = ScrollTrigger.create({
          trigger: scene,
          start: "top 70%",
          end: "bottom 45%",
          onUpdate: self => render(self.progress),
        });
        stRef.current = st;
        return () => { stRef.current = null; };
      });
    }, section);

    return () => {
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
      mm.revert();
      ctx.revert();
    };
  }, []);

  // clicking a tab scrolls to that step (or just switches it when motion is reduced)
  const go = i => {
    const st = stRef.current;
    if (st) {
      const y = st.start + (st.end - st.start) * (i / 4 + 0.02);
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      applyRef.current(i);
    }
  };

  const firstRow = "Design / Engineering / AI / ";
  const secondRow = "React / Node / LLM / Figma / Canva / Adobe/ ";

  return (
    <section
      ref={sectionRef}
      className="kinetic-section py-16 md:py-24"
      style={{ overflowX: "clip" }}
      aria-label="Design, engineering and AI"
    >

      {/* ROWS: same carousel as before */}
      <div className="overflow-hidden">
        {/* FIRST ROW - MOVES LEFT */}
        <div className="kinetic-track-wrapper">
          <div ref={row1Ref} className="kinetic-track kinetic-row-one" aria-hidden="true">
            <span>{Array(4).fill(firstRow).join("")}</span>
            <span>{Array(4).fill(firstRow).join("")}</span>
          </div>
        </div>

        {/* SECOND ROW - MOVES RIGHT */}
        <div className="kinetic-track-wrapper mt-4">
          <div ref={row2Ref} className="kinetic-track kinetic-row-two" aria-hidden="true">
            <span>{Array(4).fill(secondRow).join("")}</span>
            <span>{Array(4).fill(secondRow).join("")}</span>
          </div>
        </div>
      </div>

      {/* SCENE: sentence + illustrations */}
      <div className="kn-wrap mx-auto mt-16 max-w-6xl px-5 sm:mt-20">
        <div className="kn-dots" aria-hidden="true" />
        <div
          ref={sceneRef}
          className="relative grid items-center gap-10 md:min-h-[78vh] md:grid-cols-2 md:gap-14"
        >
          <p ref={sentenceRef} className="kn-sentence text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
            {WORDS.map(([w, s], i) => (
              <span
                key={i}
                data-s={s}
                className={"sw mr-[0.25em] inline-block" + (w === "AI." ? " kn-ai" : "")}
              >
                {w}
              </span>
            ))}
          </p>

          <div>
            <div className="kn-stage">
              {ARTS.map((Art, i) => (
                <div key={i} className="kn-art" data-on="false">
                  <Art />
                </div>
              ))}
            </div>

            <div className="kn-tabs">
              {STEPS.map((st, i) => (
                <button key={st.t} type="button" className="kn-tab" onClick={() => go(i)} aria-label={"Show " + st.t}>
                  {st.t}
                  <span />
                </button>
              ))}
            </div>

            <div className="kn-caps" aria-live="polite">
              {STEPS.map(st => (
                <p key={st.t}>{st.p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
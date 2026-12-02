import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { NAV } from "../../data";
import useActive from "../../hooks/useActive";

const NAME = "SB.";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>";

const ICONS = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  about: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  experience: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  projects: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  skills: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  dot: <circle cx="12" cy="12" r="3" />,
};

const Icon = ({ name, size = 16, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name] || ICONS.dot}
  </svg>
);


/* liquid pill: the edge in the direction of travel moves first, so it stretches then snaps */
function useLiquid(rowRef, refs, target) {
  const [s, setS] = useState({ l: 0, r: 0, w: 0, dir: 1, instant: true });
  const prevX = useRef(0);
  const prevW = useRef(0);
  const measure = () => {
    const el = refs.current[target];
    const row = rowRef.current;
    if (!el || !row || !el.offsetWidth) { prevW.current = 0; setS(p => ({ ...p, w: 0 })); return; }
    const x = el.offsetLeft, w = el.offsetWidth;
    const dir = x >= prevX.current ? 1 : -1;
    const instant = prevW.current === 0;
    prevX.current = x; prevW.current = w;
    setS({ l: x, r: row.offsetWidth - x - w, w, dir, instant });
  };
  useLayoutEffect(measure, [target]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  });
  return s;
}

const pillStyle = (s, radius) => {
  const fast = "cubic-bezier(.3,1.3,.4,1)";
  const slow = "cubic-bezier(.65,0,.2,1)";
  return {
    left: s.l,
    right: s.r,
    opacity: s.w ? 1 : 0,
    borderRadius: radius,
    transition: s.instant
      ? "opacity .2s ease"
      : s.dir > 0
        ? `right .32s ${fast}, left .55s ${slow}, opacity .2s ease`
        : `left .32s ${fast}, right .55s ${slow}, opacity .2s ease`,
  };
};

/* name logo that decodes itself on load and on hover */
function Logo() {
  const chars = NAME.split("");
  const words = NAME.split(" ");
  const [fx, setFx] = useState(() => chars.map(c => (c === " " ? null : "#")));
  const timer = useRef(0);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      frame++;
      setFx(chars.map((c, i) =>
        c === " " || frame > i * 2 + 5 ? null : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      ));
      if (frame > chars.length * 2 + 8) { clearInterval(timer.current); setFx(chars.map(() => null)); }
    }, 45);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setFx(chars.map(() => null)); return; }
    const t = setTimeout(run, 450);
    return () => { clearTimeout(t); clearInterval(timer.current); };
  }, []);

  let idx = -1;
  return (
    <a href="#" className="nb-logo" aria-label="Shiv Bamzai" onMouseEnter={run} onFocus={run}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: "inline-flex" }} className={wi > 0 ? "nb-g" : ""} aria-hidden="true">
          {wi > 0 && <span className="nb-gap" />}
          {word.split("").map((c, ci) => {
            idx++;
            const i = idx;
            const t = word.length > 1 ? ci / (word.length - 1) : 0;
            return (
              <span key={ci} className="nb-cell" style={{ "--i": i, "--h": 212 + t * 118 }}>
                <span className="nb-real" style={{ opacity: fx[i] ? 0 : 1 }}>{c}</span>
                {fx[i] && <span className="nb-fx">{fx[i]}</span>}
              </span>
            );
          })}
        </span>
      ))}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  const shellRef = useRef(null);
  const trackRef = useRef(null);
  const dockRowRef = useRef(null);
  const ctaRef = useRef(null);
  const linkRefs = useRef({});
  const dockRefs = useRef({});
  const active = useActive(NAV.map(n => n.toLowerCase()));
  const links = NAV.filter(n => n !== "Contact");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 24);
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const deskTarget = hovered ?? active;
  const desk = useLiquid(trackRef, linkRefs, deskTarget);
  const dock = useLiquid(dockRowRef, dockRefs, active);

  const onShellMove = e => {
    const r = shellRef.current.getBoundingClientRect();
    shellRef.current.style.setProperty("--mx", e.clientX - r.left + "px");
    shellRef.current.style.setProperty("--my", e.clientY - r.top + "px");
  };

  const onCtaMove = e => {
    const el = ctaRef.current;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
  };
  const onCtaLeave = () => { ctaRef.current.style.transform = ""; };

  const isDark = theme === "dark";

  // theme change expands as a circle from the switch
  const toggle = e => {
    const next = isDark ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      setTheme(next);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) { apply(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(apply).ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 800, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
  };

  return (
    <>
      <header className="sticky z-40 px-4" style={{ top: "calc(env(safe-area-inset-top, 0px) + 0.75rem)" }}>
        <nav
          ref={shellRef}
          onMouseMove={onShellMove}
          aria-label="Main"
          className="nb-shell mx-auto px-3 py-2 sm:px-4"
          style={{ maxWidth: scrolled ? 920 : 1152 }}
        >
          <div className="relative flex items-center justify-between gap-2 sm:gap-3">
            <Logo />

            <div ref={trackRef} className="nb-track hidden md:flex" onMouseLeave={() => setHovered(null)}>
              <span className="nb-pill" style={pillStyle(desk, 9999)} aria-hidden="true" />
              {links.map(n => {
                const id = n.toLowerCase();
                const on = deskTarget === id || active === id;
                return (
                  <a
                    key={n}
                    ref={el => (linkRefs.current[id] = el)}
                    href={"#" + id}
                    className="nb-link"
                    style={{ color: on ? "var(--tx)" : "var(--mut)" }}
                    onMouseEnter={() => setHovered(id)}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered(null)}
                    aria-current={active === id ? "page" : undefined}
                  >
                    <span className="nb-roll"><span>{n}</span><span>{n}</span></span>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                role="switch"
                aria-checked={isDark}
                aria-label="Dark mode"
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={toggle}
                className="nb-switch"
              >
                <span className="nb-star" style={{ left: 9, top: 8 }} />
                <span className="nb-star" style={{ left: 16, top: 19, animationDelay: ".6s" }} />
                <span className="nb-star" style={{ left: 22, top: 11, animationDelay: "1.2s" }} />
                <span className="nb-knob">
                  <Icon key={theme} name={isDark ? "moon" : "sun"} size={14} />
                </span>
              </button>

              <a href="#contact" ref={ctaRef} onMouseMove={onCtaMove} onMouseLeave={onCtaLeave} className="nb-cta">
                <span className="nb-cta-fx" aria-hidden="true" />
                <span className="nb-cta-label">Contact me <Icon name="arrow" className="nb-arrow" /></span>
              </a>
            </div>
          </div>

          <span className="nb-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        </nav>
      </header>

      {/* mobile: floating dock instead of a hamburger */}
      <nav aria-label="Sections" className="nb-dock nb-glass md:hidden">
        <div ref={dockRowRef} className="nb-dock-row">
          <span className="nb-pill" style={{ ...pillStyle(dock, 20), top: 0, bottom: 0 }} aria-hidden="true" />
          {NAV.map(n => {
            const id = n.toLowerCase();
            const on = active === id;
            return (
              <a
                key={n}
                ref={el => (dockRefs.current[id] = el)}
                href={"#" + id}
                className="nb-dock-item"
                style={{ color: on ? "var(--tx)" : "var(--mut)" }}
                aria-current={on ? "page" : undefined}
              >
                <Icon name={id} size={20} />
                {n}
              </a>
            );
           })}
        </div>
      </nav>
    </>
  );
}
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LINKS } from "../../data";
import Section from "./Section";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { name: "LinkedIn", url: LINKS.li, hint: "Professional network" },
  { name: "GitHub", url: LINKS.gh, hint: "Code & experiments" },
  { name: "Resume", url: "/resume.pdf", hint: "PDF · download", download: true },
];

const navigation = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

const BAND = ["Let’s work together", "Say hello", "Let’s create", "Have an idea?"];


const Letters = ({ text, grad, dot }) => {
  const n = text.length;
  return text.split("").map((c, i) => (
    <span
      key={i}
      className={"ct-ch" + (dot && i === n - 1 ? " dot" : "")}
      data-g={grad && !(dot && i === n - 1) ? "1" : undefined}
      style={grad ? { "--h": 212 + (i / Math.max(1, n - 1)) * 118 } : undefined}
    >
      {c === " " ? "\u00A0" : c}
    </span>
  ));
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Contact() {
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  // live local time for the "based in" line
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })
        .format(new Date())
        .toUpperCase();
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 78%", once: true },
      });

      tl.from(".ct-ch", { yPercent: 115, duration: 1, stagger: 0.04, ease: "power4.out" })
        .from(".ct-rv", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", clearProps: "transform" }, "-=0.55")
        .from(".ct-footer", { y: 25, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" }, "-=0.3");
    }, root);

    return () => ctx.revert();
  }, []);

  const onMove = e => {
    const r = panelRef.current.getBoundingClientRect();
    panelRef.current.style.setProperty("--mx", e.clientX - r.left + "px");
    panelRef.current.style.setProperty("--my", e.clientY - r.top + "px");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <Section id="contact" title="Let's connect">
      <div ref={rootRef} className="ct relative">
        {/* ---------- main panel ---------- */}
        <div ref={panelRef} onMouseMove={onMove} className="ct-panel">
          <div className="ct-blob ct-b1" aria-hidden="true" />
          <div className="ct-blob ct-b2" aria-hidden="true" />
          <div className="ct-dots" aria-hidden="true" />
          <div className="ct-spot" aria-hidden="true" />

          <div className="relative z-10 px-6 pt-10 sm:px-9 md:px-14 md:pt-14 lg:px-16">
            <div className="ct-rv mb-12 flex flex-wrap items-center justify-between gap-4">
              <span className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">
                <span className="ct-live"><i /><i /></span>
                Let’s work together
              </span>
              <span className="font-mono text-xs text-[var(--mut)]">Have an idea? Let’s talk.</span>
            </div>

            {/* headline */}
            <h2 aria-label="Let’s create.">
              <span className="ct-line"><span className="ct-big" aria-hidden="true"><Letters text="LET’S" /></span></span>
              <span className="ct-line"><span className="ct-big" aria-hidden="true"><Letters text="CREATE." grad dot /></span></span>
            </h2>

            <div className="ct-rv mt-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <p className="max-w-lg text-base leading-8 text-[var(--mut)]">
                Whether it’s a new project, a creative collaboration or an exciting opportunity, I’d love to hear
                from you. Let’s create something meaningful together.
              </p>
              <div className="shrink-0">
                <p className="text-xs tracking-[0.2em] text-[var(--mut)]">Based in</p>
                <p className="mt-2 text-sm font-semibold text-[var(--tx)]">
                  Faridabad, India
                  {time && <span className="ml-2 font-mono font-normal text-[var(--mut)]">· {time} IST</span>}
                </p>
              </div>
            </div>

            {/* email */}
            <div className="ct-rv mt-14 border-y border-[var(--line)] py-8 md:mt-20 md:py-10">
              <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">Say hello</p>
              <div className="flex flex-wrap items-center justify-between gap-5">
                <a href={`mailto:${LINKS.email}`} className="ct-mail">
                  <span className="ct-mail-t">{LINKS.email}</span>
                  <span className="ct-arrow"><Arrow /></span>
                </a>
                <button type="button" onClick={copyEmail} className="ct-copy" data-ok={copied} aria-live="polite">
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
              </div>
            </div>

            {/* socials */}
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {socials.map(s => (
                <a
                  key={s.name}
                  href={s.url}
                  className="ct-card ct-rv"
                  {...(s.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <div>
                    <p className="text-lg font-bold italic tracking-tight text-[var(--tx)]">{s.name}</p>
                    <p className="mt-1 text-xs text-[var(--mut)]">{s.hint}</p>
                  </div>
                  <span className="ct-go"><Arrow /></span>
                </a>
              ))}
            </div>

            {/* signature */}
            <div className="ct-rv mt-20 border-t border-[var(--line)] pt-8">
              <p className="text-xs tracking-[0.2em] text-[var(--mut)]">Until the next idea…</p>
              <p className="ct-sign mt-5" aria-label="Shiv Bamzai">
                <span aria-hidden="true"><Letters text="SHIV" /></span>{" "}
                <span aria-hidden="true"><Letters text="BAMZAI" grad /></span>
              </p>
              <p className="mt-5 pb-10 text-xs tracking-[0.2em] text-[var(--mut)]">Designer · Developer · AI Enthusiast</p>
            </div>
          </div>

          {/* scrolling band */}
          <div className="ct-band relative z-10" aria-hidden="true">
            <div className="ct-track">
              {[0, 1].map(k => (
                <div key={k} className="ct-item">
                  {BAND.map(t => (
                    <span key={t} className="inline-flex items-center gap-7">
                      {t}
                      <span className="ct-star">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- footer ---------- */}
        <footer className="ct-footer relative mt-5 overflow-hidden rounded-[26px] border border-[var(--line)] px-6 py-7 md:px-9 md:py-8"
          style={{ background: "color-mix(in srgb, var(--tx, #fff) 3%, transparent)" }}>
          <div className="grid gap-8 md:grid-cols-[1fr_1.5fr_1fr] md:items-center">
            <div>
              <a href="#" className="inline-flex items-center text-xl font-extrabold italic tracking-tight text-[var(--tx)]">
                SB<span className="text-[var(--ac)]">.</span>
              </a>
              <p className="mt-2 text-xs text-[var(--mut)]">Creating beyond boundaries.</p>
            </div>

            <nav aria-label="Footer navigation">
              <div className="flex flex-wrap gap-x-7 gap-y-3">
                {navigation.map(item => (
                  <a key={item.label} href={item.href} className="ct-fl">{item.label}</a>
                ))}
              </div>
            </nav>

            <div className="flex md:justify-end">
              <button type="button" onClick={scrollToTop} className="ct-top">
                Back to top <span>↑</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-[var(--mut)]">© {new Date().getFullYear()} Shiv Bamzai. All rights reserved.</p>
            <p className="text-xs tracking-[0.18em] text-[var(--mut)]">Designed &amp; developed with care</p>
          </div>
        </footer>
      </div>
    </Section>
  );
}
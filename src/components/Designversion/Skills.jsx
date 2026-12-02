
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILLS } from "../../data";
import Section from "./Section";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    number: "01",
    title: "Bachelor of Design",
    subtitle: "Communication Design",
    institute: "GD Goenka University, Sohna",
    period: "2019 — 2023",
    accent: "#9B8CFF",
  },
  {
    number: "02",
    title: "UI/UX & Graphic Design",
    subtitle: "Professional Training",
    institute: "MyCaptain",
    period: "Jul 2024 — Jan 2025",
    accent: "#65D9B5",
  },
];

const certifications = [
  { title: "Claude Code in Action", issuer: "Anthropic", number: "01", accent: "#f472b6" },
  { title: "User Experience Design Fundamentals", issuer: "IBM", number: "02", accent: "#3b8bff" },
  { title: "Web Development Fundamentals", issuer: "IBM", number: "03", accent: "#3b8bff" },
  { title: "UX Enthusiast", issuer: "MyCaptain", number: "04", accent: "#65D9B5" },
];

const skillAccents = ["#3b8bff", "#a78bfa", "#f472b6", "#34d399"];
const pad = n => String(n).padStart(2, "0");


function SkillCard({ group, items, index, wide }) {
  const accent = skillAccents[index % skillAccents.length];

  const onMove = e => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
    el.querySelectorAll(".sk-chip").forEach(c => {
      const cr = c.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (cr.left + cr.width / 2), e.clientY - (cr.top + cr.height / 2));
      const k = Math.max(0, 1 - d / 110);
      c.style.setProperty("--k", k.toFixed(2));
      c.style.translate = `0 ${(-k * 5).toFixed(1)}px`;
      c.style.scale = (1 + k * 0.14).toFixed(3);
    });
  };
  const onLeave = e => {
    e.currentTarget.querySelectorAll(".sk-chip").forEach(c => {
      c.style.setProperty("--k", "0");
      c.style.translate = "";
      c.style.scale = "";
    });
  };

  return (
    <article
      className={"sk-card sk-glass rounded-[28px] p-6 md:p-8 " + (wide ? "sm:col-span-2" : "")}
      style={{ "--sa": accent }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="mb-8 flex items-start justify-between gap-4">
        <span className="sk-num" aria-hidden="true">{pad(index + 1)}</span>
        <span className="font-mono text-xs text-[var(--mut)]">{pad(items.length)} skills</span>
      </div>

      <h3 className="mb-6 text-2xl font-bold italic tracking-tight text-[var(--tx)] md:text-3xl">
        {group}
        <span style={{ color: accent }}>.</span>
      </h3>

      <div className="flex flex-wrap gap-2.5">
        {items.map(skill => (
          <span key={skill} className="sk-chip">{skill}</span>
        ))}
      </div>
    </article>
  );
}

function EducationCard({ item }) {
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <article className="sk-edu sk-glass" style={{ "--sa": item.accent }} onMouseMove={onMove}>
      <div className="flex items-start justify-between gap-4">
        <span className="sk-num" aria-hidden="true">{item.number}</span>
        <span className="sk-chip-p">{item.period}</span>
      </div>

      <h4 className="mt-6 text-2xl font-bold italic tracking-tight text-[var(--tx)]">{item.title}</h4>
      <p className="mt-1 text-sm text-[var(--mut)]">{item.subtitle}</p>

      <p className="mt-5 flex items-center gap-2 text-sm text-[var(--tx)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sa)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />
        </svg>
        {item.institute}
      </p>
    </article>
  );
}

function CertificationCard({ item }) {
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <article className="sk-cert sk-glass" style={{ "--sa": item.accent }} onMouseMove={onMove}>
      <span className="sk-badge" aria-hidden="true">{item.issuer[0]}</span>
      <div className="min-w-0 flex-1">
        <h4 className="text-[0.95rem] font-semibold italic leading-snug tracking-tight text-[var(--tx)]">{item.title}</h4>
        <p className="mt-1 text-xs text-[var(--mut)]">{item.issuer}</p>
      </div>
      <span className="sk-go" aria-hidden="true">↗</span>
    </article>
  );
}

export default function Skills() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".sk-head > *", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".sk-head", start: "top 88%", once: true },
      });

      gsap.utils.toArray(".sk-card").forEach((card, i) => {
        gsap.from(card, {
          y: 50, opacity: 0, duration: 0.85, delay: (i % 2) * 0.1, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
        gsap.from(card.querySelectorAll(".sk-chip"), {
          y: 12, opacity: 0, duration: 0.45, stagger: 0.045, ease: "power2.out", clearProps: "transform",
          scrollTrigger: { trigger: card, start: "top 82%", once: true },
        });
      });

      gsap.utils.toArray(".sk-edu, .sk-cert").forEach((card, i) => {
        gsap.from(card, {
          y: 34, opacity: 0, duration: 0.75, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="skills" title="Skills & Education">
      <div ref={rootRef} className="sk">
        {/* heading */}
        <div className="sk-head mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[var(--mut)]">
              <span className="h-px w-8 bg-[var(--ac)]" />
              My toolkit
            </p>
            <h2 className="sk-h2 max-w-4xl text-5xl text-[var(--tx)] md:text-7xl lg:text-8xl">
              Skills &amp;
              <span className="sk-grad">capabilities.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[var(--mut)]">
            A blend of creative thinking, engineering skills and a curiosity for emerging technology.
          </p>
        </div>

        <div className="mb-7 flex items-center justify-between border-b border-[var(--line)] pb-4">
          <span className="text-xs tracking-[0.2em] text-[var(--mut)]">Technical &amp; creative skills</span>
          <span className="font-mono text-xs text-[var(--mut)]">
            <span className="text-[var(--tx)]">{pad(SKILLS.length)}</span> groups
          </span>
        </div>

        {/* an odd last card spans the full width so the grid never ends with a gap */}
        <div className="grid gap-5 sm:grid-cols-2">
          {SKILLS.map(([group, items], index) => (
            <SkillCard
              key={group}
              group={group}
              items={items}
              index={index}
              wide={SKILLS.length % 2 === 1 && index === SKILLS.length - 1}
            />
          ))}
        </div>

        {/* education + certifications */}
        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-8 flex items-end justify-between border-b border-[var(--line)] pb-4">
              <div>
                <p className="mb-3 text-xs tracking-[0.2em] text-[var(--mut)]">Academic background</p>
                <h3 className="text-3xl font-bold italic tracking-tight text-[var(--tx)] md:text-4xl">
                  Education<span className="text-[var(--ac)]">.</span>
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--mut)]">{pad(education.length)}</span>
            </div>
            <div className="space-y-4">
              {education.map(item => <EducationCard key={item.number} item={item} />)}
            </div>
          </div>

          <div>
            <div className="mb-8 flex items-end justify-between border-b border-[var(--line)] pb-4">
              <div>
                <p className="mb-3 text-xs tracking-[0.2em] text-[var(--mut)]">Learning &amp; development</p>
                <h3 className="text-3xl font-bold italic tracking-tight text-[var(--tx)] md:text-4xl">
                  Certifications<span className="text-[var(--ac)]">.</span>
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--mut)]">{pad(certifications.length)}</span>
            </div>
            <div className="space-y-3">
              {certifications.map(item => <CertificationCard key={item.number} item={item} />)}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold italic tracking-tight text-[var(--tx)]">Always learning. Always evolving.</p>
          <p className="text-xs tracking-[0.2em] text-[var(--mut)]">
            Creativity <span className="text-[var(--ac)]">×</span> Technology
          </p>
        </div>
      </div>
    </Section>
  );
}
import { useEffect, useRef } from "react";
import { LINKS } from "../../data";
import Typer from "./Typer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Intro() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const terminalRef = useRef(null);
  const cardsRef = useRef(null);

  const glow = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const heading = headingRef.current;
    const description = descriptionRef.current;
    const terminal = terminalRef.current;
    const cards = cardsRef.current;

    if (!section || !intro || !heading || !description || !terminal || !cards) return;

    const mm = gsap.matchMedia();
    mm.add({ all: "all", reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
      if (context.conditions.reduceMotion) return;

      const words = heading.querySelectorAll(".hr-word");
      const cardItems = cards.querySelectorAll(".hr-feature");

      gsap.set(words, { y: 65, opacity: 0, rotateX: -35, transformOrigin: "50% 100%" });
      gsap.set(description, { y: 45, opacity: 0 });
      gsap.set(terminal, { x: 100, opacity: 0, rotateY: -18, transformPerspective: 1000 });
      gsap.set(cardItems, { y: 70, opacity: 0, scale: 0.94, rotateX: 8, transformPerspective: 1000 });

      const introTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: intro,
          start: "top top+=90",
          end: "+=850",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          markers: false,
          invalidateOnRefresh: true,
        },
      });

      introTimeline
        .to(words, { y: 0, opacity: 1, rotateX: 0, stagger: 0.12, duration: 1, ease: "none" })
        .to(description, { y: 0, opacity: 1, duration: 0.7, ease: "none" }, "-=0.35")
        .to(terminal, { x: 0, opacity: 1, rotateY: 0, duration: 1, ease: "none" }, "-=0.5");

      gsap.to(cardItems, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        stagger: 0.18,
        ease: "none",
        scrollTrigger: {
          trigger: cards,
          start: "top 85%",
          end: "bottom 55%",
          scrub: 1,
          markers: false,
          invalidateOnRefresh: true,
        },
      });

      const cleanups = [];
      cardItems.forEach((card) => {
        const move = (e) => {
          if (window.matchMedia("(hover: none)").matches) return;
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, { rotateY: x * 5, rotateX: y * -5, duration: 0.35, ease: "power2.out", transformPerspective: 1000 });
        };
        const reset = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", reset);
        cleanups.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", reset);
        });
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hr-section relative mx-auto max-w-6xl overflow-visible px-12 py-16">
      <div className="hr-glow" aria-hidden="true" />

      {/* INTRO CONTENT */}
      <div ref={introRef} className="relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="hr-eyebrow"><Typer /></p>
          <h2 ref={headingRef} className="hr-h2 mt-7 text-4xl sm:text-5xl lg:text-6xl">
            <span className="hr-word inline-block">I</span>{" "}
            <span className="hr-word inline-block">build</span>{" "}
            <span className="hr-word inline-block"><span className="hr-grad">AI-powered</span></span>{" "}
            <span className="hr-word inline-block">web</span>{" "}
            <span className="hr-word inline-block">apps</span>{" "}
            <span className="hr-word inline-block">that</span>{" "}
            <span className="hr-word inline-block">people</span>{" "}
            <span className="hr-word inline-block">can</span>{" "}
            <span className="hr-word inline-block">actually</span>{" "}
            <span className="hr-word inline-block">use.</span>
          </h2>
          <p ref={descriptionRef} className="hr-description mt-7">
            I’m Shiv Bamzai. I build dashboards, monitoring tools and chatbot interfaces with React and Node.js, and I bring a Communication Design background to every screen.
          </p>
          <div className="hr-action mt-9">
            <a href="#projects" className="btn btn-p">View my work</a>
            <a href="/resume.pdf" download className="btn btn-s">Resume</a>
            <span className="hidden h-6 w-px bg-[var(--line)] sm:block" aria-hidden="true" />
            <a href={`mailto:${LINKS.email}`} className="hr-ln">Email <Arrow /></a>
            <a href={LINKS.li} target="_blank" rel="noopener noreferrer" className="hr-ln">LinkedIn <Arrow /></a>
            <a href={LINKS.gh} target="_blank" rel="noopener noreferrer" className="hr-ln">GitHub <Arrow /></a>
          </div>
        </div>

        {/* RIGHT TERMINAL */}
        <div ref={terminalRef} className="hr-terminal lg:col-span-5">
          <div className="hr-card" onMouseMove={glow}>
            <div className="hr-dots" aria-hidden="true"><i /><i /><i /></div>
            <div className="hr-term relative">
              <div><span className="text-[#a99cff]">$</span> whoami</div>
              <div className="text-[var(--tx)]">Shiv-Bamzai</div>
              <div className="mt-4"><span className="text-[#a99cff]">$</span> role --now</div>
              <div className="text-[var(--tx)]">AI-Engineer @ aitech-labs</div>
              <div className="mt-4"><span className="text-[#a99cff]">$</span> stack</div>
              <div className="text-[var(--tx)]">React, Node, Express, MySQL, Figma, Java<span className="hr-caret" aria-hidden="true" /></div>
            </div>
            <div className="relative mt-7 border-t border-white/10 pt-5">
              <span className="text-[10px] tracking-[.18em] text-white/35">CURRENTLY BUILDING</span>
              <p className="mt-2 text-sm text-white/75">Interfaces that connect design, data and AI.</p>
            </div>
          </div>
        </div>
      </div>

      {/* DESIGN + DEVELOPMENT */}
      <div ref={cardsRef} className="hr-creative">

        <div className="hr-creative-flow">
          <div className="hr-feature hr-creative-item">
            <span className="hr-creative-number">01</span>
            <span className="hr-creative-icon">✳</span>
            <div>
              <h3>Visual Design</h3>
              <p>Graphic design, branding &amp; typography</p>
            </div>
          </div>

          <span className="hr-creative-arrow" aria-hidden="true">→</span>

          <div className="hr-feature hr-creative-item">
            <span className="hr-creative-number">02</span>
            <span className="hr-creative-icon">◈</span>
            <div>
              <h3>UI / UX</h3>
              <p>Layouts, wireframes &amp; user experiences</p>
            </div>
          </div>

          <span className="hr-creative-arrow" aria-hidden="true">→</span>

          <div className="hr-feature hr-creative-item">
            <span className="hr-creative-number">03</span>
            <span className="hr-creative-icon">⌘</span>
            <div>
              <h3>Development</h3>
              <p>React, JavaScript, Node.js &amp; GSAP</p>
            </div>
          </div>
        </div>

        <div className="hr-creative-bottom">
          <span>ONE WORKFLOW.</span>
          <span>FROM FIRST IDEA TO FINAL EXPERIENCE ↗</span>
        </div>
      </div>
    </section>
  );
}


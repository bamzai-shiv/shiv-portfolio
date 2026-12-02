import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Designversion/Navbar";
import Kinetic from "./components/Designversion/Kinetic";
import Hero from "./components/Designversion/Hero";
import About from "./components/Designversion/About";
import Experience from "./components/Designversion/Experience";
import Projects from "./components/Designversion/Projects";
import Skills from "./components/Designversion/Skills";
import Contact from "./components/Designversion/Contact";
import ProHero from "./components/Designversion/ProHero";

export default function App() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) { document.getElementById("loader")?.remove(); return; }
    gsap.registerPlugin(ScrollTrigger);
    const h = document.querySelector("#top h1");
    if (h) h.innerHTML = h.textContent.split(" ").map(w => '<span style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em"><span class="w" style="display:inline-block">' + w + "</span></span>").join(" ");
    const ctx = gsap.context(() => {
      gsap.set(".rise", { transition: "none" });
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      tl.from(".rise", { y: 60, opacity: 0, duration: 1, stagger: .12, clearProps: "all" })
        .from(".w", { yPercent: 115, duration: 1, stagger: .05, ease: "power4.out" }, .25);
      gsap.to(".grid-bg", { y: 120, ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray("main section:not(#top) h2").forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      const cards = gsap.utils.toArray("main section:not(#top) .card");
      gsap.set(cards, { opacity: 0, y: 60, transition: "none" });
      ScrollTrigger.batch(cards, { start: "top 90%", once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .12, ease: "power3.out", clearProps: "all" }) });
      const cnt = { v: 0 }, ln = document.getElementById("ln"), L = document.getElementById("loader");
      gsap.timeline().to(cnt, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => { ln.textContent = Math.round(cnt.v); } }).to(L, { yPercent: -100, duration: .9, ease: "power4.inOut" }).add(() => { tl.play(); L.remove(); }, "-=.35");
      gsap.fromTo(".k1", { xPercent: 0 }, { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".k1", start: "top bottom", end: "bottom top", scrub: .6 } });
      gsap.fromTo(".k2", { xPercent: -35 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".k2", start: "top bottom", end: "bottom top", scrub: .6 } });
      gsap.fromTo(".sw", { opacity: .18 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: ".sw", start: "top 85%", endTrigger: ".sw:last-child", end: "top 45%", scrub: true } });
      ScrollTrigger.create({ onUpdate: s => { const v = gsap.utils.clamp(-8, 8, s.getVelocity() / -120); gsap.to(".k-row", { skewX: v, duration: .3, overwrite: true, onComplete: () => gsap.to(".k-row", { skewX: 0, duration: .6 }) }); } });
    });
    const cur = document.getElementById("cur");
    gsap.set(cur, { x: innerWidth / 2, y: innerHeight / 2 });
    const qx = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }), qy = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
    const mv = e => { qx(e.clientX); qy(e.clientY); const el = e.target.closest && e.target.closest("a,button"); gsap.to(cur, { scale: el ? 1.8 : 1, duration: .25, overwrite: "auto" }); const b = e.target.closest && e.target.closest(".btn"); if (b) { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .3, duration: .3 }); } };
    const lv = e => { const b = e.target.closest && e.target.closest(".btn"); if (b && !b.contains(e.relatedTarget)) gsap.to(b, { x: 0, y: 0, duration: .7, ease: "elastic.out(1,.4)" }); };
    addEventListener("mousemove", mv); addEventListener("mouseout", lv);
    addEventListener("load", ScrollTrigger.refresh);
    return () => { ctx.revert(); removeEventListener("mousemove", mv); removeEventListener("mouseout", lv); removeEventListener("load", ScrollTrigger.refresh); };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    const move = e => { const R = document.documentElement.style; R.setProperty("--gx", e.clientX + "px"); R.setProperty("--gy", e.clientY + "px"); const t = e.target.closest && e.target.closest(".tilt"); if (t && !matchMedia("(prefers-reduced-motion:reduce)").matches) { const b = t.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; t.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`; } const c = e.target.closest && e.target.closest(".card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); };
    const scroll = () => { const h = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty("--p", (h > 0 ? scrollY / h * 100 : 0) + "%"); };
    addEventListener("mousemove", move); const out = e => { const t = e.target.closest && e.target.closest(".tilt"); if (t && !t.contains(e.relatedTarget)) t.style.transform = ""; }; addEventListener("mouseout", out); addEventListener("scroll", scroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("mousemove", move); removeEventListener("mouseout", out); removeEventListener("scroll", scroll); };
  }, []);
  return (
    <>
      <div id="cur" aria-hidden="true" /><div id="loader" aria-hidden="true"><span id="lt">Shiv Bamzai</span><span id="ln">0</span></div>
      <div id="bar" aria-hidden="true" /><div id="glow" aria-hidden="true" />
      <Navbar />
      <main>
        <ProHero/>
        <Hero />
        <Kinetic />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      {/* <footer className="border-t border-[var(--line)] px-5 py-8 text-center text-sm text-[var(--mut)]">© 2026 Shiv Bamzai</footer> */}
    </>
  );
}

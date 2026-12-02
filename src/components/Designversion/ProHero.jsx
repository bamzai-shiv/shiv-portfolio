// import { useState, useEffect, useRef } from "react";
// import gsap from "gsap";
// import Count from "./Count";

// const PHOTO = "/shiva.png";

// const GREETINGS = [
//   "Hello.",       // English
//   "नमस्ते।",      // Hindi
//   "Hola.",        // Spanish
//   "Bonjour.",    // French
//   "Ciao.",        // Italian
//   "Olá.",         // Portuguese
//   "Hallo.",       // German
//   "สวัสดี",       // Thai
//   "안녕하세요.",  // Korean
//   "Merhaba.",    // Turkish
//   "नमस्कार।",     // Marathi
//   "வணக்கம்.",    // Tamil
//   "ਸਤ ਸ੍ਰੀ ਅਕਾਲ।", // Punjabi
//   "Habari.",      // Swahili
//   "Shalom.",      // Hebrew
//   "Hej.",         // Swedish
// ];

// const STATS = [
//   {
//     n: 4,
//     label: "Platforms built",
//     pos: "right-0 top-2 sm:top-4",
//     delay: "0s",
//   },
//   {
//     n: 3,
//     label: "Brands designed for",
//     pos: "left-[-5%] top-[16%]",
//     delay: "-2s",
//   },
//   {
//     n: 4,
//     label: "Certifications",
//     pos: "top-[50%] left-0",
//     delay: "-4s",
//   },
//   {
//     text: "2025",
//     label: "Joined AITech Labs",
//     pos: "top-[60%] right-0",
//     delay: "-1s",
//   },
// ];

// export default function ProHero() {
//   const [hasPhoto, setHasPhoto] = useState(true);

//   const brandRef = useRef(null);
//   const greetingRef = useRef(null);

//   // ==========================================
//   // MULTILINGUAL GREETING ANIMATION
//   // ==========================================

//   useEffect(() => {
//     const element = greetingRef.current;

//     if (!element) return;

//     let currentIndex = 0;
//     let timer;

//     const changeGreeting = () => {
//       currentIndex = (currentIndex + 1) % GREETINGS.length;

//       gsap.to(element, {
//         opacity: 0,
//         y: -12,
//         duration: 0.35,
//         ease: "power2.in",

//         onComplete: () => {
//           element.textContent = GREETINGS[currentIndex];

//           gsap.fromTo(
//             element,
//             {
//               opacity: 0,
//               y: 12,
//             },
//             {
//               opacity: 1,
//               y: 0,
//               duration: 0.5,
//               ease: "power3.out",

//               onComplete: () => {
//                 timer = gsap.delayedCall(2, changeGreeting);
//               },
//             }
//           );
//         },
//       });
//     };

//     // First greeting change after 2 seconds
//     timer = gsap.delayedCall(2, changeGreeting);

//     return () => {
//       timer?.kill();
//       gsap.killTweensOf(element);
//     };
//   }, []);

//   // ==========================================
//   // GSAP NAME SCRAMBLE ANIMATION
//   // ==========================================

//   useEffect(() => {
//     const element = brandRef.current;

//     if (!element) return;

//     const originalText = "Shiv Bamzai";
//     const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
//     const duration = 4000;

//     let animationFrame;
//     let scrambleStarted = false;

//     const scramble = () => {
//       const startTime = performance.now();

//       const animate = (currentTime) => {
//         const progress = Math.min(
//           (currentTime - startTime) / duration,
//           1
//         );

//         const revealed = Math.floor(
//           progress * originalText.length
//         );

//         const scrambledText = originalText
//           .split("")
//           .map((char, index) => {
//             if (char === " ") return " ";

//             if (index < revealed) return char;

//             return characters[
//               Math.floor(Math.random() * characters.length)
//             ];
//           })
//           .join("");

//         const parts = scrambledText.split(" ");

//         element.innerHTML = `
//           <span class="brand-white">${parts[0]}</span>
//           <span class="brand-grad">${parts[1] || ""}</span>
//         `;

//         if (progress < 1) {
//           animationFrame = requestAnimationFrame(animate);
//         } else {
//           element.innerHTML = `
//             <span class="brand-white">Shiv</span>
//             <span class="brand-grad">Bamzai</span>
//           `;
//         }
//       };

//       animationFrame = requestAnimationFrame(animate);
//     };

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         element,
//         {
//           opacity: 0,
//           y: 25,
//         },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1,
//           ease: "power3.out",
//           delay: 0.5,

//           onComplete: () => {
//             if (!scrambleStarted) {
//               scrambleStarted = true;
//               scramble();
//             }
//           },
//         }
//       );
//     });

//     return () => {
//       cancelAnimationFrame(animationFrame);
//       ctx.revert();
//     };
//   }, []);

//   // ==========================================
//   // HERO SECTION
//   // ==========================================

//   return (
//     <section
//       className="relative mx-auto max-w-6xl px-5 pb-8 pt-10 md:pt-16"
//       aria-label="Introduction"
//     >
//       {/* Background Glow */}
//       <div className="ph-glow" aria-hidden="true" />

//       <div className="grid gap-12 md:grid-cols-2">

//         {/* LEFT SIDE - INTRODUCTION */}

//         <div className="pt-12">
//           <h1 className="rise leading-tight tracking-tight">

//             {/* Animated Greeting */}
//             <span
//               ref={greetingRef}
//               className="block text-3xl font-light sm:text-5xl"
//             >
//               Hello.
//             </span>

//             {/* Main Heading */}
//             <span className="mt-2 block text-4xl font-bold italic sm:text-6xl">
//               Design meets Intelligence.
//             </span>

//           </h1>

//           {/* Description */}
//           <p className="rise mt-6 max-w-md text-lg leading-relaxed text-[var(--mut)]">
//             From dashboards to AI-powered tools, I turn ideas into
//             scalable, user-focused products.
//           </p>

//           {/* Buttons */}
//           <div className="rise mt-8 flex flex-wrap gap-4">
//             {/* Add buttons here if required */}
//           </div>
//         </div>

//         {/* RIGHT SIDE - PROFILE IMAGE */}

//         <div className="rise relative z-20 mx-auto aspect-square w-full max-w-md">

//           {/* Circle Background */}
//           <div className="ph-circle absolute inset-6 rounded-full" />

//           {/* Profile Image */}
//           {hasPhoto ? (
//             <img
//               src={PHOTO}
//               alt="Shiv Bamzai"
//               onError={() => setHasPhoto(false)}
//               className="profile-image"
//             />
//           ) : (
//             <div
//               className="absolute inset-0 grid place-items-center text-8xl font-bold tracking-tighter text-white/80"
//               aria-hidden="true"
//             >
//               SB
//             </div>
//           )}

//           {/* FLOATING STATS */}

//           {STATS.map((s) => (
//             <div
//               key={s.label}
//               className={"absolute " + s.pos}
//             >
//               <div
//                 className="glass float"
//                 style={{
//                   animationDelay: s.delay,
//                 }}
//               >
//                 <p className="text-3xl font-light sm:text-4xl">
//                   {s.text ?? (
//                     <>
//                       <Count to={s.n} />+
//                     </>
//                   )}
//                 </p>

//                 <p className="mt-1 text-xs text-white/70 sm:text-sm">
//                   {s.label}
//                 </p>
//               </div>
//             </div>
//           ))}

//         </div>
//       </div>

//       {/* BRAND NAME - SCRAMBLE ANIMATION */}

//       <div className="relative z-30 -mt-28 -ml-24">
//         <p
//           ref={brandRef}
//           className="brand-word rise"
//           aria-label="Shiv Bamzai"
//         >
//           <span className="brand-white">Shiv</span>
//           <span className="brand-grad">Bamzai</span>
//         </p>
//       </div>

//     </section>
//   );
// }






import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Count from "./Count";

const PHOTO = "/shiva.png";

const GREETINGS = [
  "\"Hello.\"",
  "\"नमस्ते\"।",
  "\"Hola\".",
  "\"Bonjour\".",
  "\"Ciao\".",
  "\"Olá\".",
  "\"Hallo\".",
  "\"สวัสดี",
  "\"안녕하세요\".",
  "\"Merhaba\".",
  "\"नमस्कार\"।",
  "\"வணக்கம்\".",
  "\"ਸਤ ਸ੍ਰੀ ਅਕਾਲ\"।",
  "\"Habari\".",
  "\"Shalom\".",
  "\"Hej\".",
];

const STATS = [
  {
    n: 4,
    label: "Platforms built",
    pos: "right-0 top-[5%]",
    delay: "0s",
  },
  {
    n: 3,
    label: "Brands designed for",
    pos: "left-[-2%] top-[23%]",
    delay: "-2s",
  },
  {
    n: 4,
    label: "Certifications",
    pos: "left-[1%] bottom-[17%]",
    delay: "-4s",
  },
  {
    text: "2025",
    label: "Joined AI Tech Labs",
    pos: "right-[-1%] bottom-[12%]",
    delay: "-1s",
  },
];

export default function ProHero() {
  const [hasPhoto, setHasPhoto] = useState(true);

  const heroRef = useRef(null);
  const brandRef = useRef(null);
  const greetingRef = useRef(null);
  const introRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef([]);

  // MULTILINGUAL GREETING
  useEffect(() => {
    const element = greetingRef.current;
    if (!element) return;

    let currentIndex = 0;
    let timer;

    const changeGreeting = () => {
      currentIndex = (currentIndex + 1) % GREETINGS.length;

      gsap.to(element, {
        opacity: 0,
        y: -10,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          element.textContent = GREETINGS[currentIndex];

          gsap.fromTo(
            element,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              onComplete: () => {
                timer = gsap.delayedCall(2, changeGreeting);
              },
            }
          );
        },
      });
    };

    timer = gsap.delayedCall(2, changeGreeting);

    return () => {
      timer?.kill();
      gsap.killTweensOf(element);
    };
  }, []);

  // NAME SCRAMBLE
  useEffect(() => {
    const element = brandRef.current;
    if (!element) return;

    const originalText = "Shiv Bamzai";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
    const duration = 3500;

    let animationFrame;
    let scrambleStarted = false;

    const scramble = () => {
      const startTime = performance.now();

      const animate = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const revealed = Math.floor(
          progress * originalText.length
        );

        const scrambledText = originalText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < revealed) return char;

            return characters[
              Math.floor(Math.random() * characters.length)
            ];
          })
          .join("");

        const [first, last] = scrambledText.split(" ");

        element.innerHTML = `
          <span class="brand-white">${first}</span>
          <span class="brand-grad">${last || ""}</span>
        `;

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          element.innerHTML = `
            <span class="brand-white">Shiv</span>
            <span class="brand-grad">Bamzai</span>
          `;
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.8,
          onComplete: () => {
            if (!scrambleStarted) {
              scrambleStarted = true;
              scramble();
            }
          },
        }
      );
    }, heroRef);

    return () => {
      cancelAnimationFrame(animationFrame);
      ctx.revert();
    };
  }, []);

  // HERO ENTRANCE ANIMATIONS
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          ".hero-heading-line",
          { y: 55, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
          },
          "-=0.3"
        )
        .fromTo(
          ".hero-description",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.45"
        )
        .fromTo(
          imageRef.current,
          { scale: 0.92, opacity: 0, y: 30 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.7"
        )
        .fromTo(
          statsRef.current.filter(Boolean),
          { y: 20, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.12,
          },
          "-=0.45"
        );

      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 45,
        ease: "none",
        repeat: -1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="hr-section relative mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col justify-between overflow-visible px-4 py-16 md:px-10 lg:px-12"    >
      {/* BACKGROUND DECORATION */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#7566ff]/[0.09] blur-[130px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#398bff]/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      {/* TOP TWO-COLUMN GRID */}
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        {/* LEFT SIDE */}
        <div ref={introRef} className="relative z-20 order-2 lg:order-1">
          {/* Heading */}
          <h1 className="leading-[0.95] tracking-[-0.065em]">
            {/* Greeting */}
            <span
              ref={greetingRef}
              className="hero-heading-line mb-3 block min-h-[1.1em] text-2xl font-medium tracking-[-0.04em] text-[#a99cff] sm:text-3xl lg:text-4xl"
            >
              Hello.
            </span>

            {/* Main heading */}
            <span className="hero-heading-line block text-4xl font-semibold text-white sm:text-5xl md:text-6xl xl:text-[4.5rem]">
              Design meets
            </span>

            <span className="hero-heading-line mt-1 block text-4xl font-semibold text-white/30 sm:text-5xl md:text-6xl xl:text-[4.5rem]">
              Intelligence<span className="text-[#a99cff]">.</span>
            </span>
          </h1>

          {/* Description */}
          <p className="hero-description mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-[15px]">
            From dashboards to AI-powered tools, I turn ideas into
            scalable, user-focused digital products through thoughtful
            design and engineering.
          </p>

          {/* Specialties */}
          <div className="hero-description mt-5 flex flex-wrap gap-2">
            {["Frontend Development", "UI/UX Design", "AI Applications"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.12em] text-white/50 transition-colors duration-300 hover:border-[#a99cff]/50 hover:text-white"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* RIGHT SIDE - PROFILE */}
        <div
          ref={imageRef}
          className="relative order-1 mx-auto aspect-square w-full max-w-[360px] xl:max-w-[390px] lg:order-2"
        >
          {/* Decorative circles */}
          <div className="hero-orbit pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#9585ff]/20" />

          <div className="pointer-events-none absolute inset-8 rounded-full border border-white/[0.08]" />

          <div className="absolute inset-12 rounded-full bg-gradient-to-br from-[#8f7cff]/20 via-[#4169d8]/10 to-transparent blur-3xl" />

          {/* Main circle */}
          <div className="absolute inset-9 overflow-hidden rounded-full border border-white/[0.12] bg-gradient-to-br from-[#25213c] via-[#15151d] to-[#101114] shadow-[0_30px_100px_rgba(0,0,0,0.4)]">
            {hasPhoto ? (
              <img
                src={PHOTO}
                alt="Shiv Bamzai"
                onError={() => setHasPhoto(false)}
                className="profile-image absolute inset-0 h-full w-full object-cover object-top"
              />
            ) : (
              <div
                className="grid h-full w-full place-items-center text-7xl font-bold tracking-[-0.08em] text-white/80"
                aria-hidden="true"
              >
                SB
              </div>
            )}
          </div>

          {/* Floating stats */}
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              ref={(el) => {
                statsRef.current[index] = el;
              }}
              className={`absolute z-20 ${stat.pos}`}
            >
              <div
                className="glass float rounded-2xl border border-white/[0.12] bg-[#17171b]/75 px-3.5 py-2.5 shadow-[0_15px_45px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#a99cff]/40 sm:px-4 sm:py-3"
                style={{ animationDelay: stat.delay }}
              >
                <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {stat.text ?? (
                    <>
                      <Count to={stat.n} />+
                    </>
                  )}
                </p>

                <p className="mt-0.5 text-[10px] text-white/50 sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL-WIDTH BRAND NAME DIV (PINNED TO BOTTOM OF VIEWPORT) */}
      <div className="relative z-30 w-full">
        <p
          ref={brandRef}
          className="brand-word text-5xl font-bold tracking-[-0.075em] sm:text-6xl md:text-7xl xl:text-[9rem]"
          aria-label="Shiv Bamzai"
        > 
          <span className="brand-white">Shiv</span>{" "}
          <span className="brand-grad">Bamzai</span>
        </p>
      </div>
    </section>
  );
}




// import { useState, useEffect, useRef } from "react";
// import gsap from "gsap";
// import Count from "./Count";

// const PHOTO = "/shiva.png";

// const GREETINGS = [
//   "Hello.",
//   "नमस्ते।",
//   "Hola.",
//   "Bonjour.",
//   "Ciao.",
//   "Olá.",
//   "Hallo.",
//   "สวัสดี",
//   "안녕하세요.",
//   "Merhaba.",
//   "नमस्कार।",
//   "வணக்கம்.",
//   "ਸਤ ਸ੍ਰੀ ਅਕਾਲ।",
//   "Habari.",
//   "Shalom.",
//   "Hej.",
// ];

// const STATS = [
//   {
//     n: 4,
//     label: "Platforms built",
//     pos: "right-0 top-[5%]",
//     delay: "0s",
//   },
//   {
//     n: 3,
//     label: "Brands designed for",
//     pos: "left-[-2%] top-[23%]",
//     delay: "-2s",
//   },
//   {
//     n: 4,
//     label: "Certifications",
//     pos: "left-[1%] bottom-[17%]",
//     delay: "-4s",
//   },
//   {
//     text: "2025",
//     label: "Joined AI Tech Labs",
//     pos: "right-[-1%] bottom-[12%]",
//     delay: "-1s",
//   },
// ];

// export default function ProHero() {
//   const [hasPhoto, setHasPhoto] = useState(true);

//   const heroRef = useRef(null);
//   const brandRef = useRef(null);
//   const greetingRef = useRef(null);
//   const introRef = useRef(null);
//   const imageRef = useRef(null);
//   const statsRef = useRef([]);

//   // MULTILINGUAL GREETING
//   useEffect(() => {
//     const element = greetingRef.current;
//     if (!element) return;

//     let currentIndex = 0;
//     let timer;

//     const changeGreeting = () => {
//       currentIndex = (currentIndex + 1) % GREETINGS.length;

//       gsap.to(element, {
//         opacity: 0,
//         y: -10,
//         duration: 0.3,
//         ease: "power2.in",
//         onComplete: () => {
//           element.textContent = GREETINGS[currentIndex];

//           gsap.fromTo(
//             element,
//             { opacity: 0, y: 10 },
//             {
//               opacity: 1,
//               y: 0,
//               duration: 0.45,
//               ease: "power3.out",
//               onComplete: () => {
//                 timer = gsap.delayedCall(2, changeGreeting);
//               },
//             }
//           );
//         },
//       });
//     };

//     timer = gsap.delayedCall(2, changeGreeting);

//     return () => {
//       timer?.kill();
//       gsap.killTweensOf(element);
//     };
//   }, []);

//   // NAME SCRAMBLE
//   useEffect(() => {
//     const element = brandRef.current;
//     if (!element) return;

//     const originalText = "Shiv Bamzai";
//     const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
//     const duration = 3500;

//     let animationFrame;
//     let scrambleStarted = false;

//     const scramble = () => {
//       const startTime = performance.now();

//       const animate = (currentTime) => {
//         const progress = Math.min(
//           (currentTime - startTime) / duration,
//           1
//         );

//         const revealed = Math.floor(
//           progress * originalText.length
//         );

//         const scrambledText = originalText
//           .split("")
//           .map((char, index) => {
//             if (char === " ") return " ";
//             if (index < revealed) return char;

//             return characters[
//               Math.floor(Math.random() * characters.length)
//             ];
//           })
//           .join("");

//         const [first, last] = scrambledText.split(" ");

//         element.innerHTML = `
//           <span class="brand-white">${first}</span>
//           <span class="brand-grad">${last || ""}</span>
//         `;

//         if (progress < 1) {
//           animationFrame = requestAnimationFrame(animate);
//         } else {
//           element.innerHTML = `
//             <span class="brand-white">Shiv</span>
//             <span class="brand-grad">Bamzai</span>
//           `;
//         }
//       };

//       animationFrame = requestAnimationFrame(animate);
//     };

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         element,
//         { opacity: 0, y: 25 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1,
//           ease: "power3.out",
//           delay: 0.8,
//           onComplete: () => {
//             if (!scrambleStarted) {
//               scrambleStarted = true;
//               scramble();
//             }
//           },
//         }
//       );
//     }, heroRef);

//     return () => {
//       cancelAnimationFrame(animationFrame);
//       ctx.revert();
//     };
//   }, []);

//   // HERO ENTRANCE ANIMATIONS
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const reducedMotion = window.matchMedia(
//         "(prefers-reduced-motion: reduce)"
//       ).matches;

//       if (reducedMotion) return;

//       const tl = gsap.timeline({
//         defaults: { ease: "power3.out" },
//       });

//       tl.fromTo(
//         ".hero-eyebrow",
//         { y: 20, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.7 }
//       )
//         .fromTo(
//           ".hero-heading-line",
//           { y: 55, opacity: 0 },
//           {
//             y: 0,
//             opacity: 1,
//             duration: 0.9,
//             stagger: 0.12,
//           },
//           "-=0.3"
//         )
//         .fromTo(
//           ".hero-description",
//           { y: 25, opacity: 0 },
//           { y: 0, opacity: 1, duration: 0.8 },
//           "-=0.45"
//         )
//         .fromTo(
//           imageRef.current,
//           { scale: 0.92, opacity: 0, y: 30 },
//           {
//             scale: 1,
//             opacity: 1,
//             y: 0,
//             duration: 1,
//             ease: "power3.out",
//           },
//           "-=0.7"
//         )
//         .fromTo(
//           statsRef.current.filter(Boolean),
//           { y: 20, opacity: 0, scale: 0.95 },
//           {
//             y: 0,
//             opacity: 1,
//             scale: 1,
//             duration: 0.65,
//             stagger: 0.12,
//           },
//           "-=0.45"
//         );

//       gsap.to(".hero-orbit", {
//         rotate: 360,
//         duration: 45,
//         ease: "none",
//         repeat: -1,
//       });
//     }, heroRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={heroRef}
//       id="home"
//       className="hr-section relative mx-auto max-w-6xl overflow-visible px-1.5-16 md:px-10 md:py-24 lg:px-12 lg:py-28"
//     >
//       {/* BACKGROUND DECORATION */}
//       <div
//         className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#7566ff]/[0.09] blur-[130px]"
//         aria-hidden="true"
//       />

//       <div
//         className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#398bff]/[0.07] blur-[120px]"
//         aria-hidden="true"
//       />

//       <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

//         {/* LEFT SIDE */}
//         <div ref={introRef} className="relative z-20 order-2 lg:order-1">

//           {/* Heading */}
//           <h1 className="leading-[0.95] tracking-[-0.065em]">

//             {/* Greeting */}
//             <span
//               ref={greetingRef}
//               className="hero-heading-line mb-5 block min-h-[1.1em] text-3xl font-medium tracking-[-0.04em] text-[#a99cff] sm:text-5xl"
//             >
//               Hello.
//             </span>

//             {/* Main heading */}
//             <span className="hero-heading-line block text-5xl font-semibold text-white sm:text-6xl md:text-7xl xl:text-[5.7rem]">
//               Design meets
//             </span>

//             <span className="hero-heading-line mt-2 block text-5xl font-semibold text-white/30 sm:text-6xl md:text-7xl xl:text-[5.7rem]">
//               Intelligence<span className="text-[#a99cff]">.</span>
//             </span>
//           </h1>

//           {/* Description */}
//           <p className="hero-description mt-8 max-w-lg text-sm leading-8 text-white/50 sm:text-base">
//             From dashboards to AI-powered tools, I turn ideas into
//             scalable, user-focused digital products through thoughtful
//             design and engineering.
//           </p>

//           {/* Specialties */}
//           <div className="hero-description mt-8 flex flex-wrap gap-2">
//             {["Frontend Development", "UI/UX Design", "AI Applications"].map(
//               (item) => (
//                 <span
//                   key={item}
//                   className="rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2 text-[10px] uppercase tracking-[0.12em] text-white/50 transition-colors duration-300 hover:border-[#a99cff]/50 hover:text-white"
//                 >
//                   {item}
//                 </span>
//               )
//             )}
//           </div>

//           {/* Brand name */}
//           <div className="relative z-30 mt-12 md:mt-16">
//             <p
//               ref={brandRef}
//               className="brand-word text-5xl font-bold tracking-[-0.075em] sm:text-6xl md:text-7xl xl:text-8xl"
//               aria-label="Shiv Bamzai"
//             >
//               <span className="brand-white">Shiv</span>{" "}
//               <span className="brand-grad">Bamzai</span>
//             </p>

//             <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/30">
//               Building ideas into experiences.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT SIDE - PROFILE */}
//         <div
//           ref={imageRef}
//           className="relative order-1 mx-auto aspect-square w-full max-w-[430px] lg:order-2"
//         >
//           {/* Decorative circles */}
//           <div className="hero-orbit pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#9585ff]/20" />

//           <div className="pointer-events-none absolute inset-9 rounded-full border border-white/[0.08]" />

//           <div className="absolute inset-14 rounded-full bg-gradient-to-br from-[#8f7cff]/20 via-[#4169d8]/10 to-transparent blur-3xl" />

//           {/* Main circle */}
//           <div className="absolute inset-10 overflow-hidden rounded-full border border-white/[0.12] bg-gradient-to-br from-[#25213c] via-[#15151d] to-[#101114] shadow-[0_30px_100px_rgba(0,0,0,0.4)]">
//             {hasPhoto ? (
//               <img
//                 src={PHOTO}
//                 alt="Shiv Bamzai"
//                 onError={() => setHasPhoto(false)}
//                 className="profile-image absolute inset-0 h-full w-full object-cover object-top"
//               />
//             ) : (
//               <div
//                 className="grid h-full w-full place-items-center text-8xl font-bold tracking-[-0.08em] text-white/80"
//                 aria-hidden="true"
//               >
//                 SB
//               </div>
//             )}
//           </div>

//           {/* Floating stats */}
//           {STATS.map((stat, index) => (
//             <div
//               key={stat.label}
//               ref={(el) => {
//                 statsRef.current[index] = el;
//               }}
//               className={`absolute z-20 ${stat.pos}`}
//             >
//               <div
//                 className="glass float rounded-2xl border border-white/[0.12] bg-[#17171b]/75 px-4 py-3 shadow-[0_15px_45px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#a99cff]/40 sm:px-5 sm:py-4"
//                 style={{ animationDelay: stat.delay }}
//               >
//                 <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
//                   {stat.text ?? (
//                     <>
//                       <Count to={stat.n} />+
//                     </>
//                   )}
//                 </p>

//                 <p className="mt-1 text-[10px] text-white/50 sm:text-xs">
//                   {stat.label}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState, useEffect } from "react";

export default function Typer() {
  const W = ["AI Engineer", "UI Designer", "React Developer"];
  const [t, setT] = useState(W[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let w = 0, c = W[0].length, del = true, id;
    const tick = () => {
      c += del ? -1 : 1; setT(W[w].slice(0, c));
      let d = del ? 40 : 80;
      if (!del && c === W[w].length) { del = true; d = 1600; }
      else if (del && c === 0) { del = false; w = (w + 1) % W.length; d = 250; }
      id = setTimeout(tick, d);
    };
    id = setTimeout(tick, 1800);
    return () => clearTimeout(id);
  }, []);
  return <span>{t}<span className="caret" aria-hidden="true">|</span></span>;
}

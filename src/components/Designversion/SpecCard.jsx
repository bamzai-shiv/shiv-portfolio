import { useState } from "react";

export default function SpecCard() {
  const [mode, setMode] = useState("design");
  const bars = [38, 52, 44, 66, 58, 72, 49];
  return (
    <div className="card rounded-2xl p-5">
      <div className="mb-4 flex gap-2" role="tablist">
        {["design", "code"].map(m => (
          <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
            className={"rounded-md px-3 py-1.5 text-sm capitalize " + (mode === m ? "bg-[var(--ac)] text-[var(--on)]" : "border border-[var(--line)] text-[var(--mut)]")}>{m}</button>
        ))}
      </div>
      {mode === "design" ? (
        <div className="rounded-xl border border-[var(--line)] p-4" style={{ background: "var(--bg)" }}>
          <p className="text-sm text-[var(--mut)]">Average speed</p>
          <p className="mt-1 text-4xl font-semibold">42 <span className="text-lg font-normal text-[var(--mut)]">km/h</span></p>
          <div className="mt-5 flex h-20 items-end gap-2" aria-hidden="true">
            {bars.map((b, i) => <div key={i} className="grow flex-1 rounded-t" style={{ height: b + "%", background: "var(--ac)", opacity: i === 5 ? 1 : .45, animationDelay: .4 + i * .08 + "s" }} />)}
          </div>
        </div>
      ) : (
        <pre className="overflow-x-auto rounded-xl border border-[var(--line)] p-4 font-mono text-[13px] leading-6 text-[var(--mut)]" style={{ background: "var(--bg)" }}>{`<StatCard
  label="Average speed"
  value={avgSpeed}
  unit="km/h"
>
  <BarChart data={hourly}
    highlight={peakHour} />
</StatCard>`}</pre>
      )}
      <p className="mt-4 text-sm text-[var(--mut)]">Same component, seen as a designer and as an engineer.</p>
    </div>
  );
}

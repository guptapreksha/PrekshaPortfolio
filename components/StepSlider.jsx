"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Target, PenTool, Network, Globe, Smartphone, Layers, Server, Database, CreditCard,
  CircleCheck, GitCommitHorizontal, RefreshCw, Gauge, CloudUpload, Package, Activity, Code2,
} from "lucide-react";

// step.icon in data/content.js names one of these
const icons = {
  Target, PenTool, Network, Globe, Smartphone, Layers, Server, Database, CreditCard,
  CircleCheck, GitCommitHorizontal, RefreshCw, Gauge, CloudUpload, Package, Activity,
};

// One-row horizontal slider for the Process steps.
// Scrolls with arrows, swipe, trackpad or Shift+wheel; cards snap into place.
export default function StepSlider({ steps }) {
  const track = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);

  const update = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const slide = (dir) => {
    const el = track.current;
    const card = el?.querySelector(".step");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 16;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="step-slider">
      <div className={`steps${atStart ? "" : " fade-l"}${atEnd ? "" : " fade-r"}`} ref={track} onScroll={update} tabIndex={0} aria-label="Process steps">
        {steps.map((s, i) => {
          const Icon = icons[s.icon] || Code2;
          return (
            <div className="step" key={s.title}>
              <div className="step-node">
                <Icon size={24} strokeWidth={1.8} />
                <span className="step-badge">{i + 1}</span>
              </div>
              <div className="step-card">
                <h3>{s.title}</h3>
                <small>{s.subtitle}</small>
                <p>{s.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="slider-controls">
        <div className="slider-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
        </div>
        <button type="button" className="icon-btn slider-btn" onClick={() => slide(-1)} disabled={atStart} aria-label="Previous step"><ArrowLeft size={18} /></button>
        <button type="button" className="icon-btn slider-btn" onClick={() => slide(1)} disabled={atEnd} aria-label="Next step"><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

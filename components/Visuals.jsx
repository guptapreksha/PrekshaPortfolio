// Pure-CSS mock screens used as project visuals. Replace with real screenshots anytime.
export default function Visual({ type }) {
  const bars = [40, 62, 48, 80, 58, 92, 70];
  return (
    <div className={`p-visual v-${type}`}>
      <div className="mock">
        {type === "pets" && (<>
          <div className="m-row"><div className="m-av" /><div className="m-line" /><div className="m-line s" /></div>
          <div className="m-img" />
          <div className="m-grid"><div className="m-img" /><div className="m-img" /></div>
          <div className="m-pill">Book consultation</div>
        </>)}
        {type === "shop" && (<>
          <div className="m-row"><div className="m-line d" /><div className="m-line s d" /></div>
          <div className="m-bars">{bars.map((h, i) => <i key={i} style={{ height: h + "%" }} />)}</div>
          <div className="m-row"><div className="m-line" /><div className="m-line s" /></div>
          <div className="m-pill">Checkout · Stripe</div>
        </>)}
        {type === "villa" && (<>
          <div className="m-img" style={{ height: 120 }} />
          <div className="m-row"><div className="m-line d" /><div className="m-line s" /></div>
          <div className="m-grid"><div className="m-img" /><div className="m-img" /></div>
          <div className="m-pill">Check availability</div>
        </>)}
        {type === "speed" && (<>
          <div className="m-row"><div className="m-line d" /><div className="m-line s" /></div>
          <div className="m-gauges">
            {/* real results from the resume: ~30% faster page loads, ~25% more organic traffic */}
            {[["~30%", "Faster loads", 70], ["+25%", "Organic traffic", 60]].map(([v, label, fill]) => (
              <div key={label} className="m-gauge" style={{ "--v": fill }}><b>{v}</b><small>{label}</small></div>
            ))}
          </div>
          <div className="m-grid"><div className="m-img" /><div className="m-img" /></div>
          <div className="m-pill">Next.js revamp</div>
        </>)}
        {type === "psychic" && (<>
          <div className="m-row"><div className="m-av" /><div className="m-line" /><div className="m-line s" /></div>
          <div className="m-img m-moon" />
          <div className="m-cards">{["Email", "Phone", "Live chat"].map((t) => <span key={t}>{t}</span>)}</div>
          <div className="m-pill">Book a reading</div>
        </>)}
        {type === "music" && (<>
          <div className="m-img" style={{ height: 110 }} />
          <div className="m-wave">{Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ height: 20 + ((i * 37) % 50), animationDelay: i * 0.07 + "s" }} />)}</div>
          <div className="m-row"><div className="m-av" /><div className="m-line" /></div>
        </>)}
      </div>
    </div>
  );
}

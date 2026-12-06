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
        {type === "music" && (<>
          <div className="m-img" style={{ height: 110 }} />
          <div className="m-wave">{Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ height: 20 + ((i * 37) % 50), animationDelay: i * 0.07 + "s" }} />)}</div>
          <div className="m-row"><div className="m-av" /><div className="m-line" /></div>
        </>)}
      </div>
    </div>
  );
}

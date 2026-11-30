/** Fixed backdrop, 3D canvas, loading status, tooltip and projected hotspot labels. */
export default function Chrome() {
  return (
    <>
      <div className="backdrop" aria-hidden="true"></div>
      <canvas id="stage" aria-label="3D anatomy figure. Drag to turn it." role="img"></canvas>
      <div className="stage-status" role="status">
        <span>Loading anatomy</span>
        <span className="stage-status__bar"><i></i></span>
        <span className="stage-status__pct">0%</span>
      </div>
      <div className="tip" aria-hidden="true"></div>
      {/* Muscle and vessel callouts on the Face & Scalp head model (filled by the runtime) */}
      <div className="mlabels" aria-hidden="true" hidden></div>
      <div className="hotspots" hidden>
        <button type="button" className="hs" data-zone="neck"><span className="hs__dot"></span><span className="hs__label">Neck &amp; spine</span></button>
        <button type="button" className="hs" data-zone="shoulder"><span className="hs__dot"></span><span className="hs__label">Shoulder</span></button>
        <button type="button" className="hs" data-zone="back"><span className="hs__dot"></span><span className="hs__label">Lower back</span></button>
        <button type="button" className="hs" data-zone="knee"><span className="hs__dot"></span><span className="hs__label">Knee &amp; Achilles</span></button>
        <button type="button" className="hs" data-zone="hip"><span className="hs__dot"></span><span className="hs__label">Hip &amp; groin</span></button>
        <button type="button" className="hs" data-zone="ankle"><span className="hs__dot"></span><span className="hs__label">Ankle &amp; foot</span></button>
        <button type="button" className="hs" data-zone="hand"><span className="hs__dot"></span><span className="hs__label">Hand &amp; wrist</span></button>
      </div>
    </>
  );
}

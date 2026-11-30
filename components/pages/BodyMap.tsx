import LayerToggles from '../LayerToggles';

export default function BodyMap() {
  return (
    <section className="page" data-page="body-map" data-title="Body map | APSI" aria-labelledby="h-bm" hidden>
      <div className="bm" data-stage>
        <div className="bm__stage">
          <div className="pe bm__intro">
            <h1 className="h1" id="h-bm" tabIndex={-1}><span className="ln"><span>Where does</span></span><span className="ln ln--red"><span>it hurt?</span></span></h1>
            <p className="lead" data-in style={{ marginTop: '16px' }}>Tap an area, or a label on the figure. The model turns to that part and lights it. Every area starts with an assessment.</p>
          </div>
          <div className="bm__controls pe" data-in>
            <LayerToggles />
            <button type="button" className="btn btn--sm" data-reset><svg className="i" aria-hidden="true"><use href="#i-reset"/></svg>Whole body</button>
          </div>
        </div>
        <aside className="bm__panel" data-lenis-prevent aria-label="Body areas">
          <div className="ztabs" role="tablist" aria-label="Body areas"></div>
          <div className="zd" role="tabpanel" id="zd" tabIndex={0} aria-live="polite"></div>
        </aside>
      </div>
      <section className="solid sec" aria-labelledby="h-flags">
        <div className="wrap">
          <h2 className="h2" id="h-flags" data-reveal>See a doctor first if…</h2>
          <p className="lead" data-reveal style={{ marginTop: '18px' }}>Most muscle and joint pain is safe to treat with physiotherapy. We screen for these signs at every assessment.</p>
          <div className="flags">
            <div className="flag" data-reveal><p>Numbness around the groin or buttocks, or new bladder or bowel changes</p><b>Go to an emergency department now.</b></div>
            <div className="flag" data-reveal><p>Pain with fever, unexplained weight loss or a history of cancer</p><b>See your doctor before starting treatment.</b></div>
            <div className="flag" data-reveal><p>Pain that is severe at night and not eased by any position</p><b>Get a medical opinion.</b></div>
            <div className="flag" data-reveal><p>A fall, collision or crack, and now you can’t bear weight</p><b>Get an X-ray first to rule out a fracture.</b></div>
          </div>
        </div>
      </section>
    </section>
  );
}

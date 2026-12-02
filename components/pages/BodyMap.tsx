import LayerToggles from '../LayerToggles';

export default function BodyMap() {
  return (
    <section className="page" data-page="body-map" data-title="Body map | APSI" aria-labelledby="h-bm" hidden>
      <div className="bm" data-stage>
        <div className="bm__stage">
          <div className="pe bm__intro">
            <h1 className="h1" id="h-bm" tabIndex={-1}>Where does it hurt?</h1>
            <p className="lead" data-in style={{ marginTop: '16px' }}>Tap an area, or a label on the figure. The model turns to that part and lights it.</p>
          </div>
          <div className="bm__controls pe" data-in>
            <LayerToggles />
            <button type="button" className="btn btn--sm" data-reset><svg className="i" aria-hidden="true"><use href="#i-reset"/></svg>Whole body</button>
          </div>
        </div>
        <aside className="bm__panel" aria-label="Body areas">
          <div className="ztabs" role="tablist" aria-label="Body areas"></div>
          <div className="zd" role="tabpanel" id="zd" tabIndex={0} aria-live="polite"></div>
        </aside>
      </div>
      <section className="solid sec" aria-labelledby="h-flags">
        <div className="wrap redflags">
          <div>
            <h2 className="h2" id="h-flags">See a doctor first if…</h2>
            <p className="lead">Most muscle and joint pain is safe to treat with physiotherapy. We screen for these signs at every assessment.</p>
          </div>
          <div className="flags">
            <p className="flags__head" aria-hidden="true"><span>If you notice</span><span>What to do</span></p>
            <dl>
              <div className="flag flag--urgent"><dt>Numbness around the groin or buttocks, or new bladder or bowel changes</dt><dd>Go to an emergency department now.</dd></div>
              <div className="flag"><dt>Pain with fever, unexplained weight loss or a history of cancer</dt><dd>See your doctor before starting treatment.</dd></div>
              <div className="flag"><dt>Pain that is severe at night and not eased by any position</dt><dd>Get a medical opinion.</dd></div>
              <div className="flag"><dt>A fall, collision or crack, and now you can’t bear weight</dt><dd>Get an X-ray first to rule out a fracture.</dd></div>
            </dl>
          </div>
        </div>
      </section>
    </section>
  );
}

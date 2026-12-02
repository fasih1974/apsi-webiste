export default function Recovery() {
  return (
    <section className="page" data-page="recovery" data-title="Recovery | APSI" aria-labelledby="h-rec" hidden>
      <div className="phero">
        <div className="wrap phero__grid">
          <div className="phero__copy">
            <h1 className="h1" id="h-rec" tabIndex={-1}>Recovery, stage by stage</h1>
            <p className="lead" data-in>Three stages, each with its own goal and a test to pass before the next. Return is decided by tests, not dates, and your timings are set at assessment.</p>
          </div>
          <div className="phero__img" data-in><img src="/assets/img/stock/dumbbells.jpg" alt="Rehab with dumbbells" width={1280} height={853} decoding="async" /></div>
        </div>
      </div>
      <section className="solid sec" aria-labelledby="h-stages">
        <div className="wrap">
          <h2 className="h2" id="h-stages">Settle. Rebuild. Return.</h2>
          <div className="stages">
            <article className="scard">
              <div className="scard__img"><img src="/assets/img/stock/leg-exam.jpg" alt="Clinician examining a man’s leg" loading="lazy" decoding="async" /></div>
              <div className="scard__bar"><i></i></div>
              <div className="scard__body">
                <div className="scard__top"><h3 className="h3d"><span className="scard__n">1</span>Settle</h3><span className="scard__when">Days 1 to 7</span></div>
                <p>Protect the area, calm pain and swelling, and keep moving what you can.<a className="cite" data-ref="dubois2020">[20]</a></p>
                <p className="scard__exit"><b>Move on when</b>Walking and daily tasks don’t cause a pain flare.</p>
              </div>
            </article>
            <article className="scard">
              <div className="scard__img"><img src="/assets/img/stock/mat-stretch.jpg" alt="Stretching a leg on a mat" loading="lazy" decoding="async" /></div>
              <div className="scard__bar"><i></i></div>
              <div className="scard__body">
                <div className="scard__top"><h3 className="h3d"><span className="scard__n">2</span>Rebuild</h3><span className="scard__when">Weeks 1 to 6</span></div>
                <p>Progressive strength and range work, with hands-on treatment to keep the tissue moving.<a className="cite" data-ref="malliaras2013">[14]</a></p>
                <p className="scard__exit"><b>Move on when</b>Strength is within about 90% of the other side.</p>
              </div>
            </article>
            <article className="scard">
              <div className="scard__img"><img src="/assets/img/stock/blocks.jpg" alt="Sprinter pushing off the blocks" loading="lazy" decoding="async" /></div>
              <div className="scard__bar"><i></i></div>
              <div className="scard__body">
                <div className="scard__top"><h3 className="h3d"><span className="scard__n">3</span>Return</h3><span className="scard__when">When tests are passed</span></div>
                <p>Sport-specific drills, with load built up in steps until you’re back to full training.<a className="cite" data-ref="ardern2016">[21]</a></p>
                <p className="scard__exit"><b>Back to sport when</b>Sport-specific tests and full training cause no symptoms.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="solid solid--deep sec" aria-labelledby="h-pl">
        <div className="wrap split">
          <div>
            <h2 className="h2" id="h-pl">Just injured?</h2>
            <p className="lead" style={{ marginTop: '18px' }}>Start with PEACE, then LOVE: a simple guide for soft-tissue injuries from the British Journal of Sports Medicine.<a className="cite" data-ref="dubois2020">[20]</a></p>
            <div className="seg" role="group" aria-label="Choose a stage">
              <button type="button" data-acro="peace" aria-pressed="true">PEACE: days 1 to 3</button>
              <button type="button" data-acro="love" aria-pressed="false">LOVE: after that</button>
            </div>
          </div>
          <ol className="acro" role="list" data-acro-list aria-live="polite"></ol>
        </div>
      </section>
      <section className="solid sec" aria-labelledby="h-rts">
        <div className="wrap split">
          <div>
            <h2 className="h2" id="h-rts">Ready to return?</h2>
            <p className="lead" style={{ marginTop: '18px' }}>After ACL reconstruction, passing these four tests cut re-injury risk by 84%.<a className="cite" data-ref="grindem2016">[11]</a> Tick the ones you’ve passed.</p>
            <p className="muted" style={{ marginTop: '14px', fontSize: '14px' }}>Illustration only. Return decisions are made with your clinician.</p>
          </div>
          <div className="rts pe">
            <div className="rts__head">
              <div className="ring"><svg viewBox="0 0 96 96" aria-hidden="true"><circle className="bg" cx="48" cy="48" r="40" /><circle className="fg" cx="48" cy="48" r="40" /></svg><b data-rts-count>0/4</b></div>
              <div><p style={{ fontWeight: 800, fontSize: '1.1rem' }}>criteria met</p><p className="muted" style={{ fontSize: '14.5px' }} data-rts-msg>Keep going. Each test passed lowers the risk.</p></div>
            </div>
            <div className="checks">
              <label className="check"><input type="checkbox" /><span><b>At least 9 months since surgery</b><span>Each month of delay up to 9 months lowered re-injury risk.</span></span></label>
              <label className="check"><input type="checkbox" /><span><b>Quadriceps strength at least 90%</b><span>Of the other leg, measured, not estimated.</span></span></label>
              <label className="check"><input type="checkbox" /><span><b>Four hop tests at least 90%</b><span>Single, triple, crossover and timed hops.</span></span></label>
              <label className="check"><input type="checkbox" /><span><b>Your knee rating at least 90%</b><span>Using a standard knee questionnaire.</span></span></label>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

import { ACRO } from '@/lib/content';

/* The page shows a little at a time so it reads easily, but nothing is cut: the three stages are tabs on a
   numbered track (one stage open, with "Next stage"), and PEACE and LOVE are two tabs of letter tiles.
   Each stage ends with its exit test, because the move to the next stage is decided by that test, not a
   date. The tabs are wired in lib/runtime.js; every panel is in the page, so all the text is still there. */
const STAGES = [
  {
    n: 1, name: 'Settle', when: 'Days 1 to 7',
    img: 'knee-tape.jpg', alt: 'A knee supported with tape', pos: '50% 68%',
    text: 'Protect the area, calm pain and swelling, and keep moving what you can.', ref: 'dubois2020', cite: 20,
    gate: 'Move on when', test: 'Walking and daily tasks don’t cause a pain flare.'
  },
  {
    n: 2, name: 'Rebuild', when: 'Weeks 1 to 6',
    img: 'mat-stretch.jpg', alt: 'Stretching a leg on a mat', pos: '50% 32%',
    text: 'Progressive strength and range work, with hands-on treatment to keep the tissue moving.', ref: 'malliaras2013', cite: 14,
    gate: 'Move on when', test: 'Strength is within about 90% of the other side.'
  },
  {
    n: 3, name: 'Return', when: 'When tests are passed',
    img: 'blocks.jpg', alt: 'Sprinter pushing off the blocks', pos: '50% 40%',
    text: 'Sport-specific drills, with load built up in steps until you’re back to full training.', ref: 'ardern2016', cite: 21,
    gate: 'Back to sport when', test: 'Sport-specific tests and full training cause no symptoms.'
  }
];

const GUIDES = [
  { key: 'peace', word: 'PEACE', when: 'Days 1 to 3' },
  { key: 'love', word: 'LOVE', when: 'After day 3' }
];

export default function Recovery() {
  return (
    <section className="page" data-page="recovery" data-title="Recovery | APSI" aria-labelledby="h-rec" hidden>
      <div className="phero">
        <div className="wrap phero__grid">
          <div className="phero__copy">
            <h1 className="h1" id="h-rec" tabIndex={-1}>Recovery, stage by stage</h1>
            <p className="lead" data-in>Three stages, each with its own goal and a test to pass before the next. Return is decided by tests, not dates, and your timings are set at assessment.</p>
          </div>
          <div className="phero__img" data-in><img src="/assets/img/stock/band-rehab.jpg" alt="A physiotherapist guiding a shoulder exercise with a resistance band" width={1280} height={853} decoding="async" /></div>
        </div>
      </div>

      <section className="solid sec" aria-labelledby="h-stages">
        <div className="wrap">
          <h2 className="h2" id="h-stages">Settle. Rebuild. Return.</h2>
          <div className="stager" data-stager data-active="1">
            <div className="stager__tabs" role="tablist" aria-label="The three stages">
              {STAGES.map((s, i) => (
                <button type="button" role="tab" className="stab" id={`stab-${s.n}`} aria-controls={`spanel-${s.n}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} key={s.n}>
                  <span className="stab__n" aria-hidden="true">{s.n}</span>
                  <span className="stab__txt"><b>{s.name}</b><span>{s.when}</span></span>
                </button>
              ))}
            </div>
            {STAGES.map((s, i) => (
              <div className="spanel" role="tabpanel" id={`spanel-${s.n}`} aria-labelledby={`stab-${s.n}`} hidden={i !== 0} key={s.n}>
                <div className="spanel__img"><img src={`/assets/img/stock/${s.img}`} alt={s.alt} style={{ objectPosition: s.pos }} loading="lazy" decoding="async" /></div>
                <div className="spanel__body">
                  <p className="spanel__kicker">Stage {s.n} of {STAGES.length}</p>
                  <h3 className="h3d">{s.name}</h3>
                  <p className="spanel__text">{s.text}<a className="cite" data-ref={s.ref}>[{s.cite}]</a></p>
                  <p className="gate"><b>{s.gate}</b>{s.test}</p>
                  <div className="row-ctas">
                    {i < STAGES.length - 1
                      ? <button type="button" className="btn" data-stage-go={s.n + 1}>Next stage: {STAGES[i + 1].name}<svg className="i i--flip" aria-hidden="true"><use href="#i-back"/></svg></button>
                      : <button type="button" className="btn" data-stage-jump>See the return tests<svg className="i i--down" aria-hidden="true"><use href="#i-back"/></svg></button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" aria-labelledby="h-pl">
        <div className="wrap">
          <div className="sec__head sec__head--split">
            <h2 className="h2" id="h-pl">Just injured?</h2>
            <p className="lead">Start with PEACE, then LOVE: a simple guide for soft-tissue injuries from the British Journal of Sports Medicine.<a className="cite" data-ref="dubois2020">[20]</a></p>
          </div>
          <div className="pl" data-pl data-active="1">
            <div className="seg" role="tablist" aria-label="PEACE or LOVE">
              {GUIDES.map((g, i) => (
                <button type="button" role="tab" id={`pltab-${g.key}`} aria-controls={`plpanel-${g.key}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} key={g.key}>
                  <b>{g.word}</b><span>{g.when}</span>
                </button>
              ))}
            </div>
            {GUIDES.map((g, i) => (
              <div role="tabpanel" id={`plpanel-${g.key}`} aria-labelledby={`pltab-${g.key}`} hidden={i !== 0} key={g.key}>
                <ol className="letters" role="list">
                  {ACRO[g.key].map(([l, word, d]) => (
                    <li className="letter" key={word}><span className="letter__l" aria-hidden="true">{l}</span><b>{word}</b><span>{d}</span></li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="solid sec" aria-labelledby="h-rts">
        <div className="wrap split split--center">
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

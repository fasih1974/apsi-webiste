import type { CSSProperties } from 'react';

/**
 * Face & scalp page. The hero shows the whole head model. The pinned panel below holds one
 * card at a time: scrolling the first half shows the face card with only the face muscles on
 * the model, the second half shows the scalp card with only the scalp muscles.
 */
export default function Aesthetic() {
  return (
    <section className="page" data-page="aesthetic" data-title="Face & Scalp | APSI" aria-labelledby="h-aes" hidden>
      <div className="phero" data-stage>
        <div className="wrap">
          <div className="phero__copy pe">
            <h1 className="h1" id="h-aes" tabIndex={-1}>
              <span className="ln"><span>No injections.</span></span>
              <span className="ln ln--red"><span>No surgery.</span></span>
            </h1>
            <p className="lead" data-in>
              Specialist hands-on care for the face and the scalp. We work on the muscles and soft
              tissue under the skin, the layers you can see on the model.
            </p>
            <div className="aes-jump" data-in>
              <a className="btn btn--sm" href="#/aesthetic/facial">Facial release</a>
              <a className="btn btn--sm" href="#/aesthetic/scalp">Scalp release</a>
            </div>
          </div>
        </div>
      </div>

      <section className="aes-pin" data-stage aria-label="Face and scalp treatments">
        <span className="aes-mark" id="facial" aria-hidden="true"></span>
        <span className="aes-mark aes-mark--end" id="scalp" aria-hidden="true"></span>
        <div className="aes-pin__sticky">
          <div className="wrap aes-pin__in">
            <div className="aes-panel pe">
              <nav className="aes-tabs" aria-label="Face or scalp">
                <a href="#/aesthetic/facial" data-aes-tab="face" aria-current="true"><b>01</b>Face</a>
                <a href="#/aesthetic/scalp" data-aes-tab="scalp" aria-current="false"><b>02</b>Scalp</a>
              </nav>

              <article className="aes-card is-on" data-aes="face" aria-labelledby="h-face">
                <p className="kicker">Advanced facial consultation &amp; release</p>
                <h2 className="aes-card__title" id="h-face">Your face deserves more than skin-deep treatment.</h2>
                <p className="aes-card__lead">
                  Beneath the skin, the facial muscles and soft tissue hold tension and shape how
                  rested you look. We release them by hand, with steam and instrument-assisted work.
                </p>
                <p className="aes-label">What clients have reported</p>
                <ul className="aes-list" role="list">
                  <li>A more defined, refreshed look</li>
                  <li>Less puffiness and swelling</li>
                  <li>Softer-looking fine lines</li>
                  <li>Brighter-looking under-eyes</li>
                  <li>Relaxed jaw, eyes and temples</li>
                  <li>Fewer tension headaches</li>
                </ul>
                <ol className="aes-steps" role="list">
                  <li><b>01</b><span>Facial assessment</span></li>
                  <li><b>02</b><span>Targeted manual release</span></li>
                  <li><b>03</b><span>Steam &amp; instrument work</span></li>
                </ol>
                <div className="aes-card__ft">
                  <button type="button" className="btn btn--red" data-book data-service="Facial myofascial release" data-tx="Advanced facial consultation & release">Book facial consultation</button>
                  <span>No injections. No surgery.</span>
                </div>
              </article>

              <article className="aes-card" data-aes="scalp" aria-labelledby="h-scalp">
                <p className="kicker">Advanced hair fall &amp; scalp rejuvenation</p>
                <h2 className="aes-card__title" id="h-scalp">Hair fall. Scalp ageing. Hair revival.</h2>
                <p className="aes-card__lead">
                  Your scalp is living tissue, with its own circulation, muscles and connective layer.
                  We assess it and release it by hand, to support the hair you have and your growth goals.
                </p>
                <p className="aes-label">Who it is for</p>
                <ul className="aes-list" role="list">
                  <li>Male pattern hair loss</li>
                  <li>Alopecia</li>
                  <li>A receding hairline</li>
                  <li>Thinning hair</li>
                </ul>
                <ol className="aes-steps" role="list">
                  <li><b>01</b><span>Addressing hair fall</span></li>
                  <li><b>02</b><span>Revitalising existing hair</span></li>
                  <li><b>03</b><span>Scalp rejuvenation</span></li>
                </ol>
                <p className="aes-quote">“Baby hair growth and denser hair since the first session.” <span>What clients have described</span></p>
                <div className="aes-card__ft">
                  <button type="button" className="btn btn--red" data-book data-service="Advanced scalp release" data-tx="Advanced hair and scalp consultation">Book scalp consultation</button>
                  <span>No injections. No surgery.</span>
                </div>
              </article>
            </div>

            <ul className="aes-legend pe" role="list" aria-label="Colours on the model">
              <li style={{ '--c': '#C45A4A' } as CSSProperties}>Muscle</li>
              <li style={{ '--c': '#DCD0B6' } as CSSProperties}>Scalp tissue</li>
              <li style={{ '--c': '#FF2D3D' } as CSSProperties}>Artery</li>
              <li style={{ '--c': '#3B74FF' } as CSSProperties}>Vein</li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  );
}

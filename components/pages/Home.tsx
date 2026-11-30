import LayerToggles from '../LayerToggles';

export default function Home() {
  return (
    <section className="page" data-page="home" data-title="APSI | Physio & Sports Injury Care in Islamabad" aria-labelledby="h-home">
      <div className="hero" data-stage>
        <div className="wrap">
          <div className="hero__copy pe">
            <ul className="chips" role="list" data-in>
              <li className="chip">Home visits available now</li>
              <li className="chip chip--soon">DHA Phase 1 clinic opening soon</li>
            </ul>
            <h1 className="mega" id="h-home" tabIndex={-1}>
              <span className="ln"><span>You know where</span></span>
              <span className="ln"><span>it hurts. Let’s</span></span>
              <span className="ln ln--red"><span>work out why.</span></span>
            </h1>
            <p className="lead" data-in>The back pain that keeps returning. The shoulder that catches when you train. The neck tension you’ve learned to live with. We start by understanding your symptoms, then build treatment and rehabilitation around your body and your goals.</p>
            <p className="kicker" data-in style={{ marginTop: '18px' }}>Specialist MSK and sports physiotherapy, Islamabad and Rawalpindi</p>
            <div className="ctas" data-in>
              <button type="button" className="btn btn--red" data-book>Book an assessment</button>
              <a className="btn" href="#approach">Explore our approach</a>
            </div>
            <div className="facts-row" data-in>
              <div className="fact"><b>2</b><span>levels of care</span></div>
              <div className="fact"><b>3</b><span>stages in every rehab plan</span></div>
              <div className="fact"><b>1 hr</b><span>first home visit</span></div>
            </div>
          </div>
        </div>
        <div className="stage-ui pe" data-in>
          <LayerToggles />
          <p className="hint"><svg className="i" aria-hidden="true"><use href="#i-drag"/></svg><span>Drag to turn.<span className="hint__hover"> Hover to name a muscle.</span></span></p>
        </div>
      </div>

      <section className="solid sec" aria-labelledby="h-find">
        <div className="wrap">
          <h2 className="h2" id="h-find" data-reveal>What are you here for?</h2>
          <div className="finder">
            <a className="finder__card" href="#/body-map" data-reveal><b>Pain or an injury</b><span>Open the body map and start with the sore spot.</span></a>
            <button type="button" className="finder__card" data-book data-service="Physiotherapy consultation" data-reveal><b>An assessment</b><span>The lower-priced start. The fee is confirmed when you book.</span></button>
            <a className="finder__card" href="#/treatments" data-reveal><b>Hands-on treatment</b><span>Massage, needling, cupping and a written loading plan.</span></a>
            <a className="finder__card" href="#/aesthetic" data-reveal><b>Face or scalp</b><span>A separate service. Not a treatment for a sports injury.</span></a>
            <a className="finder__card" href="#/about/visits" data-reveal><b>A visit at home</b><span>We confirm the area and what we can bring.</span></a>
            <a className="finder__card" href="#/recovery" data-reveal><b>Recovery and return</b><span>Three stages, and tests rather than dates.</span></a>
          </div>
        </div>
      </section>

      <section className="solid sec" aria-labelledby="h-feel">
        <div className="wrap">
          <h2 className="h2" id="h-feel" data-reveal>If this sounds familiar</h2>
          <div className="recog">
            <article data-reveal><b>Back</b><p>It eases with rest, then returns when you sit, drive, lift or stand too long.</p></article>
            <article data-reveal><b>Neck</b><p>Your shoulders feel permanently tight after another day at work.</p></article>
            <article data-reveal><b>Gym</b><p>You can still train, but there’s one movement you quietly avoid.</p></article>
            <article data-reveal><b>Knee</b><p>Stairs, squats or standing up have become something you think twice about.</p></article>
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" id="approach" aria-labelledby="h-paths">
        <div className="wrap">
          <h2 className="h2" id="h-paths" data-reveal>We don’t start with a technique. We start with you.</h2>
          <p className="lead" data-reveal style={{ marginTop: '18px' }}>Two people can point to the same painful area and need very different care. We listen, assess, examine and explain the findings before recommending a plan. Some people begin with exercise-led rehabilitation. Others choose a more intensive programme with dedicated hands-on treatment, when it fits.</p>
          <h3 className="h3d" data-reveal style={{ marginTop: '48px' }}>The right start. The right level of care.</h3>
          <div className="visits">
            <article className="visit" data-reveal>
              <span className="status status--now">01 / Accessible</span>
              <h3 className="h3d">Physiotherapy consultation</h3>
              <p>A complete appointment, and the lower-priced way to start. The fee is confirmed when you book. You get an in-depth history and examination, a diagnosis or working diagnosis where we can give one, simple first relief such as heat or brief soft-tissue work through clothing, and a written exercise plan.</p>
              <button type="button" className="btn btn--red" data-book data-service="Physiotherapy consultation">Book your consultation</button>
            </article>
            <article className="visit" data-reveal>
              <span className="status status--now">02 / Signature</span>
              <h3 className="h3d">Advanced hands-on rehabilitation</h3>
              <p>Dedicated manual techniques, deep tissue release and sports massage, guided by the assessment and combined with progressive exercise. It is more focused hands-on time for people who want that experience. It is not a promise of a faster or longer-lasting result, and it is not required for every condition.</p>
              <div className="row-ctas">
                <button type="button" className="btn btn--red" data-book data-service="Advanced hands-on rehabilitation">Enquire about hands-on care</button>
                <a className="btn" href="#/treatments">See the treatments</a>
              </div>
            </article>
          </div>
          <p className="path-note" data-reveal>Not sure which to book? Start with the consultation. We assess you and explain whether a dedicated manual session would suit your presentation and your goals. The consultation is a full appointment, not a deposit toward an upgrade.</p>
          <p className="path-note" data-reveal>The practice was built around that order: understand the person, then choose the level of care. <a className="link" href="#/about/work">Read how we work</a>.</p>
        </div>
      </section>

      <section className="solid sec" aria-labelledby="h-aesth">
        <div className="wrap">
          <h2 className="h2" id="h-aesth" data-reveal>Not your ordinary beauty treatment.</h2>
          <p className="lead" data-reveal style={{ marginTop: '18px' }}>No injections. No surgery. A specialist hands-on approach to facial definition and to hair fall, scalp ageing and hair revival.</p>
          <div className="visits">
            <article className="visit" data-reveal>
              <h3 className="h3d">Advanced facial consultation &amp; release</h3>
              <p>Your face deserves more than skin-deep treatment. A more defined, refreshed appearance, less puffiness, a brighter under-eye area, and relief from tension around the eyes, jaw and temples.</p>
              <a className="btn" href="#/aesthetic/facial">Explore facial release</a>
            </article>
            <article className="visit" data-reveal>
              <h3 className="h3d">Advanced hair fall &amp; scalp rejuvenation</h3>
              <p>For male pattern hair loss, alopecia, a receding hairline and thinning. Clients have described baby hair growth and denser hair from the first session, with less tension across the scalp.</p>
              <a className="btn" href="#/aesthetic/scalp">Explore scalp release</a>
            </article>
          </div>
        </div>
      </section>

      <div className="tour" id="tour" data-stage>
        <div className="tour__sticky">
          <div className="wrap">
            <div className="tour__card pe">
              <div className="tour__top">
                <p className="tour__count"><b>01</b> / 04</p>
                <div className="tour__rail" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></div>
              </div>
              <div className="tour__body" aria-live="polite"></div>
            </div>
          </div>
        </div>
      </div>

      <section className="solid hstrip" aria-labelledby="h-strip">
        <div className="hstrip__sticky">
          <div className="wrap hstrip__head">
            <h2 className="h2" id="h-strip">Hands-on work.<br />Then load.</h2>
            <p className="lead">Manual therapy for muscle and joint problems, then the exercise that makes it last. Facial and scalp care is separate, on the Aesthetic page. Tap a treatment to see what a session involves.</p>
          </div>
          <div className="hstrip__track" data-tx-cards></div>
        </div>
      </section>

      <section className="solid sec" aria-labelledby="h-how">
        <div className="wrap">
          <h2 className="h2" id="h-how" data-reveal>How booking works</h2>
          <div className="steps">
            <div className="steps__line" aria-hidden="true"><i></i></div>
            <div className="step" data-reveal><div className="step__n">1</div><h3>Choose the appointment</h3><p>Consultation, hands-on, facial or scalp. Then where it hurts, what you want to get back to, when suits you, and your name.</p></div>
            <div className="step" data-reveal><div className="step__n">2</div><h3>We confirm a time</h3><p>Your answers become a ready-written message. The clinic replies to confirm your visit.</p></div>
            <div className="step" data-reveal><div className="step__n">3</div><h3>Assessment at home</h3><p>About an hour. We test movement and strength, screen for anything that needs a doctor first, and start treatment the same day.</p></div>
            <div className="step" data-reveal><div className="step__n">4</div><h3>Follow your written plan</h3><p>Two or three exercises to start, and a plan that is tracked and reviewed as you progress.</p></div>
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" aria-labelledby="h-ev">
        <div className="wrap">
          <h2 className="h2" id="h-ev" data-reveal>What the research<br />tells us</h2>
          <div className="stats">
            <div className="stat" data-reveal><p className="stat__n"><span data-count="84">0</span>%</p><h3>Fewer knee re-injuries</h3><p>when ACL patients passed strength and hop tests before returning to sport.</p><p className="src">Grindem et al., 2016 <a className="cite" data-ref="grindem2016">[11]</a></p></div>
            <div className="stat" data-reveal><p className="stat__n"><span data-count="28">0</span><small>vs</small><span data-count="51">0</span></p><h3>Days back to training</h3><p>for hamstring strains rehabbed with lengthening exercises, versus a conventional programme.</p><p className="src">Askling et al., 2013 <a className="cite" data-ref="askling2013">[9]</a></p></div>
            <div className="stat" data-reveal><p className="stat__n">&lt;⅓</p><h3>The injuries, with strength work</h3><p>Strength training cut sports injuries to under a third. Stretching alone showed no protective effect.</p><p className="src">Lauersen et al., 2014 <a className="cite" data-ref="lauersen2014">[23]</a></p></div>
          </div>
        </div>
      </section>

      <div className="solid solid--deep marquee" aria-label="Sports we work with: cricket, football, padel, running, tennis, squash, hockey, golf, strength training, martial arts, badminton and cycling">
        <div className="marquee__track" aria-hidden="true">
          <span>Cricket</span><span>Football</span><span>Padel</span><span>Running</span><span>Tennis</span><span>Squash</span><span>Hockey</span><span>Golf</span><span>Strength</span><span>Martial arts</span><span>Badminton</span><span>Cycling</span>
          <span>Cricket</span><span>Football</span><span>Padel</span><span>Running</span><span>Tennis</span><span>Squash</span><span>Hockey</span><span>Golf</span><span>Strength</span><span>Martial arts</span><span>Badminton</span><span>Cycling</span>
        </div>
      </div>

      <section className="solid solid--deep sec cta" aria-labelledby="h-cta">
        <div className="wrap">
          <h2 className="mega" id="h-cta" data-reveal>Your rehab<br />starts here.</h2>
          <p className="lead" data-reveal>Tell us what hurts and what you want to get back to. Not an athlete? We treat desk-stiff necks and sore backs too.</p>
          <div className="ctas" data-reveal>
            <button type="button" className="btn btn--red" data-book>Book an assessment</button>
            <a className="btn" href="tel:+923391115121" data-phone-link><svg className="i" aria-hidden="true"><use href="#i-phone"/></svg><span data-phone-text>0339 1115121</span></a>
          </div>
        </div>
      </section>
    </section>
  );
}

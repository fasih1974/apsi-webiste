import { REVIEWS } from '@/lib/content';

// "Jamal N." -> "JN", for the round initials on each review
const initials = (name: string) => name.replace(/\./g, '').split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();

/* Home introduces the practice and points to the pages that hold the detail. Each piece of
   information lives on one page only: areas and recovery windows on the body map, treatment
   details on Treatments, the stages on Recovery, face and scalp on its own page, and the
   clinic, home visits and FAQs on About. */
export default function Home() {
  return (
    <section className="page" data-page="home" data-title="APSI | Physio & Sports Injury Care in Islamabad" aria-labelledby="h-home">
      <div className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 className="mega" id="h-home" tabIndex={-1}>You know where it hurts. Let’s work out why.</h1>
            <p className="lead" data-in>The back pain that keeps returning. The shoulder that catches when you train. The neck tension you’ve learned to live with. We start by understanding your symptoms, then build treatment and rehabilitation around your body and your goals.</p>
            <div className="ctas" data-in>
              <button type="button" className="btn btn--red" data-book>Book an assessment</button>
              <a className="btn" href="#approach">Explore our approach</a>
            </div>
            <ul className="avail" role="list" data-in>
              <li className="avail__now">DHA Phase 1 clinic now open</li>
              <li className="avail__now">Home visits available</li>
            </ul>
          </div>
          <figure className="hero__doc" data-in>
            <div className="hero__portrait">
              <img src="/assets/img/team/ali-musa-butt.jpg" alt="Dr. Ali Musa Butt" width={960} height={960} fetchPriority="high" />
            </div>
            <figcaption className="doc-card">
              <b className="doc-card__name">Dr. Ali Musa Butt</b>
              <span className="doc-card__role">Specialist MSK Physiotherapist</span>
              <span className="doc-card__meta">Co-founder &amp; Director</span>
              <span className="doc-card__meta">Rehabilitation Innovator</span>
              <a className="doc-card__rating" href="#reviews"><span className="stars" aria-hidden="true">★★★★★</span>Five-star Google reviews</a>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Reviews: the row moves on by itself (lib/runtime.js). The list is rendered three times so it can
          loop both ways: a copy before and after the real reviews, inert and hidden from screen readers. */}
      <section className="solid sec reviews" id="reviews" aria-labelledby="h-reviews" data-rv>
        <div className="wrap rv-layout">
          <div className="rv__intro">
            <h2 className="h2" id="h-reviews">What patients say about Dr. Ali</h2>
            <p className="rv__sub"><span className="stars" aria-hidden="true">★★★★★</span>Five-star Google reviews from patients treated in the UK</p>
            <div className="rv__controls">
              <button type="button" className="icon-btn" data-rv-prev aria-label="Previous review"><svg className="i" aria-hidden="true"><use href="#i-back"/></svg></button>
              <button type="button" className="icon-btn" data-rv-next aria-label="Next review"><svg className="i i--flip" aria-hidden="true"><use href="#i-back"/></svg></button>
            </div>
            <div className="rv__progress" aria-hidden="true"><i></i></div>
          </div>
          <div className="rv__viewport">
          <ul className="rv__track" role="list" data-rv-track>
            {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((r, i) => {
              const copy = i < REVIEWS.length || i >= REVIEWS.length * 2;
              return (
                <li className="rv" key={`${Math.floor(i / REVIEWS.length)}-${r.name}`} aria-hidden={copy || undefined} inert={copy || undefined}>
                  <div className="rv__top">
                    <p className="stars rv__stars"><span aria-hidden="true">★★★★★</span><span className="vh">Five stars</span></p>
                    <span className="rv__topic">{r.topic}</span>
                  </div>
                  <blockquote className="rv__text">{r.text}</blockquote>
                  <button type="button" className="rv__more" aria-expanded="false" hidden>Read more</button>
                  <p className="rv__who">
                    <span className="rv__avatar" aria-hidden="true">{initials(r.name)}</span>
                    <span><b className="rv__name">{r.name}</b><span className="rv__src">Google review</span></span>
                  </p>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" aria-labelledby="h-find">
        <div className="wrap">
          <h2 className="h2" id="h-find">What are you here for?</h2>
          <div className="finder">
            <a className="finder__item" href="#/body-map"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-pin"/></svg></span><b>Pain or an injury</b><span>Find the sore spot on the body map</span></a>
            <button type="button" className="finder__item" data-book data-service="Physiotherapy consultation"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-clip"/></svg></span><b>An assessment</b><span>Book a physiotherapy consultation</span></button>
            <a className="finder__item" href="#/treatments"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-pulse"/></svg></span><b>Hands-on treatment</b><span>Massage, needling, cupping and rehab</span></a>
            <a className="finder__item" href="#/aesthetic"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-face"/></svg></span><b>Face or scalp</b><span>A separate service from injury care</span></a>
            <a className="finder__item" href="#/about/visits"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-house"/></svg></span><b>A visit at home</b><span>How home visits work</span></a>
            <a className="finder__item" href="#/recovery"><span className="finder__icon" aria-hidden="true"><svg className="i"><use href="#i-up"/></svg></span><b>Recovery and return</b><span>The three stages of rehab</span></a>
          </div>
        </div>
      </section>

      <section className="solid sec" id="approach" aria-labelledby="h-paths">
        <div className="wrap">
          <div className="sec__head sec__head--split">
            <h2 className="h2" id="h-paths">We don’t start with a technique. We start with you.</h2>
            <p className="lead">Two people can point to the same painful area and need very different care. We listen, assess, examine and explain the findings before recommending a plan.</p>
          </div>
          <div className="tiers">
            <article className="tier">
              <p className="tier__tag">Accessible</p>
              <h3 className="tier__title">Physiotherapy consultation</h3>
              <p>A complete appointment, and the lower-priced way to start. The fee is confirmed when you book.</p>
              <ul className="ticks" role="list">
                <li>An in-depth history and examination</li>
                <li>A diagnosis or working diagnosis, where we can give one</li>
                <li>Simple first relief, such as heat or brief soft-tissue work through clothing</li>
                <li>A written exercise plan</li>
              </ul>
              <div className="row-ctas"><button type="button" className="btn btn--red" data-book data-service="Physiotherapy consultation">Book your consultation</button></div>
            </article>
            <article className="tier tier--signature on-dark">
              <p className="tier__tag">Signature</p>
              <h3 className="tier__title">Advanced hands-on rehabilitation</h3>
              <p>Dedicated manual techniques, deep tissue release and sports massage, guided by the assessment and combined with progressive exercise.</p>
              <p className="tier__fine">It is more focused hands-on time for people who want that experience. It is not a promise of a faster or longer-lasting result, and it is not required for every condition.</p>
              <div className="row-ctas">
                <button type="button" className="btn btn--red" data-book data-service="Advanced hands-on rehabilitation">Enquire about hands-on care</button>
                <a className="btn" href="#/treatments">See the treatments</a>
              </div>
            </article>
          </div>
          <p className="aside-note">Not sure which to book? Start with the consultation. We assess you and explain whether a dedicated manual session would suit your presentation and your goals. The consultation is a full appointment, not a deposit toward an upgrade. If you already want the hands-on session, ask for it directly; we still screen for suitability.</p>
        </div>
      </section>

      <section className="solid solid--deep sec" aria-labelledby="h-ev">
        <div className="wrap evidence">
          <h2 className="h2" id="h-ev">What the research tells us</h2>
          <div className="stats">
            <div className="stat"><p className="stat__n">28<small>vs</small>51</p><h3>Days back to training</h3><p>for hamstring strains rehabbed with lengthening exercises, versus a conventional programme.</p><p className="src">Askling et al., 2013 <a className="cite" data-ref="askling2013">[9]</a></p></div>
            <div className="stat"><p className="stat__n">&lt;⅓</p><h3>The injuries, with strength work</h3><p>Strength training cut sports injuries to under a third. Stretching alone showed no protective effect.</p><p className="src">Lauersen et al., 2014 <a className="cite" data-ref="lauersen2014">[23]</a></p></div>
            <div className="stat sports">
              <h3 id="h-sports">Sports we work with</h3>
              <p>Cricket, football, padel, running, tennis, squash, hockey, golf, strength training, martial arts, badminton and cycling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing band: the call to book, with how booking works beside it */}
      <section className="solid sec cta on-dark" aria-labelledby="h-cta">
        <div className="wrap cta__grid">
          <div>
            <h2 className="mega" id="h-cta">Your rehab starts here.</h2>
            <p className="lead">Tell us what hurts and what you want to get back to.</p>
            <div className="ctas">
              <button type="button" className="btn btn--red" data-book>Book an assessment</button>
              <a className="btn" href="tel:+923391115121" data-phone-link><svg className="i" aria-hidden="true"><use href="#i-phone"/></svg><span data-phone-text>0339 1115121</span></a>
            </div>
          </div>
          <div>
            <h3 className="cta__how" id="h-how">How booking works</h3>
            <ol className="steps" role="list">
              <li className="step"><span className="step__n" aria-hidden="true">1</span><h4>Choose the appointment</h4><p>Consultation, hands-on, facial or scalp. Then where it hurts, what you want to get back to, when suits you, and your name.</p></li>
              <li className="step"><span className="step__n" aria-hidden="true">2</span><h4>We confirm a time</h4><p>Your answers become a ready-written message. The clinic replies to confirm your visit.</p></li>
              <li className="step"><span className="step__n" aria-hidden="true">3</span><h4>Your assessment</h4><p>At the clinic or at home. About an hour, and treatment starts the same day.</p></li>
              <li className="step"><span className="step__n" aria-hidden="true">4</span><h4>Follow your written plan</h4><p>Two or three exercises to start, and a plan that is tracked and reviewed as you progress.</p></li>
            </ol>
          </div>
        </div>
      </section>
    </section>
  );
}

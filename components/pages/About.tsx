/* About. The story (hero and the three tabs) is Dr. Ali's own text, supplied on 2026-12-01 and used word for
   word; keep it intact. The tabs show one part at a time so the page reads easily, and every part stays in
   the page (lib/runtime.js wires them like the Recovery tabs). */
const STORY = [
  {
    key: 'philosophy', label: 'Our Philosophy',
    lead: 'We believe the human body is far too sophisticated to be treated through standardised protocols alone.',
    text: [
      'Pain, muscular tension, fascial restrictions, altered neurological activity and compensatory movement patterns are all valuable pieces of clinical information. Our responsibility is to understand what the body is communicating, why it is responding in a particular way and how we can facilitate its recovery.',
      'We assess beyond the symptomatic region, exploring the relationship between muscular function, fascial mobility, circulation, neurological regulation, joint mechanics and human movement.',
      'Our approach combines detailed physical assessment, advanced manual therapy, targeted deep tissue release, neuromuscular reactivation and progressive rehabilitation with every intervention tailored to the individual.'
    ]
  },
  {
    key: 'different', label: 'What Makes Us Different',
    noes: ['No unnecessary appointments.', 'No generic treatment protocols.', 'No intervention without clinical reasoning.'],
    text: [
      'We place exceptional emphasis on the clinical capabilities of a physiotherapist’s hands. The ability to assess, interpret and respond to the behaviour of muscles, fascia and joints is an integral part of our practice.',
      'We believe in preparing the body for movement, restoring function before demanding performance, and educating patients about their own physiology so they can actively participate in their recovery.'
    ]
  },
  {
    key: 'vision', label: 'Our Vision',
    motto: ['Understand the body.', 'Facilitate its physiology.', 'Restore its function.'],
    text: [
      'Our ambition extends beyond establishing another physiotherapy clinic.',
      'We aim to elevate the standards of musculoskeletal healthcare in Pakistan, develop exceptional clinicians through advanced professional education, and bridge the gap between international clinical practice and locally accessible specialist care.',
      'We are building a culture where clinical curiosity outweighs professional ego, where education accompanies every intervention, and where excellence is an expectation rather than an exception.'
    ]
  }
];

export default function About() {
  return (
    <section className="page" data-page="about" data-title="About | APSI" aria-labelledby="h-about" hidden>
      <div className="phero">
        <div className="wrap phero__grid">
          <div className="phero__copy">
            <h1 className="h1" id="h-about" tabIndex={-1}>Beyond Conventional Physiotherapy.</h1>
            <p className="about__tagline" data-in>Developed in Manchester. Refined through clinical practice. Brought to Pakistan.</p>
            <p className="lead" data-in>Advanced Physio &amp; Sports Injury (APSI) was founded with a clear ambition: to redefine the way musculoskeletal physiotherapy and sports injury rehabilitation are understood, delivered and experienced.</p>
            <p className="about__p" data-in>Following the establishment of our clinical model in the United Kingdom, we are bringing our expertise, specialist hands-on approach and international clinical experience to Pakistan.</p>
          </div>
          {/* Dr. Ali (the same round portrait as Home, with his name card), and a treatment photo overlapping it */}
          <div className="duo" data-in>
            <figure className="duo__main">
              <span className="duo__photo"><img src="/assets/img/team/ali-musa-butt.jpg" alt="Dr. Ali Musa Butt" width={960} height={960} decoding="async" /></span>
              <figcaption className="duo__tag"><b>Dr. Ali Musa Butt</b><span>Specialist MSK Physiotherapist</span></figcaption>
            </figure>
            <div className="duo__side"><img src="/assets/img/stock/shoulder-assessment.jpg" alt="A physiotherapist checking how far a patient’s shoulder moves" width={853} height={1280} decoding="async" /></div>
          </div>
        </div>
      </div>

      <section className="solid sec" id="story" aria-labelledby="h-story">
        <div className="wrap" data-story>
          <h2 className="vh" id="h-story">Our story</h2>
          <div className="story__tabs" role="tablist" aria-label="Our story">
            {STORY.map((s, i) => (
              <button type="button" role="tab" className="story__tab" id={`stytab-${s.key}`} aria-controls={`stypanel-${s.key}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} key={s.key}>{s.label}</button>
            ))}
          </div>
          {/* The three parts share one spot, so the band keeps the tallest part's height when you switch */}
          <div className="story__stack">
          {STORY.map((s, i) => (
            <div className={`story__panel story__panel--${s.key}`} role="tabpanel" id={`stypanel-${s.key}`} aria-labelledby={`stytab-${s.key}`} hidden={i !== 0} key={s.key}>
              <div className="story__visual">
                {s.lead && <p className="story__quote">{s.lead}</p>}
                {s.noes && (
                  <ul className="story__noes" role="list">
                    {s.noes.map((n) => <li key={n}><span className="story__x" aria-hidden="true"><svg className="i"><use href="#i-close"/></svg></span>{n}</li>)}
                  </ul>
                )}
                {s.motto && (
                  <div className="story__motto on-dark">
                    <p>{s.motto.map((m) => <span key={m}>{m}</span>)}</p>
                    <p className="story__sign"><b>Advanced Physio &amp; Sports Injury</b><span>advancing the practice of physiotherapy.</span></p>
                  </div>
                )}
              </div>
              <div className="story__text">
                {s.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" id="visits" aria-labelledby="h-visits">
        <div className="wrap">
          <div className="visits">
            <div className="visits__side">
              <h2 className="h2" id="h-visits">Two ways to be seen</h2>
              <article className="visit visit--now on-dark">
                <span className="status status--now">Available now</span>
                <h3 className="h3d">Specialist care, in your own space</h3>
                <p>Assessment and suitable hands-on treatment at your home, with a written plan. We bring the couch, tools and bands. You need a little floor space. What we can bring, and how long we stay, depends on the appointment. Home-visit arrangements are confirmed when you book.</p>
                <button type="button" className="btn btn--red" data-book data-visit="Home visit">Book a home visit</button>
              </article>
            </div>
            <article className="visit" id="next">
              <span className="status status--now">Open now</span>
              <h3 className="h3d">DHA Phase 1 specialist clinic</h3>
              <p>A better environment for better care. Our new clinic is designed around one priority: giving our clinicians the space, equipment and treatment environment to deliver precise, personalised physiotherapy.</p>
              <ul className="clinic-feats" role="list">
                <li><b>Dedicated private treatment rooms</b>Comfortable, discreet spaces where your clinician can focus entirely on your assessment and treatment.</li>
                <li><b>Specialist hands-on treatment</b>Purpose-equipped treatment rooms supporting detailed physical assessments, advanced manual therapy and targeted rehabilitation.</li>
                <li><b>A complete rehabilitation experience</b>From identifying the problem to restoring movement and building strength, your care is planned and delivered with continuity.</li>
                <li><b>Personalised, one-to-one attention</b>Focused clinical sessions, individualised treatment decisions and time to understand your condition properly.</li>
              </ul>
              <p>Designed for comfort. Built for clinical precision. Experience specialist care in an environment designed to support every stage of your recovery.</p>
              <button type="button" className="btn btn--red" data-book data-visit="DHA Phase 1 clinic">Book at the clinic</button>
            </article>
          </div>
        </div>
      </section>

      <section className="solid sec" id="evidence" aria-labelledby="h-ev2">
        <div className="wrap split">
          <div>
            <h2 className="h2" id="h-ev2">What “research-backed” means here</h2>
            <p className="lead">Assessment, exercise and selected hands-on treatment are established physiotherapy for the right condition. The studies listed here sit behind massage, IASTM, cupping and dry needling.</p>
            <p className="about__p">Claims on this site point at a study or a guideline. Where the evidence is weak, including massage, cupping, needling and cosmetic results, we say so.</p>
          </div>
          <ul className="plist plist--refs" role="list">
            <li><b>Low back pain and sciatica</b><a href="https://www.nice.org.uk/guidance/ng59/chapter/recommendations" target="_blank" rel="noopener">NICE guideline NG59</a></li>
            <li><b>Cupping</b><a href="https://www.nccih.nih.gov/health/cupping" target="_blank" rel="noopener">NCCIH overview</a></li>
            <li><b>Sports massage</b><a href="https://pubmed.ncbi.nlm.nih.gov/32426160/" target="_blank" rel="noopener">Systematic review, 2020</a></li>
            <li><b>IASTM</b><span><a href="https://pubmed.ncbi.nlm.nih.gov/35611579/" target="_blank" rel="noopener">Review, 2022</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/40087631/" target="_blank" rel="noopener">review, 2025</a></span></li>
            <li><b>Dry needling</b><a href="https://pubmed.ncbi.nlm.nih.gov/40041055/" target="_blank" rel="noopener">Review</a></li>
            <li><b>Jaw and face pain</b><a href="https://www.bmj.com/content/383/bmj-2023-076227" target="_blank" rel="noopener">BMJ guidance on temporomandibular pain</a></li>
          </ul>
        </div>
      </section>

      <section className="solid solid--deep sec" id="questions" aria-labelledby="h-faq">
        <div className="wrap split">
          <div>
            <h2 className="h2" id="h-faq">Questions before you book</h2>
            <div className="row-ctas">
              <button type="button" className="btn btn--red" data-book>Book an assessment</button>
              <a className="btn" href="tel:+923391115121" data-phone-link><svg className="i" aria-hidden="true"><use href="#i-phone"/></svg><span data-phone-text>0339 1115121</span></a>
            </div>
            <div className="promise">
              <span className="promise__icon" aria-hidden="true"><svg className="i"><use href="#i-shield"/></svg></span>
              <p><b>We stand behind the standard of our care.</b>If your first appointment does not meet what this site says the appointment includes, contact us and we will review what happened and what should be done about it.</p>
            </div>
          </div>
          <div className="faq">
            <details {...{ name: 'faq' }} open><summary>How many sessions will I need?</summary><p>It depends on the injury and your goal. The recovery ranges on the body map are typical published ranges; your own estimate is given after the assessment and reviewed as you progress.</p></details>
            <details {...{ name: 'faq' }}><summary>Do you only treat athletes?</summary><p>No. We treat sports injuries and everyday muscle and joint pain: desk-related neck and back pain, stiffness, and recovery after injury, whether or not you play sport.</p></details>
            <details {...{ name: 'faq' }}><summary>What should I wear?</summary><p>Loose clothing that lets us see and move the area being treated, for example shorts for knee problems.</p></details>
          </div>
        </div>
      </section>
    </section>
  );
}

export default function About() {
  return (
    <section className="page" data-page="about" data-title="About | APSI" aria-labelledby="h-about" hidden>
      <div className="phero">
        <div className="wrap phero__grid">
          <div className="phero__copy">
            <h1 className="h1" id="h-about" tabIndex={-1}>The physiotherapy people deserve</h1>
            <p className="lead" data-in>Advanced Physio &amp; Sports Injury Ltd is a specialist muscle, joint and sports clinic for Islamabad and Rawalpindi. The difference is a structured, hands-on rehabilitation experience. The standard of respect and clinical care is the same whichever appointment you book.</p>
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

      <section className="solid sec" id="work" aria-labelledby="h-work">
        <div className="wrap">
          <nav className="txnav pe" aria-label="On this page">
            <a href="#/about/work">How we work</a>
            <a href="#/about/visits">Home visits</a>
            <a href="#/about/next">The clinic</a>
            <a href="#/about/evidence">Evidence</a>
            <a href="#/about/questions">Questions</a>
          </nav>
          <h2 className="h2 sec__title" id="h-work">How we work</h2>
          <div className="principles">
            <article className="principle">
              <span className="principle__icon" aria-hidden="true"><svg className="i"><use href="#i-clip"/></svg></span>
              <h3>Assess properly</h3>
              <p>Movement, strength and history are tested before anything is treated, and we screen for the signs that need a doctor first.</p>
            </article>
            <article className="principle">
              <span className="principle__icon" aria-hidden="true"><svg className="i"><use href="#i-book"/></svg></span>
              <h3>Show the evidence</h3>
              <p>Claims on this site point at a study or a guideline. Where the evidence is weak, including massage, cupping, needling and cosmetic results, we say so.</p>
            </article>
            <article className="principle">
              <span className="principle__icon" aria-hidden="true"><svg className="i"><use href="#i-shield"/></svg></span>
              <h3>We stand behind the standard of our care</h3>
              <p>If your first appointment does not meet what this site says the appointment includes, contact us and we will review what happened and what should be done about it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="solid solid--deep sec" id="visits" aria-labelledby="h-visits">
        <div className="wrap">
          <h2 className="h2" id="h-visits">Two ways to be seen</h2>
          <div className="visits">
            <article className="visit visit--now on-dark">
              <span className="status status--now">Available now</span>
              <h3 className="h3d">Specialist care, in your own space</h3>
              <p>Assessment and suitable hands-on treatment at your home, with a written plan. We bring the couch, tools and bands. You need a little floor space. What we can bring, and how long we stay, depends on the appointment. Home-visit arrangements are confirmed when you book.</p>
              <button type="button" className="btn btn--red" data-book data-visit="Home visit">Book a home visit</button>
            </article>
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

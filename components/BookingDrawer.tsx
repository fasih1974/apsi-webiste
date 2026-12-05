const ZONE_OPTS: [string, string, string][] = [
  ['Neck & spine', 'Neck & spine', 'Stiffness, headaches'],
  ['Shoulder', 'Shoulder', 'Overhead pain, rotator cuff'],
  ['Lower back', 'Lower back', 'Lifting, sciatica'],
  ['Knee & Achilles', 'Knee & Achilles', 'Running, jumping'],
  ['Hip & groin', 'Hip & groin', 'Sprinting, squats'],
  ['Ankle & foot', 'Ankle & foot', 'Sprains, unsteady'],
  ['Hand & wrist', 'Hand & wrist', 'Grip, a fall'],
  ['Somewhere else', 'Somewhere else', 'We’ll ask about it'],
  ['No injury (recovery or massage)', 'No injury', 'Recovery or massage']
];

const SPORTS: [string, string][] = [
  ['Cricket', 'Cricket'],
  ['Football', 'Football'],
  ['Padel', 'Padel'],
  ['Running', 'Running'],
  ['Gym & strength', 'Gym & strength'],
  ['Tennis or squash', 'Tennis or squash'],
  ['Another sport', 'Another sport'],
  ['Everyday life', 'Everyday life']
];

export default function BookingDrawer() {
  return (
    <dialog className="book" id="book" aria-labelledby="book-title">
      <form id="book-form" noValidate>
        <div className="book__head">
          <button type="button" className="icon-btn" data-back aria-label="Previous step"><svg className="i" aria-hidden="true"><use href="#i-back"/></svg></button>
          <p id="book-title">Book an assessment<small data-count aria-live="polite">Step 1 of 5</small></p>
          <button type="button" className="icon-btn" data-close aria-label="Close booking"><svg className="i" aria-hidden="true"><use href="#i-close"/></svg></button>
        </div>
        <div className="prog" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div className="book__body">
          <p className="book__ctx" hidden></p>

          <section className="pane" data-step="0">
            <h3 id="q-service" tabIndex={-1}>Which appointment?</h3>
            <p className="pane__hint">Not sure? Choose the physiotherapy consultation.</p>
            <div className="opts" role="radiogroup" aria-labelledby="q-service">
              <label className="opt"><input type="radio" name="service" value="Physiotherapy consultation" /><b>Physiotherapy consultation</b><span>Assessment and an exercise plan</span></label>
              <label className="opt"><input type="radio" name="service" value="Advanced hands-on rehabilitation" /><b>Advanced hands-on</b><span>Dedicated manual therapy</span></label>
              <label className="opt"><input type="radio" name="service" value="Facial myofascial release" /><b>Facial release</b><span>Face, jaw and neck</span></label>
              <label className="opt"><input type="radio" name="service" value="Advanced scalp release" /><b>Scalp release</b><span>Scalp comfort</span></label>
            </div>
            <p className="err" hidden>Choose an appointment to continue.</p>
          </section>

          <section className="pane" data-step="1" hidden>
            <h3 id="q0" tabIndex={-1}>Where does it hurt?</h3>
            <p className="pane__hint">Pick the closest. Not sure is fine.</p>
            <div className="opts" role="radiogroup" aria-labelledby="q0">
              {ZONE_OPTS.map(([value, label, hint]) => (
                <label className="opt" key={value}><input type="radio" name="zone" value={value} /><b>{label}</b><span>{hint}</span></label>
              ))}
            </div>
            <p className="err" hidden>Choose an area to continue.</p>
          </section>

          <section className="pane" data-step="2" hidden>
            <h3 id="q1" tabIndex={-1}>What do you want to get back to?</h3>
            <p className="pane__hint">Your sport, your training or simply everyday life.</p>
            <div className="opts" role="radiogroup" aria-labelledby="q1">
              {SPORTS.map(([value, label]) => (
                <label className="opt opt--c" key={value}><input type="radio" name="sport" value={value} /><b>{label}</b></label>
              ))}
            </div>
            <p className="err" hidden>Choose one to continue.</p>
          </section>

          <section className="pane" data-step="3" hidden>
            <h3 id="q2" tabIndex={-1}>When suits you?</h3>
            <p className="pane__hint">The clinic confirms the exact time with you.</p>
            <p className="pane__label" id="l-day">Day</p>
            <div className="days" role="radiogroup" aria-labelledby="l-day"></div>
            <p className="pane__label" id="l-slot">Time of day</p>
            <div className="slots" role="radiogroup" aria-labelledby="l-slot">
              <label className="opt opt--c"><input type="radio" name="slot" value="Morning" /><b>Morning</b></label>
              <label className="opt opt--c"><input type="radio" name="slot" value="Afternoon" /><b>Afternoon</b></label>
              <label className="opt opt--c"><input type="radio" name="slot" value="Evening" /><b>Evening</b></label>
            </div>
            <p className="err" hidden>Pick a day and a time of day.</p>
          </section>

          <section className="pane" data-step="4" hidden>
            <h3 id="q3" tabIndex={-1}>Your details</h3>
            <p className="pane__label" id="l-visit">Where should we see you?</p>
            <div className="opts" role="radiogroup" aria-labelledby="l-visit" style={{ marginTop: '10px' }}>
              <label className="opt"><input type="radio" name="visit" value="DHA Phase 1 clinic" defaultChecked /><b>DHA Phase 1 clinic</b><span>Open now</span></label>
              <label className="opt"><input type="radio" name="visit" value="Home visit" /><b>Home visit</b><span>We come to you</span></label>
            </div>
            <div className="field"><label htmlFor="f-name">Your name</label><input className="input" id="f-name" name="name" type="text" autoComplete="name" aria-describedby="f-name-err" /><p className="err" id="f-name-err" hidden>Enter your name so the clinic knows who to reply to.</p></div>
            <div className="field"><label htmlFor="f-phone">Phone number</label><input className="input" id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="For example 0300 1234567" aria-describedby="f-phone-err" /><p className="err" id="f-phone-err" hidden>Enter a phone number the clinic can call or WhatsApp, for example 0300 1234567.</p></div>
            <div className="field"><label htmlFor="f-email">Email <small>(optional)</small></label><input className="input" id="f-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" aria-describedby="f-email-err" /><p className="err" id="f-email-err" hidden>Check the email address, or leave it empty.</p></div>
            <div className="field"><label htmlFor="f-area">Your area <small>(optional)</small></label><input className="input" id="f-area" name="area" type="text" placeholder="For example F-7 or DHA Phase 2" /></div>
            <div className="field"><label htmlFor="f-notes">Anything we should know? <small>(optional)</small></label><textarea className="input" id="f-notes" name="notes" rows={3} placeholder="How it started, or what makes it worse"></textarea></div>
          </section>

          <section className="pane" data-step="5" hidden>
            <h3 id="q4" tabIndex={-1}>Check your message</h3>
            <p className="pane__hint">This is what the clinic will receive.</p>
            <div className="bubble-wrap"><p className="bubble"></p></div>
            <div className="book__actions">
              <button type="button" className="btn btn--red btn--block" data-send><svg className="i" aria-hidden="true"><use href="#i-mail"/></svg><span data-send-label>Send request</span></button>
              <button type="button" className="btn btn--block" data-edit>Edit answers</button>
            </div>
            {/* The request is emailed to the clinic (lib/runtime.js, CONTACT.bookingKey) */}
            <div className="book__sent" role="status" hidden>
              <p><b>Request sent.</b>The clinic will confirm your time by phone or WhatsApp.</p>
              <button type="button" className="btn btn--block" data-done>Close</button>
            </div>
            <p className="book__fail" role="alert" hidden>Your request didn’t send. Check your internet connection and try again, or call <a href="tel:+923391115121" data-phone-link><span data-phone-text>0339 1115121</span></a>.</p>
            <p className="demo" role="status" hidden>Demo mode: nothing was sent. Add the booking email key (CONTACT.bookingKey) at the top of the script to turn sending on.</p>
          </section>
        </div>
        <div className="book__foot"><button type="submit" className="btn btn--red" data-next>Continue</button></div>
      </form>
    </dialog>
  );
}

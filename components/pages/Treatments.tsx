export default function Treatments() {
  return (
    <section className="page" data-page="treatments" data-title="Treatments | APSI" aria-labelledby="h-tx" hidden>
      <div className="phero">
        <div className="wrap phero__grid">
          <div className="phero__copy">
            <h1 className="h1" id="h-tx" tabIndex={-1}>Hands-on care, chosen for a reason</h1>
            <p className="lead" data-in>This is the signature manual service: deep tissue release, sports massage and the tools used with them, plus the loading plan that makes the change last. The fee for each session is confirmed when you book.</p>
          </div>
          <div className="phero__img" data-in><img src="/assets/img/stock/leg-exam.jpg" alt="Clinician examining a man’s knee" width={1280} height={853} decoding="async" /></div>
        </div>
      </div>
      <div className="wrap">
        <div className="txnav" data-txnav aria-label="Jump to a treatment"></div>
        <div className="txlist" data-txlist></div>
      </div>
    </section>
  );
}

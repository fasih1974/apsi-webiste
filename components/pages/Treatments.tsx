export default function Treatments() {
  return (
    <section className="page" data-page="treatments" data-title="Treatments | APSI" aria-labelledby="h-tx" hidden>
      <div className="phero" data-stage>
        <div className="wrap">
          <div className="phero__copy pe">
            <h1 className="h1" id="h-tx" tabIndex={-1}><span className="ln"><span>Hands-on care,</span></span><span className="ln ln--red"><span>chosen for a reason</span></span></h1>
            <p className="lead" data-in>This is the signature manual service: deep tissue release, sports massage and the tools used with them, plus the loading plan that makes the change last. Use the jumps below. Face and scalp care is a separate page. The fee for each session is confirmed when you book.</p>
          </div>
        </div>
      </div>
      <div className="wrap" data-stage>
        <div className="txnav pe" data-txnav aria-label="Jump to a treatment"></div>
        <div className="txlist" data-txlist></div>
      </div>
    </section>
  );
}

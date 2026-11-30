export default function Brand({ menuLink = false }: { menuLink?: boolean }) {
  return (
    <a className="brand" href="#/" aria-label="APSI home" {...(menuLink ? { 'data-menu-link': '' } : {})}>
      <img src="/assets/logo-mark.svg" width={42} height={30} alt="" />
      <span className="brand__word" aria-hidden="true">
        <span className="brand__a">Advanced</span>
        <span className="brand__b">Physio &amp; Sports</span>
        <span className="brand__c">Injury Ltd</span>
      </span>
    </a>
  );
}

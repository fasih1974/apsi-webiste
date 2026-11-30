import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Brand />
            <p style={{ marginTop: '16px', maxWidth: '26em' }}>Specialist muscle, joint and sports injury care in Islamabad and Rawalpindi. Home visits now, and a DHA Phase 1 clinic opening soon.</p>
          </div>
          <div><h4>Explore</h4><ul role="list"><li><a href="#/body-map">Where it hurts</a></li><li><a href="#/treatments">Hands-on</a></li><li><a href="#/aesthetic">Face &amp; scalp</a></li><li><a href="#/recovery">Recovery</a></li><li><a href="#/about/visits">Home visits</a></li><li><a href="#/about">About</a></li></ul></div>
          <div><h4>Contact</h4><ul role="list"><li><a href="tel:+923391115121" data-phone-link><span data-phone-text>0339 1115121</span></a></li><li><a href="https://www.instagram.com/apsi.pk/" data-social="pk">@apsi.pk</a></li><li><a href="https://www.instagram.com/apsi.health/" data-social="health">@apsi.health</a></li><li>DHA Phase 1, Islamabad</li></ul></div>
          <div><h4>Sources</h4><ul role="list"><li><a href="https://apsi-site.vercel.app/research.html" target="_blank" rel="noopener">Evidence library</a></li><li>3D anatomy: BodyParts3D, CC BY 4.0</li></ul></div>
        </div>
        <div className="footer__base"><p>© 2026 Advanced Physio &amp; Sports Injury Ltd. General information, not a diagnosis.</p><p>Photos from Unsplash show models, not patients or staff.</p></div>
      </div>
    </footer>
  );
}

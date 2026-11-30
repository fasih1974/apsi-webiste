import Brand from './Brand';

export default function MobileMenu() {
  return (
    <dialog className="menu" id="menu" aria-label="Menu">
      <div className="menu__top">
        <Brand menuLink />
        <div className="menu__tools">
          <button type="button" className="icon-btn theme-btn" aria-label="Switch between dark and light mode" title="Dark / light mode"><svg className="i i-moon" aria-hidden="true"><use href="#i-moon"/></svg><svg className="i i-sun" aria-hidden="true"><use href="#i-sun"/></svg></button>
          <button type="button" className="icon-btn" data-menu-close aria-label="Close menu"><svg className="i" aria-hidden="true"><use href="#i-close"/></svg></button>
        </div>
      </div>
      <nav aria-label="Menu">
        <a href="#/" data-menu-link>Home</a>
        <a href="#/body-map" data-menu-link>Where it hurts</a>
        <a href="#/treatments" data-menu-link>Hands-on</a>
        <a href="#/recovery" data-menu-link>Recovery</a>
        <a href="#/aesthetic" data-menu-link>Face &amp; scalp</a>
        <a href="#/about" data-menu-link>About</a>
      </nav>
      <div className="menu__actions">
        <button type="button" className="btn btn--red btn--block" data-book>Book an assessment</button>
        <a className="btn btn--block" href="tel:+923391115121" data-phone-link><svg className="i" aria-hidden="true"><use href="#i-phone"/></svg>Call the clinic</a>
      </div>
    </dialog>
  );
}

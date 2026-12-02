import Brand from './Brand';

export default function Header() {
  return (
    <header className="header" id="header">
      <div className="header__in">
        <Brand />
        <nav className="nav" aria-label="Main">
          <span className="nav__pill" aria-hidden="true"></span>
          <a href="#/">Home</a>
          <a href="#/body-map">Where it hurts</a>
          <a href="#/treatments">Hands-on</a>
          <a href="#/recovery">Recovery</a>
          <a href="#/aesthetic">Face &amp; scalp</a>
          <a href="#/about">About</a>
        </nav>
        <div className="header__actions">
          <button type="button" className="icon-btn theme-btn" aria-label="Switch between dark and light mode" title="Dark / light mode"><svg className="i i-moon" aria-hidden="true"><use href="#i-moon"/></svg><svg className="i i-sun" aria-hidden="true"><use href="#i-sun"/></svg></button>
          <a className="phone-link" href="tel:+923391115121" data-phone-link aria-label="Call the clinic, 0339 1115121"><svg className="i" aria-hidden="true"><use href="#i-phone"/></svg><span data-phone-text>0339 1115121</span></a>
          <button type="button" className="btn btn--red btn--sm" data-book>Book</button>
          <button type="button" className="icon-btn menu-btn" aria-label="Open menu" aria-haspopup="dialog"><svg className="i" aria-hidden="true"><use href="#i-menu"/></svg></button>
        </div>
      </div>
    </header>
  );
}

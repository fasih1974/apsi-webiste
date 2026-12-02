import Sprites from '@/components/Sprites';
import Chrome from '@/components/Chrome';
import Header from '@/components/Header';
import Home from '@/components/pages/Home';
import Treatments from '@/components/pages/Treatments';
import BodyMap from '@/components/pages/BodyMap';
import Recovery from '@/components/pages/Recovery';
import Aesthetic from '@/components/pages/Aesthetic';
import About from '@/components/pages/About';
import Footer from '@/components/Footer';
import BookingDrawer from '@/components/BookingDrawer';
import MobileMenu from '@/components/MobileMenu';
import SiteRuntime from '@/components/SiteRuntime';

export default function Page() {
  return (
    <>
      <Sprites />
      <a className="skip" href="#app">Skip to content</a>
      <Chrome />
      <Header />
      {/* Page-change scan (animated by the runtime) */}
      <div className="wipe" aria-hidden="true">
        <div className="wipe__panel"></div>
        <div className="wipe__label"></div>
        <div className="wipe__line"></div>
      </div>

      <main className="app" id="app" tabIndex={-1}>
        <Home />
        <Treatments />
        <BodyMap />
        <Recovery />
        <Aesthetic />
        <About />
      </main>

      <Footer />
      <BookingDrawer />
      <MobileMenu />
      <SiteRuntime />
    </>
  );
}

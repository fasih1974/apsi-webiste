import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'APSI | Physio & Sports Injury Care in Islamabad',
  description:
    'Specialist physiotherapy and sports injury care in Islamabad. Hands-on treatment, a written rehab plan, and home visits available now. DHA Phase 1 clinic opening soon.',
  icons: { icon: { url: '/assets/logo-mark.svg', type: 'image/svg+xml' } }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFFFFF'
};

/* Two layouts:
   - Laptops, desktops and tablets held sideways: the whole site is laid out on a fixed
     1536px-wide canvas and scaled to fill the screen width, so text, cards and the 3D
     figure keep the same size relative to the screen on every laptop.
   - Phones (either way round) and tablets held upright: the phone layout, at the
     screen's real size (the @media block at the end of globals.css, same query as PHONE).
   CSS uses var(--vw) / var(--vh) instead of vw / vh / svh / dvh, because the browser
   would scale those units a second time on the canvas.
   --vw / --vh = 1% of the layout width / height. window.UI_SCALE = screen pixels per
   layout pixel, window.STAGE_H = the layout height, for the 3D stage.
   data-layout on <html> ("phone" or "desktop") tells the runtime which layout is on.
   data-theme="light" is the default; visitors who pick dark mode keep it. */
const fitScript = `
(function () {
  var DESIGN_WIDTH = 1536;
  var PHONE = window.matchMedia('(max-width: 999px), (orientation: portrait) and (max-width: 1199px)');
  var root = document.documentElement;
  function fitToScreen() {
    var phone = PHONE.matches;
    var screenWidth = phone ? root.clientWidth : Math.max(root.clientWidth, window.innerWidth || 0);
    var scale = phone ? 1 : screenWidth / DESIGN_WIDTH;
    if (!scale || !isFinite(scale)) return;
    var screenH = root.clientHeight / scale;
    root.dataset.layout = phone ? 'phone' : 'desktop';
    window.UI_SCALE = scale;
    window.STAGE_H = screenH;
    root.style.setProperty('--ui-scale', scale);
    root.style.setProperty('--vw', ((phone ? screenWidth : DESIGN_WIDTH) / 100) + 'px');
    root.style.setProperty('--vh', (screenH / 100) + 'px');
  }
  fitToScreen();
  // Dark / light mode: use the visitor's last choice (light by default), before the page paints
  var theme = 'light';
  try { if (localStorage.getItem('apsi-theme') === 'dark') theme = 'dark'; } catch (e) {}
  if (theme === 'light') root.dataset.theme = 'light';
  document.addEventListener('DOMContentLoaded', fitToScreen);
  window.addEventListener('resize', fitToScreen);
  window.addEventListener('orientationchange', fitToScreen);
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Newsreader (serif) for headings, Instrument Sans for text and buttons */}
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=Newsreader:opsz,wght@6..72,400..700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: fitScript }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

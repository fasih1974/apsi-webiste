import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'APSI | Physio & Sports Injury Care in Islamabad',
  description:
    'Specialist physiotherapy and sports injury care in Islamabad. Hands-on treatment, a written rehab plan, and home visits available now. DHA Phase 1 clinic opening soon.',
  icons: { icon: { url: '/assets/logo-mark.svg', type: 'image/svg+xml' } }
};

// Fixed-size layout: phones/tablets render the full 1536px-wide page and shrink it to fit.
// initialScale must be cleared: Next.js adds initial-scale=1 by default, which makes phones
// open the page at 100% and show only its top-left corner instead of fitting the width.
export const viewport: Viewport = {
  width: 1536,
  initialScale: undefined,
  viewportFit: 'cover',
  themeColor: '#0A1420'
};

/* Same look on every screen (laptop, TV, phone):
   the whole site is laid out on a fixed 1536px-wide canvas and then scaled
   up or down to fill the screen width, so text, icons, cards and the 3D
   figure keep exactly the same size relative to the screen everywhere.
   CSS uses var(--vw) / var(--vh) instead of vw / vh / svh / dvh, because
   the browser would scale those units a second time.

   Tall screens (phones and tablets held upright) would otherwise stretch every
   screen-height section and the 3D figure far beyond the laptop design. So the
   layout height is capped at a laptop shape, 16:9 (MAX_RATIO x the width):
   --vh       = 1% of that capped height. Sections, the 3D figure and pinned panels use it.
   --vh-full  = 1% of the real screen height. Only full-screen overlays (booking, menu)
                and the extra length pinned sections need on tall screens use it.
   window.STAGE_H = the capped height in canvas px, for the 3D stage. */
const fitScript = `
(function () {
  var DESIGN_WIDTH = 1536, MAX_RATIO = 0.5625;
  var root = document.documentElement;
  function fitToScreen() {
    var screenWidth = Math.max(root.clientWidth, window.innerWidth || 0);
    var scale = screenWidth / DESIGN_WIDTH;
    if (!scale || !isFinite(scale)) return;
    var screenH = root.clientHeight / scale, stageH = Math.min(screenH, DESIGN_WIDTH * MAX_RATIO);
    window.UI_SCALE = scale;
    window.STAGE_H = stageH;
    root.style.setProperty('--ui-scale', scale);
    root.style.setProperty('--vw', (DESIGN_WIDTH / 100) + 'px');
    root.style.setProperty('--vh', (stageH / 100) + 'px');
    root.style.setProperty('--vh-full', (screenH / 100) + 'px');
  }
  fitToScreen();
  // Dark / light mode: use the visitor's last choice (dark by default), before the page paints
  try { if (localStorage.getItem('apsi-theme') === 'light') root.dataset.theme = 'light'; } catch (e) {}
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
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500..900&family=Figtree:wght@400..800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: fitScript }} />
        <link rel="preload" href="/assets/anatomy/anatomy.bin" as="fetch" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

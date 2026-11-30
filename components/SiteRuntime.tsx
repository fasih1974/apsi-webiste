'use client';

import { useEffect } from 'react';

let started = false;

/** Starts the 3D stage, router, scroll effects and booking drawer once the markup is mounted. */
export default function SiteRuntime() {
  useEffect(() => {
    if (started) return;
    started = true;
    import('@/lib/runtime').then((m) => m.initApp());
  }, []);
  return null;
}

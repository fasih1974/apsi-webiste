import type { CSSProperties } from 'react';

const LAYERS = [
  { key: 'muscle', label: 'Muscles', color: '#E0313F' },
  { key: 'nerve', label: 'Nerves', color: '#E3AD24' },
  { key: 'bone', label: 'Skeleton', color: '#ECE6D8' }
];

export default function LayerToggles() {
  return (
    <div className="layers" role="group" aria-label="Anatomy layers">
      {LAYERS.map((l) => (
        <button key={l.key} type="button" className="layer" data-layer={l.key} aria-pressed="true" style={{ '--c': l.color } as CSSProperties}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

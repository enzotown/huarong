import { useEffect, useState } from 'react';
import { sounds } from './sounds.js';

export default function Board({ tiles, n, hint, locked, onTile }) {
  const [shake, setShake] = useState(-1);
  const hole = tiles.indexOf(0);
  const hr = Math.floor(hole / n), hc = hole % n;

  // Ledtråd: pulsera på den lägsta brickan som inte står rätt än.
  let next = 0;
  if (hint) for (let v = 1; v < n * n; v++) if (tiles[v - 1] !== v) { next = v; break; }

  function tap(i) {
    if (locked) return;
    if (!onTile(i)) {
      setShake(i); sounds.bad();
      setTimeout(() => setShake(-1), 350);
    }
  }

  useEffect(() => {
    function key(e) {
      const map = { ArrowLeft: hole + 1, ArrowRight: hole - 1, ArrowUp: hole + n, ArrowDown: hole - n };
      const i = map[e.key];
      if (i == null || i < 0 || i >= n * n) return;
      if ((e.key === 'ArrowLeft' && hc === n - 1) || (e.key === 'ArrowRight' && hc === 0)) return;
      e.preventDefault(); tap(i);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <div className="board" style={{ '--n': n }}>
      <div className="cells" aria-hidden="true">
        {Array.from({ length: n * n }, (_, i) => (
          <div key={i} className="cell">{(i + 1) % (n * n) || ''}</div>
        ))}
      </div>
      {tiles.map((v, i) => v !== 0 && (
        <button
          key={v}
          className={[
            'tile',
            v === i + 1 ? 'right' : '',
            Math.floor(i / n) === hr || i % n === hc ? 'can' : '',
            shake === i ? 'shake' : '',
            hint && v === next ? 'hint' : '',
          ].join(' ')}
          style={{ '--r': Math.floor(i / n), '--c': i % n }}
          onClick={() => tap(i)}
          aria-label={`Bricka ${v}${v === i + 1 ? ', står rätt' : ''}`}
        >
          <span className="face">
            {v}
            {v === i + 1 && <span className="tick" aria-hidden="true">✓</span>}
          </span>
        </button>
      ))}
    </div>
  );
}

import { fmtTime } from './game.js';

const COLORS = ['#c8442c', '#e0a437', '#2e7d5b', '#f3e9dc'];

export default function Win({ stars, ms, moves, record, hasNext, onAgain, onNext, onHome }) {
  return (
    <div className="win" role="dialog" aria-label="Du klarade pusslet">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 7.3) % 100}%`, animationDelay: `${(i % 7) * 0.18}s`, background: COLORS[i % 4] }} />
        ))}
      </div>
      <div className="win-card">
        <div className="stars" aria-label={`${stars} av 3 stjärnor`}>
          {[0, 1, 2].map((i) => <span key={i} className={i < stars ? 'lit' : ''}>★</span>)}
        </div>
        <h2>{record ? '🏅 Nytt rekord!' : 'Du klarade det!'}</h2>
        <p>Tid: {fmtTime(ms)} · Drag: {moves}</p>
        <button className="primary" onClick={onAgain}>En gång till</button>
        {hasNext && <button className="primary alt" onClick={onNext}>Nästa nivå →</button>}
        <button className="ghost" onClick={onHome}>Välj nivå</button>
      </div>
    </div>
  );
}

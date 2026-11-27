import { useEffect, useState } from 'react';
import Board from './Board.jsx';
import Story from './Story.jsx';
import Win from './Win.jsx';
import { LEVELS, shuffle, slide, isSolved, loadSave, storeSave, fmtTime } from './game.js';
import { say, setSound, sounds } from './sounds.js';

export default function App() {
  const [save, setSave] = useState(loadSave);
  const [screen, setScreen] = useState('home');
  const [level, setLevel] = useState(1);
  const [tiles, setTiles] = useState([]);
  const [moves, setMoves] = useState(0);
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [now, setNow] = useState(0);
  const [won, setWon] = useState(false);
  const [record, setRecord] = useState(false);
  const [hint, setHint] = useState(false);
  const [story, setStory] = useState(false);
  const soundOn = save.sound !== false;
  const n = LEVELS[level].n;

  useEffect(() => { setSound(soundOn); }, [soundOn]);
  useEffect(() => {
    if (screen !== 'play' || !start || won) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [screen, start, won]);

  const elapsed = start ? (end ?? now) - start : 0;

  function updateSave(patch) {
    setSave((s) => { const next = { ...s, ...patch }; storeSave(next); return next; });
  }
  const toggleSound = () => updateSave({ sound: !soundOn });

  function startRound(idx) {
    setLevel(idx);
    setTiles(shuffle(LEVELS[idx].n, LEVELS[idx].shuffle));
    setMoves(0); setStart(null); setEnd(null); setNow(0);
    setWon(false); setRecord(false);
    setScreen('play');
  }

  function onTile(i) {
    if (won) return false;
    const res = slide(tiles, i, n);
    if (!res) return false;
    const t0 = start ?? Date.now();
    if (!start) { setStart(t0); setNow(t0); }
    setTiles(res.tiles);
    setMoves((m) => m + res.moved);
    sounds.slide();
    if (isSolved(res.tiles)) finish(t0, moves + res.moved);
    return true;
  }

  function finish(t0, finalMoves) {
    const ms = Date.now() - t0;
    setEnd(Date.now()); setWon(true);
    const best = save.best?.[n] ?? {};
    const rec = best.time == null || ms < best.time;
    setRecord(rec);
    updateSave({
      wins: (save.wins ?? 0) + 1,
      best: {
        ...save.best,
        [n]: {
          time: rec ? ms : best.time,
          moves: best.moves == null ? finalMoves : Math.min(best.moves, finalMoves),
        },
      },
    });
    sounds.win();
    say(rec ? 'rekord' : 'bra', rec ? 'Wow! Nytt rekord!' : 'Bra jobbat! Du klarade pusslet!');
  }

  const soundBtn = (
    <button className="icon-btn" onClick={toggleSound} aria-label={soundOn ? 'Stäng av ljud' : 'Sätt på ljud'}>
      {soundOn ? '🔊' : '🔇'}
    </button>
  );

  if (screen === 'home') {
    return (
      <main className="game home">
        <header className="topbar">
          <span className="kotten-space" aria-hidden="true" />
          <h1>Huarong-pusslet</h1>
          {soundBtn}
        </header>
        <button className="hero" onClick={() => say('hej', 'Hej! Välkommen till Huarong-pusslet. Välj en nivå och kör!')} aria-label="Tryck för en hälsning">
          <img src={import.meta.env.BASE_URL + 'bilder/ikon.svg'} alt="En glad röd pusselbricka" width="110" />
        </button>
        <p className="tagline">Kinas kluriga nummerpussel – ordna siffrorna!</p>
        <div className="levels">
          {LEVELS.map((L, i) => {
            const b = save.best?.[L.n];
            return (
              <button key={L.n} className="level-card" onClick={() => startRound(i)}>
                <span className="level-name">{L.name}</span>
                <span className="level-sub">{L.sub}</span>
                <span className="level-best">{b?.time != null ? `Rekord ${fmtTime(b.time)} · ${b.moves} drag` : 'Inget rekord än'}</span>
              </button>
            );
          })}
        </div>
        <div className="row">
          <button className="ghost" onClick={() => say('sa', 'Tryck på en bricka bredvid hålet, så glider den dit. Ordna siffrorna i rätt ordning, rad för rad. Du fixar det!')}>🔉 Gör så här</button>
          <button className="ghost" onClick={() => setStory((s) => !s)}>📜 Sagan om Huarong</button>
        </div>
        {story && <Story />}
        <p className="wins">🏆 Vinster: {save.wins ?? 0}</p>
      </main>
    );
  }

  const par = LEVELS[level].par;
  const stars = moves <= par ? 3 : moves <= par * 2 ? 2 : 1;
  return (
    <main className="game play">
      <header className="topbar">
        <button className="ghost back" onClick={() => setScreen('home')}>← Nivåer</button>
        <div className="clock">{fmtTime(elapsed)}</div>
        {soundBtn}
      </header>
      <Board tiles={tiles} n={n} hint={hint} locked={won} onTile={onTile} />
      <div className="hud">
        <span className="chip static">Drag: {moves}</span>
        <button className={hint ? 'chip on' : 'chip'} onClick={() => setHint((h) => !h)}>💡 Ledtråd</button>
        <button className="chip" onClick={() => startRound(level)}>🔀 Blanda om</button>
      </div>
      <p className="goal">Ordna 1–{n * n - 1} rad för rad – tom ruta sist. Tryck på en bricka i hålets rad eller kolumn!</p>
      {won && (
        <Win
          stars={stars} ms={elapsed} moves={moves} record={record}
          hasNext={level < LEVELS.length - 1}
          onAgain={() => { startRound(level); say('igen', 'En gång till! Du blir snabbare för varje gång.'); }}
          onNext={() => startRound(level + 1)}
          onHome={() => setScreen('home')}
        />
      )}
    </main>
  );
}

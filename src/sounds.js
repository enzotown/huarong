// Ljud: Web Audio-toner + inspelade svenska linjer (public/ljud/*.mp3).
let ctx, playing, on = true;

export function setSound(v) {
  on = v;
  if (!v) {
    playing?.pause();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
}

export function tone(notes) {
  if (!on) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    let at = ctx.currentTime;
    for (const [hz, s] of notes) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.15, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + s);
      o.connect(g).connect(ctx.destination);
      o.start(at); o.stop(at + s); at += s * 0.8;
    }
  } catch { /* ljud blockerat */ }
}

export const sounds = {
  slide: () => tone([[540, 0.05]]),
  bad: () => tone([[210, 0.12]]),
  win: () => tone([[660, 0.12], [880, 0.12], [1175, 0.3]]),
};

export function say(id, text) {
  if (!on) return;
  playing?.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const fallback = () => {
    if (!text || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'sv-SE'; u.rate = 0.9;
    speechSynthesis.speak(u);
  };
  if (!id) return fallback();
  playing = new Audio(`${import.meta.env.BASE_URL}ljud/${id}.mp3`);
  playing.play().catch(fallback);
}

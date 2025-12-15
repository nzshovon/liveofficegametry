class AudioService {
  ctx: AudioContext | null = null;
  unlocked: boolean = false;

  constructor() {
    // Lazy init
  }

  private ac() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.ctx;
  }

  unlock() {
    if (this.unlocked) return;
    const c = this.ac();
    if (c.state === 'suspended') {
      c.resume();
    }
    const o = c.createOscillator();
    const g = c.createGain();
    g.gain.value = 0;
    o.connect(g).connect(c.destination);
    o.start(0);
    o.stop(c.currentTime + 0.01);
    this.unlocked = true;
  }

  private beep(freq: number, dur: number, type: OscillatorType, gainVal: number = 0.06) {
    try {
      const c = this.ac();
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.value = gainVal;
      o.connect(g).connect(c.destination);
      const t = c.currentTime;
      o.start(t);
      o.stop(t + dur);
    } catch (e) {
      console.warn("Audio play failed", e);
    }
  }

  correct() { this.beep(980, 0.09, 'square'); }
  wrong() { this.beep(220, 0.12, 'sawtooth', 0.08); }
  click() { this.beep(520, 0.05, 'square'); }
  timesUp() {
    this.beep(180, 0.08, 'sine', 0.07);
    setTimeout(() => this.beep(140, 0.1, 'sine', 0.07), 90);
  }
  finish() {
    [523, 659, 784].forEach((f, i) => 
      setTimeout(() => this.beep(f, 0.12, 'triangle', 0.05), i * 80)
    );
  }
}

export const audio = new AudioService();
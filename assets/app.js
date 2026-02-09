/**
 * GRA - ARG Horror - huser6666666
 * Shared utilities: storage, validation, navigation
 */

const GRA = {
  storageKey: 'gra_progress',
  codes: {
    ring: '1998',        // The Ring (film) year
    room: '302',         // Silent Hill room / horror ref
    tape: '7days',       // Ring: 7 days
    name: 'huser6666666',
    jacob: 'ladder',     // Jacob's Ladder
    number: '47',        // Shutter Island / random horror ref
    final: 'GRA_ESCAPE'
  },

  getProgress() {
    try {
      const d = localStorage.getItem(this.storageKey);
      return d ? JSON.parse(d) : { step: 0, unlocked: [] };
    } catch {
      return { step: 0, unlocked: [] };
    }
  },

  setProgress(step, unlocked = []) {
    const p = this.getProgress();
    p.step = Math.max(p.step, step);
    p.unlocked = [...new Set([...(p.unlocked || []), ...unlocked])];
    localStorage.setItem(this.storageKey, JSON.stringify(p));
  },

  validate(code, expected) {
    const n = (code || '').toString().trim().toLowerCase();
    const e = (expected || '').toString().trim().toLowerCase();
    return n === e;
  },

  redirect(path) {
    window.location.href = path;
  },

  // Console easter egg
  logSecret() {
    console.log(
      '%c[GRA] huser6666666 vous observe.',
      'color:#8b0000;font-family:monospace;font-size:14px;'
    );
    console.log(
      '%cLes réponses sont parfois dans le code. Ou dans les refs.',
      'color:#666;font-size:11px;'
    );
    console.log(
      '%cCurieux ? Essaie d’ouvrir /secret.html',
      'color:#333;font-size:10px;'
    );
  }
};

// Optional: run on load
if (typeof window !== 'undefined') {
  window.GRA = GRA;
}

/* ==========================================================================
   SHRI HRITHIK ROSHAN JI SANCTUM  |  Order of the Sixth Thumb
   A wholly fictional, fan-made devotional-satire single-page application.
   Vanilla JS. No dependencies. State persists in localStorage.
   ========================================================================== */

(() => {
  'use strict';

  const STORE_KEY = 'hrj-sanctum-v3';

  /* ------------------------------------------------------------------ *
   *  Canon data
   * ------------------------------------------------------------------ */

  const RANKS = [
    { at: 0,    title: 'Acolyte of the Aisle Seat',     note: 'You have merely glimpsed the marquee.' },
    { at: 60,   title: 'Dhoop-Bearer',                  note: 'The incense knows your name now.' },
    { at: 150,  title: 'Bearer of the Sixth Thumb',     note: 'One hand raised, all doubt dissolved.' },
    { at: 300,  title: 'Jadoo Adept',                   note: 'The blue light answers when you call.' },
    { at: 500,  title: 'Krrish Vanguard',               note: 'You have leapt where no fan has leapt.' },
    { at: 800,  title: 'Sanctum Elder',                 note: 'The altar asks for your opinion.' },
    { at: 1200, title: 'Sixth Thumb Incarnate',         note: 'The cycle is complete. Go dance.' }
  ];

  const OFFERINGS = [
    { id: 'dhoop',  icon: '🪔', name: 'Light the Dhoop',     desc: 'One stick, smokeless, golden.',  pts: 12, verb: 'The dhoop catches. The sanctum smells of sandalwood and destiny.' },
    { id: 'coin',   icon: '🪙', name: 'Silver Sikke',        desc: 'A coin stamped with a thumb.',  pts: 18, verb: 'The coin rings once. Somewhere, a chorus hums.' },
    { id: 'mudra',  icon: '🤙', name: 'The Sixth Mudra',     desc: 'Thumb out. Wrist loose.',       pts: 22, verb: 'The mudra lands. The floor briefly becomes a dance floor.' },
    { id: 'lovely', icon: '💫', name: 'Chant "Lovely"',      desc: 'The word that ends all words.', pts: 15, verb: '"Lovely." The word echoes off the marble and comes back warmer.' }
  ];

  const AVATARS = [
    {
      id: 'rohit', numeral: 'I', icon: '🌊', name: 'Rohit — The First Advent',
      source: 'Kaho Naa... Pyaar Hai (2000)',
      epithet: 'He who arrived on a scooter and rewrote the decade.',
      gift: 'Overnight charisma; the ability to make rain look choreographed.',
      stats: { Presence: 10, Dance: 9, Emotion: 8, Action: 7, Jadoo: 6 },
      blessing: 'You will be recognised in a room you have not yet entered.'
    },
    {
      id: 'amaan', numeral: 'II', icon: '🕯️', name: 'Amaan — The Grief-Bearer',
      source: 'Fiza (2000)',
      epithet: 'He carried a silence so heavy it earned a film festival.',
      gift: 'The ability to hold the room still for four full seconds.',
      stats: { Presence: 7, Dance: 6, Emotion: 10, Action: 6, Jadoo: 6 },
      blessing: 'Your quiet is not emptiness. It is rehearsal.'
    },
    {
      id: 'rohan', numeral: 'III', icon: '🥂', name: 'Rohan — The Golden Heir',
      source: 'Kabhi Khushi Kabhie Gham (2001)',
      epithet: 'He danced through a family schism and won.',
      gift: 'Diplomacy through choreography; unshakeable hair.',
      stats: { Presence: 9, Dance: 9, Emotion: 8, Action: 6, Jadoo: 7 },
      blessing: 'Say "lovely" at the exact right moment and the argument ends.'
    },
    {
      id: 'rohitMehra', numeral: 'IV', icon: '👽', name: 'Rohit Mehra — Koi Mil Gaya',
      source: 'Koi... Mil Gaya (2003)',
      epithet: 'He befriended the sky and the sky stayed.',
      gift: 'Instant friendship with anything that glows.',
      stats: { Presence: 9, Dance: 8, Emotion: 10, Action: 7, Jadoo: 10 },
      blessing: 'Something small and blue will believe in you today.'
    },
    {
      id: 'karan', numeral: 'V', icon: '🏔️', name: 'Karan — The Ascent',
      source: 'Lakshya (2004)',
      epithet: 'He climbed until the mountain admitted defeat.',
      gift: 'Aim so precise the horizon adjusts.',
      stats: { Presence: 8, Dance: 6, Emotion: 9, Action: 9, Jadoo: 7 },
      blessing: 'The summit is not a place. It is the day you stop quitting.'
    },
    {
      id: 'krrish', numeral: 'VI', icon: '⚡', name: 'Krrish — The Masked One',
      source: 'Krrish (2006)',
      epithet: 'The sixth thumb became a fist against the sky.',
      gift: 'Superhuman leaps; a mask that hides nothing important.',
      stats: { Presence: 10, Dance: 8, Emotion: 8, Action: 10, Jadoo: 9 },
      blessing: 'The wind will carry you exactly as far as you are brave.'
    },
    {
      id: 'aryan', numeral: 'VII', icon: '🕶️', name: 'Aryan — Mr. A',
      source: 'Dhoom 2 (2006)',
      epithet: 'He stole the film, then stole the frame it was in.',
      gift: 'Perfect disguises, impossible sand choreography.',
      stats: { Presence: 10, Dance: 10, Emotion: 6, Action: 9, Jadoo: 6 },
      blessing: 'Be someone else for a day. Notice how much of you remains.'
    },
    {
      id: 'akbar', numeral: 'VIII', icon: '👑', name: 'Akbar — The Throne of Hearts',
      source: 'Jodhaa Akbar (2008)',
      epithet: 'He ruled by listening. The empire did the rest.',
      gift: 'Sovereign calm; a jawline with jurisdiction.',
      stats: { Presence: 10, Dance: 7, Emotion: 9, Action: 8, Jadoo: 7 },
      blessing: 'The crown is heaviest on the head that refuses to bow.'
    },
    {
      id: 'arjun', numeral: 'IX', icon: '🐂', name: 'Arjun — The Road-Brother',
      source: 'Zindagi Na Milegi Dobara (2011)',
      epithet: 'He learned to breathe in a country that forgot how.',
      gift: 'Deadpan comedy; the courage to leap from a great height.',
      stats: { Presence: 8, Dance: 8, Emotion: 9, Action: 7, Jadoo: 8 },
      blessing: 'The sea will forgive you for waiting this long.'
    },
    {
      id: 'anand', numeral: 'X', icon: '📐', name: 'Anand — The Giver',
      source: 'Super 30 (2019)',
      epithet: 'He built a ladder from other people\'s dream.',
      gift: 'Teaching; thirty children at a time, all of them yours.',
      stats: { Presence: 9, Dance: 5, Emotion: 10, Action: 7, Jadoo: 9 },
      blessing: 'Knowledge given away doubles. This is the only proven miracle.'
    }
  ];

  const PAD_NOTES = [
    { note: 'Sa',  freq: 261.63, syllable: 'OM' },
    { note: 'Re',  freq: 293.66, syllable: 'HREEM' },
    { note: 'Ga',  freq: 329.63, syllable: 'KREEM' },
    { note: 'Ma',  freq: 349.23, syllable: 'SHREEM' },
    { note: 'Pa',  freq: 392.00, syllable: 'JADOO' },
    { note: 'Dha', freq: 440.00, syllable: 'LOVELY' },
    { note: 'Ni',  freq: 493.88, syllable: 'HRIT' },
    { note: "Sa'", freq: 523.25, syllable: 'SIXTH THUMB' }
  ];

  const RITES = [
    { id: 'dhoop',   icon: '🪔', title: 'Light the sacred dhoop',        desc: 'One stick. One breath. The altar wakes.' },
    { id: 'chant',   icon: '📿', title: 'Chant "Krrish" thrice',         desc: 'Audible, or merely sincere.' },
    { id: 'mudra',   icon: '🤙', title: 'Offering the Sixth Mudra',      desc: 'Thumb extended toward the middle distance.' },
    { id: 'coin',    icon: '🪙', title: 'Place a silver sikke',          desc: 'No real currency is ever accepted or requested.' },
    { id: 'oracle',  icon: '🔮', title: 'Consult the Oracle of Lovely',  desc: 'Ask nothing. Receive everything.' },
    { id: 'jadoo',   icon: '🎹', title: 'Sound the Jadoo scale',         desc: 'All eight syllables, in order or in chaos.' },
    { id: 'patron',  icon: '🌟', title: 'Choose your patron avatar',     desc: 'From the Dashavatara of the Sanctum.' },
    { id: 'passport',icon: '🪪', title: 'Take initiation',               desc: 'Receive your devotee passport and cult ID.' },
    { id: 'satsang', icon: '🕊️', title: 'Speak in the Satsang',          desc: 'Leave one lovely thing behind.' }
  ];

  const RELICS = [
    { id: 'thumb',  icon: '👍', name: 'The Sixth Thumb Relic',        desc: 'A brass cast of the digit that started the order.', cost: 120 },
    { id: 'tile',   icon: '🪩', name: 'Silver Dance-Floor Tile',      desc: 'Certified slippery. Certified blessed.',            cost: 90 },
    { id: 'mask',   icon: '🎭', name: 'Krrish Mask Fragment',         desc: 'Non-functional. Emotionally essential.',            cost: 320 },
    { id: 'chip',   icon: '📡', name: "Jadoo's Communicator",         desc: 'No signal. Excellent reception anyway.',            cost: 260 },
    { id: 'helmet', icon: '⛑️', name: 'Helmet of the First Advent',   desc: 'Worn once, on a scooter, in the rain.',             cost: 150 },
    { id: 'watch',  icon: '⌚', name: "Mr. A's Chronograph",          desc: 'Always reads eleven past lovely.',                  cost: 300 },
    { id: 'script', icon: '📜', name: 'The Koi Mil Gaya Scroll',      desc: 'Hand-copied. Legibly glowing.',                     cost: 210 },
    { id: 'flute',  icon: '🪈', name: 'Flute of the Tenth Avatar',    desc: 'One note: the sound of a full classroom.',          cost: 180 }
  ];

  const ORACLE_TEMPLATES = [
    'The sixth thumb is raised in your direction, {name}. Today, {lovely}.',
    'You asked the sky for a sign, {name}. It sent back the word "{lovely}" and went back to work.',
    '{name}, the dhoop has burned down to a question: {question}. The answer is a small blue light, and it is standing behind you.',
    'A stranger will say "lovely" within three days, {name}. When they do, do not thank them. Thank the thumb.',
    'The sanctum has reviewed your file, {name}. Verdict: {lovely}. Recommendation: keep dancing.',
    '{name}, you are one leap away from the version of yourself that already landed. Jump on a Thursday.',
    'Your patron avatar has noticed you, {name}. They are pretending not to. {lovely} anyway.',
    'There is a silver coin in your future. It is not currency. It is a promise to be generous at an inconvenient time.',
    'The Oracle sees your calendar, {name}. It suggests you delete one obligation and add one dance.',
    'Do not chase the song, {name}. Stand still in the middle of the floor and let the song find you. It is looking.',
    'Today\'s mudra is the Sixth: thumb out, shoulders soft. Point it at the thing you are afraid of, {name}, then walk past it.',
    'The mountain has been informed of your arrival, {name}. It has chosen to be climbable. Be polite.',
    'Love arrives disguised as a film you almost skipped, {name}. Sit in the second row. Bring tissues. Say "lovely".',
    'A small being with a glowing finger believes in you, {name}. This is not a metaphor. Keep the window open.',
    'The Order has voted, {name}. You are not late. You are precisely on time for the second half of your own life.',
    'Your blessing has been back-ordered since 2000, {name}. It shipped this morning. Signature not required.'
  ];

  const TRIVIA = [
    { q: 'Which 2003 film introduced the sanctum\'s beloved blue visitor, Jadoo?', options: ['Krrish', 'Koi... Mil Gaya', 'Lakshya', 'Fiza'], answer: 1, note: 'Jadoo first appeared in Koi... Mil Gaya (2003), later returning in Krrish.' },
    { q: 'In Dhoom 2 (2006), what is Hrithik\'s character best known as?', options: ['Karan', 'Mr. A', 'Akbar', 'Amaan'], answer: 1, note: 'Aryan, alias Mr. A, the brilliant and impossibly choreographed thief.' },
    { q: 'Which film features the character Rohit Mehra as a father?', options: ['Krrish', 'Kaho Naa... Pyaar Hai', 'Super 30', 'Kabhi Khushi Kabhie Gham'], answer: 0, note: 'Krrish (2006) continues Rohit Mehra\'s story in the superhero years.' },
    { q: 'Zindagi Na Milegi Dobara follows three friends through which country?', options: ['Italy', 'Spain', 'Greece', 'Morocco'], answer: 1, note: 'The road trip runs through Spain, including the Tomatina festival.' },
    { q: 'In Super 30, Anand Kumar prepares students for which exam?', options: ['NEET', 'IIT-JEE', 'CAT', 'IAS'], answer: 1, note: 'The film dramatises coaching for the IIT-JEE entrance examination.' },
    { q: 'Akbar in Jodhaa Akbar is shown as a ruler who governs primarily through what?', options: ['Conquest', 'Listening and diplomacy', 'Trade', 'Fear'], answer: 1, note: 'The film foregrounds dialogue, tolerance and political marriage.' },
    { q: 'Lakshya (2004) places Karan Shergill in which institution?', options: ['The Indian Army', 'The Navy', 'The Air Force', 'The Police'], answer: 0, note: 'Karan joins the Indian Army and finds his purpose on the climb.' },
    { q: 'The Order of the Sixth Thumb is, factually speaking, what?', options: ['A registered religion', 'A real charity', 'A fictional fan-made joke', 'A political party'], answer: 2, note: 'This entire sanctum is affectionate fan fiction, not an actual organisation of any kind.' }
  ];

  const SEED_POSTS = [
    { author: 'Brother Anil', sigil: '✋', text: 'Lit three dhoop sticks and watched the smoke make the shape of a thumb. The sanctum is real, friends.', ts: Date.now() - 1000 * 60 * 60 * 26 },
    { author: 'Sister Meera', sigil: '💫', text: 'Said "lovely" to a traffic cop. He said it back. The Order grows.', ts: Date.now() - 1000 * 60 * 60 * 9 },
    { author: 'Acolyte Dee', sigil: '🎭', text: 'Tried the Sixth Mudra during a job interview. Unexpectedly hired. Coincidence? The thumb does not do coincidences.', ts: Date.now() - 1000 * 60 * 42 }
  ];

  const VIEWS = [
    { id: 'altar',      label: 'Sanctum Altar',   icon: '🕉️', badge: '' },
    { id: 'avatars',    label: 'Dashavatara',     icon: '🌟', badge: '10' },
    { id: 'jadoo',      label: 'Jadoo Console',   icon: '🎛️', badge: '' },
    { id: 'liturgy',    label: 'Liturgy & Rites', icon: '📿', badge: '' },
    { id: 'oracle',     label: 'Oracle of Lovely',icon: '🔮', badge: '' },
    { id: 'relics',     label: 'Relics Vault',    icon: '🏺', badge: '' },
    { id: 'initiation', label: 'Initiation',      icon: '🪪', badge: '' },
    { id: 'satsang',    label: 'Satsang Wall',    icon: '🕊️', badge: '' },
    { id: 'trivia',     label: 'Trial of Wissen', icon: '⚔️', badge: '' }
  ];

  const VIEW_TITLES = {
    altar: 'The Sanctum Altar',
    avatars: 'The Dashavatara Codex',
    jadoo: 'Jadoo Resonance Console',
    liturgy: 'Liturgy & Trials',
    oracle: 'The Oracle of Lovely',
    relics: 'The Sacred Relics Vault',
    initiation: 'Devotee Initiation',
    satsang: 'The Sangha Satsang Wall',
    trivia: 'The Trial of Wissen'
  };

  /* ------------------------------------------------------------------ *
   *  Utilities
   * ------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function rankFor(pts) {
    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (pts >= RANKS[i].at) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { current, next };
  }

  function fmtDate(ts) {
    return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function timeAgo(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    return `${Math.floor(s / 86400)}d ago`;
  }

  function toast(msg, icon = '✨') {
    const box = $('#toast-container');
    if (!box) return;
    const node = document.createElement('div');
    node.className = 'toast';
    node.innerHTML = `<span aria-hidden="true" style="font-size:18px">${icon}</span><span>${esc(msg)}</span>`;
    box.appendChild(node);
    setTimeout(() => {
      node.style.transition = 'opacity .3s ease, transform .3s ease';
      node.style.opacity = '0';
      node.style.transform = 'translateY(8px)';
      setTimeout(() => node.remove(), 320);
    }, 3200);
  }

  /* ------------------------------------------------------------------ *
   *  State
   * ------------------------------------------------------------------ */

  const defaultState = () => ({
    view: 'altar',
    points: 0,
    offerings: { dhoop: 0, coin: 0, mudra: 0, lovely: 0 },
    rites: {},
    patron: null,
    relics: [],
    oracleCount: 0,
    oracleToken: null,
    synthNotes: [],
    quiz: { index: 0, score: 0, done: false, answered: null },
    devotee: null,
    posts: SEED_POSTS.slice(),
    jadooMode: false,
    lastBlessing: '',
    visits: 0
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        offerings: Object.assign(defaultState().offerings, parsed.offerings || {}),
        rites: parsed.rites || {},
        posts: Array.isArray(parsed.posts) && parsed.posts.length ? parsed.posts : SEED_POSTS.slice(),
        quiz: Object.assign(defaultState().quiz, parsed.quiz || {}),
        points: Number(parsed.points) || 0
      });
    } catch (err) {
      return defaultState();
    }
  }

  let state = loadState();
  state.visits = (state.visits || 0) + 1;

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Storage may be unavailable (private mode); the session still works. */
    }
  }

  function award(pts, reason) {
    state.points = clamp(state.points + pts, 0, 999999);
    if (reason) toast(`+${pts} dhoop · ${reason}`, '🪔');
    save();
    paintChrome();
  }

  function completeRite(id) {
    if (!state.rites[id]) {
      state.rites[id] = Date.now();
      const done = Object.keys(state.rites).length;
      toast(`Rite observed (${done}/${RITES.length})`, '📿');
      save();
    }
  }

  /* ------------------------------------------------------------------ *
   *  Cosmos background
   * ------------------------------------------------------------------ */

  const cosmos = {
    canvas: null, ctx: null, stars: [], w: 0, h: 0, raf: 0, t: 0,

    init() {
      this.canvas = $('#cosmos-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.loop();
    },

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.canvas.style.width = this.w + 'px';
      this.canvas.style.height = this.h + 'px';
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = clamp(Math.round((this.w * this.h) / 15000), 40, 150);
      this.stars = Array.from({ length: count }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: Math.random() * 1.6 + 0.35,
        a: Math.random() * 0.65 + 0.18,
        speed: Math.random() * 0.22 + 0.04,
        phase: Math.random() * Math.PI * 2
      }));
    },

    loop() {
      const { ctx, w, h } = this;
      this.t += 0.016;
      ctx.clearRect(0, 0, w, h);
      const jadoo = document.body.classList.contains('jadoo-mode');
      const base = jadoo ? '56, 242, 255' : '212, 175, 55';

      this.stars.forEach((s) => {
        s.y -= s.speed;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        const twinkle = s.a * (0.65 + 0.35 * Math.sin(this.t * 1.6 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${base}, ${twinkle.toFixed(3)})`;
        ctx.fill();
      });

      // Slow rotating mandala ring behind the content
      ctx.save();
      ctx.translate(w * 0.82, h * 0.18);
      ctx.rotate(this.t * 0.06);
      ctx.strokeStyle = `rgba(${base}, 0.07)`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, 130 + i * 58, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 130, Math.sin(ang) * 130);
        ctx.lineTo(Math.cos(ang) * 246, Math.sin(ang) * 246);
        ctx.stroke();
      }
      ctx.restore();

      this.raf = requestAnimationFrame(() => this.loop());
    }
  };

  /* ------------------------------------------------------------------ *
   *  Audio: Jadoo Synthesizer
   * ------------------------------------------------------------------ */

  const audio = {
    ctx: null,
    analyser: null,
    master: null,
    buffer: null,

    ensure() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
      }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.82;
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      this.buffer = new Float32Array(this.analyser.fftSize);
      return this.ctx;
    },

    play(index) {
      const pad = PAD_NOTES[index];
      if (!pad) return;
      const ctx = this.ensure();
      if (!ctx) {
        toast('This browser refuses to resonate. The silence is also sacred.', '🔇');
        return;
      }
      const now = ctx.currentTime;

      // Fundamental
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pad.freq, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

      // Detuned shimmer, one fifth above
      const shimmer = ctx.createOscillator();
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(pad.freq * 1.5, now);
      const shimmerGain = ctx.createGain();
      shimmerGain.gain.setValueAtTime(0.0001, now);
      shimmerGain.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

      // Sub body
      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(pad.freq / 2, now);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.exponentialRampToValueAtTime(0.12, now + 0.05);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain).connect(this.master);
      shimmer.connect(shimmerGain).connect(this.master);
      sub.connect(subGain).connect(this.master);

      osc.start(now); shimmer.start(now); sub.start(now);
      osc.stop(now + 2.0); shimmer.stop(now + 1.6); sub.stop(now + 1.3);

      state.synthNotes.push(index);
      if (state.synthNotes.length > 24) state.synthNotes.shift();
      completeRite('jadoo');
      save();
      paintScopeLabel(index);
      return pad;
    }
  };

  function paintScopeLabel(index) {
    const label = $('#scope-readout');
    if (!label) return;
    const pad = PAD_NOTES[index];
    label.textContent = `▸ ${pad.syllable} · ${pad.note} · ${pad.freq.toFixed(2)} Hz`;
    const padEl = document.querySelector(`.synth-pad[data-pad="${index}"]`);
    if (padEl) {
      padEl.classList.add('playing');
      setTimeout(() => padEl.classList.remove('playing'), 220);
    }
  }

  /* --------------------------- Scope canvas -------------------------- */

  let scopeRaf = 0;

  function startScope() {
    const canvas = $('#jadoo-Scope');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let t = 0;

    const draw = () => {
      if (!document.body.contains(canvas)) {
        cancelAnimationFrame(scopeRaf);
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }
      const w = canvas.width;
      const h = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Guard: a hidden or unlayouted canvas has no dimensions to draw into.
      if (!w || !h) {
        scopeRaf = requestAnimationFrame(draw);
        return;
      }

      // Grid
      ctx.strokeStyle = 'rgba(56, 242, 255, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += w / 12) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += h / 4) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      t += 0.02;
      ctx.beginPath();
      ctx.lineWidth = Math.max(1.6, dpr * 1.3);
      ctx.strokeStyle = '#38f2ff';
      ctx.shadowColor = 'rgba(56, 242, 255, 0.85)';
      ctx.shadowBlur = 16 * dpr;

      if (audio.analyser) {
        audio.analyser.getFloatTimeDomainData(audio.buffer);
        const step = Math.floor(audio.buffer.length / w);
        for (let i = 0; i < w; i++) {
          const v = audio.buffer[i * step] || 0;
          const y = h / 2 + v * h * 0.42;
          if (i === 0) ctx.moveTo(i, y); else ctx.lineTo(i, y);
        }
      } else {
        for (let i = 0; i < w; i++) {
          const x = i / w;
          const env = Math.sin(x * Math.PI);
          const y = h / 2 +
            Math.sin(x * 22 + t) * h * 0.16 * env +
            Math.sin(x * 7 - t * 0.7) * h * 0.09 * env;
          if (i === 0) ctx.moveTo(i, y); else ctx.lineTo(i, y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      scopeRaf = requestAnimationFrame(draw);
    };
    cancelAnimationFrame(scopeRaf);
    draw();
  }

  /* ------------------------------------------------------------------ *
   *  HTML fragments
   * ------------------------------------------------------------------ */

  function sealSVG() {
    return `
      <svg class="sacred-seal-svg" viewBox="0 0 200 200" role="img" aria-label="Seal of the Order of the Sixth Thumb">
        <defs>
          <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff6cf"/>
            <stop offset="45%" stop-color="#f0cf6a"/>
            <stop offset="100%" stop-color="#b8862a"/>
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="94" fill="none" stroke="url(#sealGold)" stroke-width="1.4" stroke-dasharray="3 6"/>
        <circle cx="100" cy="100" r="82" fill="none" stroke="url(#sealGold)" stroke-width="1"/>
        <circle cx="100" cy="100" r="60" fill="none" stroke="url(#sealGold)" stroke-width="1.6"/>
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const x1 = 100 + Math.cos(a) * 66;
          const y1 = 100 + Math.sin(a) * 66;
          const x2 = 100 + Math.cos(a) * 80;
          const y2 = 100 + Math.sin(a) * 80;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#sealGold)" stroke-width="1.3"/>`;
        }).join('')}
        <text x="100" y="46" text-anchor="middle" font-family="Cinzel, serif" font-size="9" fill="#f4dd9c" letter-spacing="2">ORDER OF THE</text>
        <text x="100" y="162" text-anchor="middle" font-family="Cinzel, serif" font-size="9" fill="#f4dd9c" letter-spacing="2">SIXTH THUMB</text>
        <g stroke="url(#sealGold)" stroke-width="3.4" stroke-linecap="round" fill="none">
          <path d="M74 104 q0 -30 6 -40 q4 -7 9 -1 q4 5 3 20"/>
          <path d="M92 83 q-1 -12 6 -13 q7 -1 7 12 l0 16"/>
          <path d="M105 82 q0 -14 7 -14 q7 0 7 14 l0 16"/>
          <path d="M119 86 q1 -11 7 -10 q6 1 5 12 l-1 14"/>
          <path d="M72 118 q14 16 36 16 q24 0 34 -20"/>
          <path d="M58 108 q4 -24 20 -34"/>
        </g>
        <circle cx="100" cy="100" r="4" fill="url(#sealGold)"/>
      </svg>`;
  }

  function splashMark() {
    return '🕉️';
  }

  function statBar(label, value) {
    return `
      <div class="stat-item">
        <div class="stat-item-top"><span>${esc(label)}</span><span>${value}</span></div>
        <div class="progress" style="height:6px"><span style="width:${value * 10}%"></span></div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Altar
   * ------------------------------------------------------------------ */

  function viewAltar() {
    const { current, next } = rankFor(state.points);
    const nextAt = next ? next.at : current.at;
    const prevAt = current.at;
    const pct = next ? clamp(((state.points - prevAt) / (nextAt - prevAt)) * 100, 0, 100) : 100;
    const patron = AVATARS.find((a) => a.id === state.patron);
    const relicsOwned = state.relics.length;

    return `
      <section class="hero">
        <div class="hero-grid">
          <div>
            <span class="badge canon">Est. 2000 · Sixth Thumb Canon</span>
            <h2>Shri Hrithik Roshan Ji Sanctum</h2>
            <p>
              Welcome, seeker, to the only altar on the internet that asks nothing of you but a raised thumb
              and a willingness to call things <em>lovely</em>. Light a dhoop, choose your patron from the
              Dashavatara, and let the blue light of Jadoo find your frequency.
            </p>
            <div class="actions">
              <button class="btn primary" data-act="go" data-view="jadoo">🎛️ Enter the Jadoo Console</button>
              <button class="btn" data-act="go" data-view="avatars">🌟 Meet the Ten Avatars</button>
              <button class="btn" data-act="go" data-view="initiation">🪪 Take Initiation</button>
            </div>
          </div>
          <div class="sacred-seal-wrap">
            ${sealSVG()}
          </div>
        </div>
      </section>

      <div class="grid" style="margin-bottom:16px">
        <div class="card">
          <span class="micro">Living Altar</span>
          <h3>Offerings</h3>
          <p class="muted" style="margin:0 0 4px;font-size:13px">
            Every offering is metaphorical, free, and entirely fictional. The dhoop points are imaginary and
            non-transferable, much like most spiritual currency.
          </p>
          <div class="offerings-bar">
            ${OFFERINGS.map((o) => `
              <button class="offering-btn" data-act="offer" data-off="${o.id}">
                <span class="off-top">
                  <span class="off-icon" aria-hidden="true">${o.icon}</span>
                  <span class="off-pts">+${o.pts}</span>
                </span>
                <strong>${esc(o.name)}</strong>
                <span>${esc(o.desc)}</span>
                <span class="tiny muted" style="font-family:var(--font-mono)">offered ${state.offerings[o.id] || 0}×</span>
              </button>`).join('')}
          </div>
        </div>
      </div>

      <div class="grid" style="margin-bottom:16px">
        <div class="card half">
          <span class="micro">Your Standing</span>
          <h3>${esc(current.title)}</h3>
          <p class="muted tiny" style="margin-top:-4px">${esc(current.note)}</p>
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin:10px 0 6px">
            <strong style="font-family:var(--font-serif);font-size:24px;color:var(--gold-bright)">${state.points} dhoop</strong>
            <span class="tiny muted">${next ? `${next.at - state.points} to ${esc(next.title)}` : 'Maximum rank attained'}</span>
          </div>
          <div class="progress"><span style="width:${pct}%"></span></div>
          <div class="kpis" style="grid-template-columns:repeat(3,1fr);margin-top:18px">
            <div class="kpi"><span class="micro">Patron</span><strong style="font-size:15px">${patron ? esc(patron.name.split(' — ')[0]) : '—'}</strong><div class="sub">${patron ? esc(patron.source) : 'Unclaimed'}</div></div>
            <div class="kpi"><span class="micro">Rites</span><strong>${Object.keys(state.rites).length}/${RITES.length}</strong><div class="sub">observed</div></div>
            <div class="kpi"><span class="micro">Relics</span><strong>${relicsOwned}/${RELICS.length}</strong><div class="sub">in the vault</div></div>
          </div>
        </div>

        <div class="card half">
          <span class="micro">Daily Oracle</span>
          <h3>The Word of the Day</h3>
          <blockquote class="oracle-body" style="font-family:var(--font-serif);font-size:19px;line-height:1.6">
            “${esc(state.lastBlessing || 'The sanctum is quiet. Ask the Oracle for your first blessing.')}”
          </blockquote>
          <div class="actions">
            <button class="btn primary" data-act="oracle-draw">🔮 Draw a blessing</button>
            <button class="btn" data-act="go" data-view="oracle">Read the Oracle</button>
          </div>
          <div class="notice tiny" style="margin-top:16px">
            The Order recognises no holidays except the release date of every film in the canon, and Tuesdays.
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="card">
          <span class="micro">Creed</span>
          <h3>The Five Pillars of the Sanctum</h3>
          <div class="list" style="margin-top:12px">
            ${[
              ['The Thumb', 'Raised in greeting, never in judgement. The sixth digit is the sixth commandment.'],
              ['The Word', '"Lovely" is both adjective and prayer. Use it when no other word deserves the job.'],
              ['The Dance', 'The floor is holy ground. Slipping is part of the liturgy.'],
              ['The Blue Light', 'Jadoo is a mood, a friend, and a reminder to keep the window open.'],
              ['The Humility', 'It is only a film, and that is precisely why it matters.']
            ].map(([t, d], i) => `
              <div class="step">
                <div class="num">${i + 1}</div>
                <div>
                  <strong>${esc(t)}</strong>
                  <div class="tiny muted" style="margin-top:2px">${esc(d)}</div>
                </div>
                <span class="badge ${i === 0 ? 'canon' : i === 3 ? 'cosmic' : 'kinetic'}">${i === 0 ? 'First' : i === 3 ? 'Cosmic' : 'Daily'}</span>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Dashavatara
   * ------------------------------------------------------------------ */

  function viewAvatars() {
    return `
      <div class="grid" style="margin-bottom:16px">
        <div class="card">
          <span class="micro">Codex of Ten</span>
          <h3>The Dashavatara of the Sanctum</h3>
          <p class="muted" style="margin-top:0;font-size:13px">
            Ten descents, ten films, ten ways of being briefly, gloriously more than yourself. Each avatar carries
            a gift and a blessing. Choose one as your patron; the choice is reversible, because the sanctum is
            merciful and also because people change.
          </p>
          <div class="actions">
            <span class="badge canon">${state.patron ? 'Patron chosen' : 'No patron yet'}</span>
            <button class="btn small" data-act="go" data-view="liturgy">📿 See the rites</button>
          </div>
        </div>
      </div>
      <div class="grid">
        ${AVATARS.map((a) => `
          <article class="avatar-card ${state.patron === a.id ? 'patron-active' : ''}">
            <div class="avatar-header">
              <div class="avatar-emblem" aria-hidden="true">${a.icon}</div>
              <div style="min-width:0">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <span class="badge canon">Avatar ${a.numeral}</span>
                  ${state.patron === a.id ? '<span class="badge lovely">Your Patron</span>' : ''}
                </div>
                <h3 style="margin:6px 0 2px;font-size:19px">${esc(a.name)}</h3>
                <div class="tiny" style="color:var(--gold);font-family:var(--font-mono)">${esc(a.source)}</div>
              </div>
            </div>
            <p class="muted" style="margin:0;font-size:13px;line-height:1.6">${esc(a.epithet)}</p>
            <div class="stat-bars">
              ${Object.entries(a.stats).map(([k, v]) => statBar(k, v)).join('')}
            </div>
            <div class="tiny" style="line-height:1.6">
              <strong style="color:var(--gold-bright)">Gift:</strong> <span class="muted">${esc(a.gift)}</span>
            </div>
            <div class="tiny" style="line-height:1.6">
              <strong style="color:var(--jadoo)">Blessing:</strong> <span class="muted">“${esc(a.blessing)}”</span>
            </div>
            <div class="actions">
              <button class="btn ${state.patron === a.id ? '' : 'primary'} small" data-act="patron" data-id="${a.id}">
                ${state.patron === a.id ? '✓ Patron of the Sanctum' : 'Choose as patron'}
              </button>
              <button class="btn small" data-act="avatar-oracle" data-id="${a.id}">Receive blessing</button>
            </div>
          </article>`).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Jadoo console
   * ------------------------------------------------------------------ */

  function viewJadoo() {
    return `
      <div class="synth-console">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:14px">
          <div>
            <span class="micro" style="color:var(--jadoo)">Resonance Chamber · Model HRJ-06</span>
            <h3 style="font-family:var(--font-serif);margin:4px 0 2px;color:var(--gold-bright);font-size:22px">Jadoo Synthesizer</h3>
            <p class="tiny muted" style="margin:0;max-width:560px">
              Eight pads, eight syllables. Real oscillators, tuned to the scale of the sanctum. Headphones are
              recommended; neighbours are not part of the liturgy.
            </p>
          </div>
          <div class="actions">
            <span class="stat-chip">🎚️ <strong>${state.synthNotes.length}</strong> notes played</span>
            <button class="btn jadoo small" data-act="jadoo-all">▶ Play the full scale</button>
          </div>
        </div>

        <div class="synth-screen">
          <div class="synth-hud">
            <span id="scope-readout">▸ STANDBY · awaiting a syllable</span>
            <span>JADOO RADAR · <span style="color:var(--good)">ONLINE</span></span>
          </div>
          <canvas id="jadoo-Scope" aria-label="Oscilloscope showing the Jadoo waveform"></canvas>
          <div class="tiny" style="margin-top:8px;opacity:.75">
            KEYS 1–8 ON YOUR KEYBOARD ALSO RESONATE. EXPERIMENTAL. UNSUPERVISED. BLESSED.
          </div>
        </div>

        <div class="synth-keys">
          ${PAD_NOTES.map((p, i) => `
            <button class="synth-pad" data-act="pad" data-pad="${i}" aria-label="Play ${p.note}">
              <span class="note-name">${esc(p.note)}</span>
              <span class="om-syllable">${esc(p.syllable)}</span>
              <span class="tiny" style="opacity:.6;font-size:9px">${p.freq.toFixed(0)} Hz</span>
            </button>`).join('')}
        </div>

        <div class="grid" style="margin-top:20px">
          <div class="card third" style="grid-column:span 4">
            <span class="micro">Session Log</span>
            <h3 style="font-size:16px">Last Syllables</h3>
            <div class="tiny" style="font-family:var(--font-mono);color:var(--jadoo);line-height:1.9">
              ${state.synthNotes.length
                ? state.synthNotes.slice(-8).reverse().map((n, i) => `<div>${String(i + 1).padStart(2, '0')} · ${PAD_NOTES[n].syllable} — ${PAD_NOTES[n].note}</div>`).join('')
                : '<div style="opacity:.55">No resonance recorded yet.</div>'}
            </div>
          </div>
          <div class="card two-thirds" style="grid-column:span 8">
            <span class="micro">Cosmic Commentary</span>
            <h3 style="font-size:16px">What the Console Is Telling You</h3>
            <div class="notice tiny" style="border-left-color:var(--jadoo);line-height:1.7">
              The console is a real Web Audio synthesizer: a sine fundamental, a detuned triangle a fifth above,
              and a sub-octave body. Nothing here is transmitted anywhere. Jadoo does not log your data; Jadoo
              barely understands data.
            </div>
            <div class="actions" style="margin-top:14px">
              <button class="btn small" data-act="go" data-view="liturgy">📿 Mark the rite complete</button>
              <button class="btn small" data-act="go" data-view="oracle">🔮 Ask the Oracle</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Liturgy
   * ------------------------------------------------------------------ */

  function viewLiturgy() {
    const done = Object.keys(state.rites).length;
    const pct = Math.round((done / RITES.length) * 100);
    return `
      <div class="grid" style="margin-bottom:16px">
        <div class="card">
          <span class="micro">The Nine Rites</span>
          <h3>Liturgy & Trials of the Order</h3>
          <p class="muted" style="font-size:13px;margin-top:0">
            Nine observances, each completed simply by doing the thing elsewhere in the sanctum. No purchase, no
            proof, no clergy. The Order is entirely self-service.
          </p>
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 6px">
            <strong style="font-family:var(--font-serif);font-size:22px;color:var(--gold-bright)">${done} of ${RITES.length} observed</strong>
            <span class="tiny muted">${pct}% sanctified</span>
          </div>
          <div class="progress"><span style="width:${pct}%"></span></div>
          ${done === RITES.length ? `
            <div class="notice" style="margin-top:18px;border-left-color:var(--good)">
              <strong style="color:var(--good)">The cycle is complete.</strong> You are a Sanctum Elder in full
              standing. The Order has no further requirements, which is either liberating or mildly disappointing.
            </div>` : ''}
        </div>
      </div>
      <div class="grid">
        <div class="card">
          ${RITES.map((r, i) => {
            const isDone = Boolean(state.rites[r.id]);
            return `
              <div class="step" style="${isDone ? 'border-color:rgba(107,229,168,.5);background:rgba(107,229,168,.06)' : ''}">
                <div class="num" style="${isDone ? 'color:var(--good);border-color:var(--good);background:rgba(107,229,168,.1)' : ''}">
                  ${isDone ? '✓' : i + 1}
                </div>
                <div>
                  <strong>${r.icon} ${esc(r.title)}</strong>
                  <div class="tiny muted" style="margin-top:2px">${esc(r.desc)}</div>
                </div>
                <button class="btn small ${isDone ? '' : 'primary'}" data-act="rite" data-id="${r.id}" ${isDone ? 'disabled style="opacity:.55;cursor:default"' : ''}>
                  ${isDone ? `Observed ${new Date(state.rites[r.id]).toLocaleDateString()}` : 'Observe'}
                </button>
              </div>`;
          }).join('')}
        </div>
      </div>

      <div class="grid" style="margin-top:16px">
        <div class="card half">
          <span class="micro">Ethos</span>
          <h3>The Sanctum's Disclaimer, Chanted</h3>
          <div class="notice" style="line-height:1.75">
            This is a fan-made parody shrine. It is not a religion, not a charity, not affiliated with Hrithik
            Roshan, his family, his representatives, or any film studio. No money is collected, no data leaves
            your browser, and no one is being saved. What it does offer is affection for a body of films and a
            place to leave a very silly, very warm comment.
          </div>
        </div>
        <div class="card half">
          <span class="micro">Rite of Passage</span>
          <h3>Become a Bearer</h3>
          <p class="muted tiny" style="line-height:1.7">
            The final three rites involve the Oracle, a patron, an initiation passport and a word on the Satsang
            wall. Complete all nine and the sanctum will call you Elder — quietly, in a toast, once.
          </p>
          <div class="actions">
            <button class="btn primary small" data-act="go" data-view="initiation">🪪 Take initiation</button>
            <button class="btn small" data-act="go" data-view="satsang">🕊️ Speak in Satsang</button>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Oracle
   * ------------------------------------------------------------------ */

  function viewOracle() {
    const name = state.devotee ? state.devotee.name : 'Seeker';
    return `
      <div class="grid">
        <div class="card half">
          <span class="micro">Divination</span>
          <h3>The Oracle of Lovely</h3>
          <p class="muted" style="font-size:13px">
            The Oracle does not predict. It gently insists. Ask for a blessing and it will assemble one from the
            canon, your patron, and the general suspicion that you should probably dance more.
          </p>
          <div class="actions" style="margin-top:14px">
            <button class="btn primary" data-act="oracle-draw">🔮 Draw a blessing</button>
            <button class="btn" data-act="oracle-insight">🌙 Ask a deeper question</button>
          </div>
          <div class="kpis" style="grid-template-columns:1fr 1fr;margin-top:18px">
            <div class="kpi"><span class="micro">Blessings drawn</span><strong>${state.oracleCount || 0}</strong><div class="sub">by you, in this browser</div></div>
            <div class="kpi"><span class="micro">Oracle mood</span><strong style="font-size:16px">${state.oracleCount > 6 ? 'Delighted' : state.oracleCount > 2 ? 'Warming' : 'Watchful'}</strong><div class="sub">${state.oracleCount > 6 ? 'you are a regular now' : 'it is still assessing you'}</div></div>
          </div>
        </div>
        <div class="card half">
          <div class="oracle-card">
            <div class="oracle-header">
              <div class="oracle-avatar" aria-hidden="true">🕉️</div>
              <div>
                <strong style="font-family:var(--font-serif);color:var(--gold-bright)">The Oracle of Lovely</strong>
                <div class="tiny muted">@sixththumb · broadcasting from the sanctum</div>
              </div>
            </div>
            <div class="oracle-body" id="oracle-text">
              “${esc(state.lastBlessing || 'Speak, seeker. The Oracle is listening, and also checking its phone.')}”
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-top:1px solid var(--line);padding-top:12px">
              <span class="badge lovely">For ${esc(name)}</span>
              <button class="btn small" data-act="oracle-share">📋 Copy blessing</button>
            </div>
          </div>
          <div class="notice tiny" style="margin-top:16px">
            Blessings are generated locally from a fixed set of templates. They are not prophecy, therapy, or
            financial advice — though "delete one obligation and add one dance" has a strong track record.
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:16px">
        <div class="card">
          <span class="micro">Method</span>
          <h3>How the Oracle Speaks</h3>
          <div class="list">
            <div class="row"><span class="tiny">Templates</span><strong style="font-family:var(--font-mono);color:var(--gold-bright)">${ORACLE_TEMPLATES.length}</strong></div>
            <div class="row"><span class="tiny">Patron influence</span><strong class="tiny" style="color:var(--gold-bright)">${state.patron ? 'Active' : 'None yet'}</strong></div>
            <div class="row"><span class="tiny">Randomness</span><strong class="tiny" style="color:var(--gold-bright)">Math.random()</strong></div>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Relics
   * ------------------------------------------------------------------ */

  function viewRelics() {
    return `
      <div class="grid" style="margin-bottom:16px">
        <div class="card">
          <span class="micro">Vault of Curiosities</span>
          <h3>The Sacred Relics</h3>
          <p class="muted" style="font-size:13px;margin-top:0">
            Spend the dhoop you accumulated by pressing buttons. Each relic is imaginary, ships nowhere, and
            bestows no powers beyond a small flush of satisfaction.
          </p>
          <div class="actions">
            <span class="stat-chip">🪔 <strong>${state.points}</strong> dhoop available</span>
            <span class="stat-chip">🏺 <strong>${state.relics.length}</strong> / ${RELICS.length} collected</span>
          </div>
        </div>
      </div>
      <div class="grid">
        ${RELICS.map((r) => {
          const owned = state.relics.includes(r.id);
          const affordable = state.points >= r.cost;
          return `
            <div class="card third" style="${owned ? 'border-color:rgba(107,229,168,.5)' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div style="font-size:38px;line-height:1" aria-hidden="true">${r.icon}</div>
                ${owned ? '<span class="badge lovely">In your vault</span>' : `<span class="badge canon">${r.cost} dhoop</span>`}
              </div>
              <h3 style="font-size:17px;margin-top:10px">${esc(r.name)}</h3>
              <p class="muted tiny" style="min-height:34px;line-height:1.6">${esc(r.desc)}</p>
              <button class="btn small ${owned ? '' : 'primary'}" style="width:100%;justify-content:center;margin-top:8px"
                data-act="relic" data-id="${r.id}" ${owned ? 'disabled style="width:100%;justify-content:center;opacity:.55;cursor:default"' : (!affordable ? 'disabled style="width:100%;justify-content:center;opacity:.5;cursor:not-allowed"' : '')}>
                ${owned ? '✓ Kept in the vault' : affordable ? `Acquire for ${r.cost}` : `Need ${r.cost - state.points} more dhoop`}
              </button>
            </div>`;
        }).join('')}
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Initiation
   * ------------------------------------------------------------------ */

  function passportCard() {
    const d = state.devotee;
    if (!d) return '';
    const { current } = rankFor(state.points);
    const patron = AVATARS.find((a) => a.id === state.patron);
    return `
      <div class="cult-passport">
        <div class="passport-top">
          <div>
            <div class="micro">Devotee Passport</div>
            <strong style="font-family:var(--font-serif);font-size:19px;color:var(--gold-bright);letter-spacing:.06em">ORDER OF THE SIXTH THUMB</strong>
            <div class="tiny muted" style="margin-top:2px">Issued by the Sanctum · non-travel document</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:34px;line-height:1" aria-hidden="true">${d.sigil}</div>
            <div class="tiny" style="font-family:var(--font-mono);color:var(--gold-bright);margin-top:4px">${esc(d.id)}</div>
          </div>
        </div>
        <div class="passport-grid">
          <div class="passport-field"><span>Devotee</span><strong>${esc(d.name)}</strong></div>
          <div class="passport-field"><span>Rank</span><strong>${esc(current.title)}</strong></div>
          <div class="passport-field"><span>Seat of Devotion</span><strong>${esc(d.city)}</strong></div>
          <div class="passport-field"><span>Patron Avatar</span><strong>${patron ? esc(patron.name.split(' — ')[0]) : 'Undecided'}</strong></div>
          <div class="passport-field"><span>Founding Film</span><strong>${esc(d.film)}</strong></div>
          <div class="passport-field"><span>Initiated</span><strong>${esc(fmtDate(d.joined))}</strong></div>
          <div class="passport-field" style="grid-column:1/-1"><span>Personal Mantra</span><strong>“${esc(d.mantra)}”</strong></div>
        </div>
        <div style="border-top:1px dashed var(--line-bright);padding-top:12px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap">
          <div class="tiny muted" style="max-width:62%;line-height:1.6">
            This passport certifies nothing. It is a souvenir of a joke told with great tenderness.
            It cannot be used for entry, exit, employment, or absolution.
          </div>
          <div style="text-align:right">
            <div style="font-family:var(--font-serif);font-style:italic;color:var(--gold-bright);font-size:16px">Shri Hrithik Roshan Ji</div>
            <div class="tiny muted">(in absentia, and unaware)</div>
          </div>
        </div>
      </div>`;
  }

  function viewInitiation() {
    if (state.devotee) {
      const d = state.devotee;
      return `
        <div class="grid">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:16px">
              <div>
                <span class="micro">Initiated</span>
                <h3 style="margin-top:4px">Welcome, ${esc(d.name)}</h3>
                <p class="tiny muted" style="margin:0">You have been on the rolls since ${esc(fmtDate(d.joined))}. The Order has done nothing with this information.</p>
              </div>
              <div class="actions">
                <button class="btn small" data-act="passport-print">🖨️ Show / print passport</button>
                <button class="btn small danger" data-act="passport-reset">Renounce</button>
              </div>
            </div>
            ${passportCard()}
            <div class="notice tiny" style="margin-top:18px">
              Rank on the passport updates live as your dhoop rises. The seat of devotion and the founding film are
              stored only in this browser's localStorage — a phrase which here means "in a drawer in your own house".
            </div>
          </div>
        </div>`;
    }

    return `
      <div class="grid">
        <div class="card half">
          <span class="micro">Rite of Entry</span>
          <h3>Devotee Initiation</h3>
          <p class="muted" style="font-size:13px">
            Three fields and a mantra. The Order asks for nothing verifiable, because the Order is not real and
            prefers not to be embarrassed.
          </p>
          <form id="initiation-form" autocomplete="off">
            <label for="dev-name">Name or chosen name</label>
            <input id="dev-name" name="name" maxlength="40" required placeholder="e.g. Anil, Acolyte of the Aisle Seat">

            <label for="dev-city">Seat of devotion</label>
            <input id="dev-city" name="city" maxlength="40" placeholder="e.g. Coimbatore, Tamil Nadu">

            <label for="dev-film">Founding film</label>
            <select id="dev-film" name="film">
              ${['Kaho Naa... Pyaar Hai', 'Koi... Mil Gaya', 'Lakshya', 'Krrish', 'Dhoom 2', 'Jodhaa Akbar', 'Zindagi Na Milegi Dobara', 'Super 30', 'War'].map((f) => `<option>${f}</option>`).join('')}
            </select>

            <label for="dev-mantra">Personal mantra</label>
            <input id="dev-mantra" name="mantra" maxlength="90" placeholder="e.g. Rise, and say lovely on the way down.">

            <div class="actions" style="margin-top:16px">
              <button class="btn primary" type="submit">🪪 Receive passport</button>
              <button class="btn" type="button" data-act="go" data-view="liturgy">📿 Read the rites first</button>
            </div>
            <div class="tiny muted" style="margin-top:12px">
              Nothing is sent anywhere. Everything stays in this browser.
            </div>
          </form>
        </div>
        <div class="card half">
          <span class="micro">What You Are Joining</span>
          <h3>The Fine Print, in Gold</h3>
          <div class="list">
            <div class="row"><span class="tiny">Membership fee</span><strong class="tiny" style="color:var(--gold-bright)">None, ever</strong></div>
            <div class="row"><span class="tiny">Meetings</span><strong class="tiny" style="color:var(--gold-bright)">You are already at one</strong></div>
            <div class="row"><span class="tiny">Dues</span><strong class="tiny" style="color:var(--gold-bright)">Saying "lovely" once a day</strong></div>
            <div class="row"><span class="tiny">Expulsion</span><strong class="tiny" style="color:var(--gold-bright)">Not a mechanism here</strong></div>
            <div class="row"><span class="tiny">Reality status</span><strong class="tiny" style="color:var(--gold-bright)">Emphatically fictional</strong></div>
          </div>
          <div class="notice" style="margin-top:16px;line-height:1.7">
            <strong style="color:var(--gold-bright)">A note in good faith:</strong> this sanctum is affectionate
            parody. It is not connected to Hrithik Roshan, his family, or any studio, and it makes no claims about
            the man himself beyond the fact that he has made some films a great many people love.
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Satsang
   * ------------------------------------------------------------------ */

  function viewSatsang() {
    const posts = state.posts.slice().sort((a, b) => b.ts - a.ts);
    return `
      <div class="grid">
        <div class="card half">
          <span class="micro">Sangha</span>
          <h3>The Satsang Wall</h3>
          <p class="muted" style="font-size:13px;margin-top:0">
            Leave one lovely thing for the assembled devotees. Posts live only in this browser, so you are
            effectively preaching to an audience of one very supportive congregation.
          </p>
          <form id="satsang-form" autocomplete="off">
            <label for="post-name">Your name in the Order</label>
            <input id="post-name" name="author" maxlength="32" placeholder="${state.devotee ? esc(state.devotee.name) : 'Anonymous Acolyte'}">
            <label for="post-text">Your word</label>
            <textarea id="post-text" name="text" rows="4" maxlength="280" required placeholder="Say something warm, silly, or both. 280 characters."></textarea>
            <div class="actions" style="margin-top:14px">
              <button class="btn primary" type="submit">🕊️ Offer to the Sangha</button>
              <span class="tiny muted">${state.posts.length} words on the wall</span>
            </div>
          </form>
        </div>
        <div class="card half">
          <span class="micro">House Rules</span>
          <h3>How to Speak Here</h3>
          <div class="list">
            <div class="row"><span class="tiny">Speak in warmth</span><strong class="tiny" style="color:var(--good)">Required</strong></div>
            <div class="row"><span class="tiny">Speak in praise of films</span><strong class="tiny" style="color:var(--good)">Encouraged</strong></div>
            <div class="row"><span class="tiny">Speak ill of real people</span><strong class="tiny" style="color:var(--danger)">Not here</strong></div>
            <div class="row"><span class="tiny">Speak in all caps</span><strong class="tiny" style="color:var(--gold-bright)">Once per festival</strong></div>
          </div>
          <div class="notice tiny" style="margin-top:14px;line-height:1.7">
            Messages are stored locally in this browser only. Clearing site data will return the wall to its three
            original, hand-written, extremely sincere posts.
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:16px">
        <div class="card">
          <span class="micro">Congregation</span>
          <h3>Words of the Sangha</h3>
          <div class="list" style="margin-top:12px">
            ${posts.map((p) => `
              <div class="row" style="align-items:flex-start">
                <div style="display:flex;gap:12px;align-items:flex-start">
                  <div class="oracle-avatar" style="width:40px;height:40px;font-size:18px" aria-hidden="true">${p.sigil || '✋'}</div>
                  <div>
                    <strong style="font-size:13px">${esc(p.author)}</strong>
                    <span class="tiny muted" style="margin-left:8px">${esc(timeAgo(p.ts))}</span>
                    <div class="tiny" style="margin-top:5px;line-height:1.65;color:var(--text)">${esc(p.text)}</div>
                  </div>
                </div>
                <button class="btn small" data-act="post-bless" data-id="${p.ts}" title="Bless this word">🪔</button>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  View: Trivia
   * ------------------------------------------------------------------ */

  function viewTrivia() {
    const q = state.quiz;
    const current = TRIVIA[q.index] || TRIVIA[0];

    if (q.done) {
      const pct = Math.round((q.score / TRIVIA.length) * 100);
      const verdict = pct === 100 ? 'The Sanctum bows. You are a Canon-Keeper.'
        : pct >= 75 ? 'A strong showing. The thumb is raised in your direction.'
        : pct >= 50 ? 'Acolyte-grade. The films forgive you; the flute does not.'
        : 'The Order recommends a rewatch, a snack, and a second attempt.';
      return `
        <div class="grid">
          <div class="card">
            <span class="micro">Trial Concluded</span>
            <h3>${q.score} / ${TRIVIA.length} — ${pct}%</h3>
            <p class="muted">${esc(verdict)}</p>
            <div class="kpis" style="grid-template-columns:repeat(3,1fr);margin:16px 0">
              <div class="kpi"><span class="micro">Correct</span><strong>${q.score}</strong><div class="sub">syllables of truth</div></div>
              <div class="kpi"><span class="micro">Incorrect</span><strong>${TRIVIA.length - q.score}</strong><div class="sub">lovely attempts</div></div>
              <div class="kpi"><span class="micro">Rank of Scholar</span><strong style="font-size:15px">${pct >= 75 ? 'Pandit' : pct >= 50 ? 'Reader' : 'Acolyte'}</strong><div class="sub">informally conferred</div></div>
            </div>
            <div class="actions">
              <button class="btn primary" data-act="quiz-restart">⚔️ Attempt the trial again</button>
              <button class="btn" data-act="go" data-view="liturgy">📿 Return to the rites</button>
            </div>
            <div class="notice tiny" style="margin-top:18px;line-height:1.7">
              ${TRIVIA.map((t, i) => `<div style="margin-bottom:6px"><strong style="color:var(--gold-bright)">${i + 1}.</strong> ${esc(t.note)}</div>`).join('')}
            </div>
          </div>
        </div>`;
    }

    return `
      <div class="grid">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
            <span class="micro">Trial of Wissen · Question ${q.index + 1} of ${TRIVIA.length}</span>
            <span class="stat-chip">⚔️ <strong>${q.score}</strong> correct</span>
          </div>
          <div class="progress" style="margin:14px 0 18px"><span style="width:${(q.index / TRIVIA.length) * 100}%"></span></div>
          <h3 style="font-size:20px;line-height:1.45">${esc(current.q)}</h3>
          <div style="margin-top:16px">
            ${current.options.map((opt, i) => {
              let cls = '';
              if (q.answered !== null) {
                if (i === current.answer) cls = 'correct';
                else if (i === q.answered) cls = 'wrong';
              }
              return `<button class="option ${cls}" data-act="answer" data-i="${i}" ${q.answered !== null ? 'disabled' : ''}>
                <strong style="color:var(--gold-bright);margin-right:8px">${String.fromCharCode(65 + i)}</strong> ${esc(opt)}
              </button>`;
            }).join('')}
          </div>
          ${q.answered !== null ? `
            <div class="notice tiny" style="margin-top:14px;border-left-color:${q.answered === current.answer ? 'var(--good)' : 'var(--danger)'}">
              <strong>${q.answered === current.answer ? 'Correct. Lovely.' : 'Not quite.'}</strong> ${esc(current.note)}
            </div>
            <div class="actions" style="margin-top:14px">
              <button class="btn primary" data-act="quiz-next">${q.index + 1 >= TRIVIA.length ? 'See your verdict' : 'Next question →'}</button>
            </div>` : ''}
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ *
   *  Shell
   * ------------------------------------------------------------------ */

  function render() {
    const root = $('#app');
    if (!root) return;

    document.body.classList.toggle('jadoo-mode', Boolean(state.jadooMode));

    const { current } = rankFor(state.points);
    const patron = AVATARS.find((a) => a.id === state.patron);
    const views = {
      altar: viewAltar,
      avatars: viewAvatars,
      jadoo: viewJadoo,
      liturgy: viewLiturgy,
      oracle: viewOracle,
      relics: viewRelics,
      initiation: viewInitiation,
      satsang: viewSatsang,
      trivia: viewTrivia
    };

    root.innerHTML = `
      <div class="app">
        <aside class="side">
          <div>
            <div class="brand">
              <div class="brand-row">
                <div class="brand-emblem" aria-hidden="true" style="font-size:24px">🕉️</div>
                <div>
                  <div class="micro">Order of the</div>
                  <h1>Sixth Thumb</h1>
                  <p>SANCTUM · SINCE 2000</p>
                </div>
              </div>
              <div class="patron-pill">
                <span>Patron</span>
                <strong>${patron ? esc(patron.name.split(' — ')[0]) : 'Unclaimed'}</strong>
              </div>
            </div>

            <nav class="nav" aria-label="Sanctum sections">
              ${VIEWS.map((v) => `
                <button data-act="go" data-view="${v.id}" class="${state.view === v.id ? 'active' : ''}" aria-current="${state.view === v.id ? 'page' : 'false'}">
                  <span class="nav-left"><span class="nav-icon" aria-hidden="true">${v.icon}</span>${esc(v.label)}</span>
                  ${v.badge ? `<span class="nav-badge">${v.badge}</span>` : ''}
                </button>`).join('')}
            </nav>
          </div>

          <div class="sidefoot">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px">
              <span>${esc(current.title)}</span>
              <strong style="color:var(--gold-bright)">${state.points}🪔</strong>
            </div>
            <div class="dhoop-mini-bar">
              <span style="width:${(() => {
                const { next } = rankFor(state.points);
                if (!next) return 100;
                const prev = current.at;
                return clamp(((state.points - prev) / (next.at - prev)) * 100, 0, 100);
              })()}%"></span>
            </div>
            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button class="btn small" data-act="toggle-mode">${state.jadooMode ? '☀️ Solar Gold' : '🌌 Jadoo Mode'}</button>
              <button class="btn small danger" data-act="reset">Reset</button>
            </div>
            <div style="margin-top:10px;line-height:1.5;opacity:.75">Fan-made parody shrine. Not affiliated with anyone real.</div>
          </div>
        </aside>

        <div class="main">
          <header class="top">
            <div class="top-left">
              <span style="font-size:20px" aria-hidden="true">${VIEWS.find((v) => v.id === state.view)?.icon || '🕉️'}</span>
              <span class="top-title">${esc(VIEW_TITLES[state.view] || 'Sanctum')}</span>
            </div>
            <div class="top-right">
              <span class="stat-chip">🪔 <strong>${state.points}</strong> dhoop</span>
              <span class="stat-chip">📿 <strong>${Object.keys(state.rites).length}/${RITES.length}</strong> rites</span>
              <span class="stat-chip">🏺 <strong>${state.relics.length}/${RELICS.length}</strong> relics</span>
              <button class="btn small" data-act="toggle-mode" aria-label="Toggle visual mode">${state.jadooMode ? '☀️' : '🌌'}</button>
            </div>
          </header>

          <main class="content">
            ${(views[state.view] || viewAltar)()}
            <footer class="footer">
              <div>SHRI HRITHIK ROSHAN JI SANCTUM · Order of the Sixth Thumb · a fan-made parody temple</div>
              <div style="margin-top:6px;opacity:.8">Not affiliated with Hrithik Roshan, his family, representatives, or any film studio. No money, no data collection, no real cult — just affection for the films.</div>
            </footer>
          </main>
        </div>
      </div>`;

    bindForms();
    if (state.view === 'jadoo') startScope();
  }

  function paintChrome() {
    // Lightweight refresh of the numeric chrome without re-rendering the whole view.
    const chips = document.querySelectorAll('.top-right .stat-chip');
    if (chips[0]) chips[0].innerHTML = `🪔 <strong>${state.points}</strong> dhoop`;
    if (chips[1]) chips[1].innerHTML = `📿 <strong>${Object.keys(state.rites).length}/${RITES.length}</strong> rites`;
    if (chips[2]) chips[2].innerHTML = `🏺 <strong>${state.relics.length}/${RELICS.length}</strong> relics`;
  }

  /* ------------------------------------------------------------------ *
   *  Form bindings
   * ------------------------------------------------------------------ */

  function bindForms() {
    const initForm = $('#initiation-form');
    if (initForm) {
      initForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(initForm);
        const name = String(data.get('name') || '').trim();
        if (!name) return;
        const city = String(data.get('city') || '').trim() || 'Somewhere lovely';
        const film = String(data.get('film') || 'Koi... Mil Gaya');
        const mantra = String(data.get('mantra') || '').trim() || 'Rise, and say lovely on the way down.';
        const seed = hash(name + city + film);

        state.devotee = {
          name,
          city,
          film,
          mantra,
          id: `HRJ-${new Date().getFullYear()}-${String(seed % 9000 + 1000)}`,
          sigil: ['✋', '🤙', '🕉️', '💫', '🌌', '🪔', '⚡', '🎭'][seed % 8],
          joined: Date.now()
        };
        completeRite('passport');
        award(40, 'Initiation complete');
        toast(`Welcome to the Order, ${name.split(' ')[0]}. Your passport is ready.`, '🪪');
        save();
        render();
      });
    }

    const satsangForm = $('#satsang-form');
    if (satsangForm) {
      satsangForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(satsangForm);
        const text = String(data.get('text') || '').trim();
        if (!text) return;
        const author = String(data.get('author') || '').trim() || (state.devotee ? state.devotee.name : 'Anonymous Acolyte');
        state.posts.push({
          author,
          text,
          sigil: ['✋', '💫', '🤙', '🎭', '🪔', '🌌', '📿'][hash(author + text) % 7],
          ts: Date.now()
        });
        if (state.posts.length > 60) state.posts = state.posts.slice(-60);
        completeRite('satsang');
        award(25, 'Word offered to the Sangha');
        toast('Your word is on the wall. It looks lovely there.', '🕊️');
        save();
        render();
      });
    }
  }

  /* ------------------------------------------------------------------ *
   *  Actions
   * ------------------------------------------------------------------ */

  function drawOracle(deep = false) {
    const name = state.devotee ? state.devotee.name.split(' ')[0] : 'Seeker';
    const patron = AVATARS.find((a) => a.id === state.patron);
    const questions = [
      'should I say the thing I have been not saying',
      'is it finally time to dance in the kitchen',
      'will the second half be better than the first',
      'should I take the leap, or the stairs, or both'
    ];
    let text = rand(ORACLE_TEMPLATES)
      .replace('{name}', name)
      .replace('{lovely}', rand(['lovely', 'entirely lovely', 'unreasonably lovely', 'lovely, and then some']))
      .replace('{question}', rand(questions));

    if (deep && patron) {
      text += ` ${patron.name.split(' — ')[0]} adds, from the canon: “${patron.blessing}”`;
    }

    state.oracleCount = (state.oracleCount || 0) + 1;
    state.lastBlessing = text;
    completeRite('oracle');
    award(deep ? 20 : 10, deep ? 'Deep reading received' : 'Blessing received');
    save();

    const node = $('#oracle-text');
    if (node) {
      node.style.opacity = '0';
      node.style.transition = 'opacity .18s ease';
      setTimeout(() => {
        node.textContent = `“${text}”`;
        node.style.opacity = '1';
      }, 180);
    }
    const badge = document.querySelector('.oracle-card .badge.lovely');
    if (badge) badge.textContent = `For ${name}`;
    toast(deep ? 'The Oracle looked deeper. It seems pleased.' : 'A blessing condenses out of the air.', '🔮');

    const kpiValues = document.querySelectorAll('.kpis .kpi strong');
    if (state.view === 'oracle' && kpiValues.length >= 2) {
      kpiValues[0].textContent = state.oracleCount;
      const mood = state.oracleCount > 6 ? 'Delighted' : state.oracleCount > 2 ? 'Warming' : 'Watchful';
      kpiValues[1].textContent = mood;
    }
    paintChrome();

    // On the altar the "Word of the Day" card must show the fresh blessing.
    if (state.view === 'altar') render();
  }

  const actions = {
    go(payload) {
      const target = payload.view;
      if (!VIEW_TITLES[target]) return;
      state.view = target;
      save();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    offer(payload) {
      const off = OFFERINGS.find((o) => o.id === payload.off);
      if (!off) return;
      state.offerings[off.id] = (state.offerings[off.id] || 0) + 1;
      state.points += off.pts;
      toast(off.verb, off.icon);

      if (off.id === 'dhoop') completeRite('dhoop');
      if (off.id === 'coin') completeRite('coin');
      if (off.id === 'mudra') completeRite('mudra');
      if (off.id === 'lovely') completeRite('chant');

      save();
      // Refresh only the numbers, then re-render the altar softly if visible.
      if (state.view === 'altar') {
        paintChrome();
        render();
      } else {
        paintChrome();
      }
    },

    patron(payload) {
      const av = AVATARS.find((a) => a.id === payload.id);
      if (!av) return;
      if (state.patron === av.id) {
        toast(`${av.name.split(' — ')[0]} is already your patron. Loyalty noted.`, av.icon);
        return;
      }
      const wasNone = !state.patron;
      state.patron = av.id;
      completeRite('patron');
      if (wasNone) award(30, `Patron claimed: ${av.name.split(' — ')[0]}`);
      else award(10, `Patron changed to ${av.name.split(' — ')[0]}`);
      toast(`${av.name.split(' — ')[0]} accepts you. The sanctum reshuffles its light.`, av.icon);
      save();
      render();
    },

    'avatar-oracle'(payload) {
      const av = AVATARS.find((a) => a.id === payload.id);
      if (!av) return;
      state.lastBlessing = `${av.blessing}`;
      completeRite('oracle');
      award(8, `Blessing of Avatar ${av.numeral}`);
      toast(`${av.name.split(' — ')[0]}: “${av.blessing}”`, av.icon);
      save();
    },

    rite(payload) {
      const definition = RITES.find((r) => r.id === payload.id);
      if (!definition) return;
      if (state.rites[definition.id]) return;

      // Rites bound to a real interaction send the seeker to the room where it happens.
      const rooms = {
        oracle: 'oracle', jadoo: 'jadoo', patron: 'avatars',
        passport: 'initiation', satsang: 'satsang'
      };
      if (rooms[definition.id]) {
        toast(`This rite is observed in the ${VIEW_TITLES[rooms[definition.id]]}.`, definition.icon);
        actions.go({ view: rooms[definition.id] });
        return;
      }

      completeRite(definition.id);
      award(6, `Rite observed: ${definition.title}`);
      toast(`${definition.title} — observed. The sanctum notes it without judgement.`, definition.icon);
      save();
      render();
    },

    pad(payload) {
      const idx = Number(payload.pad);
      audio.play(idx);
    },

    'jadoo-all'() {
      PAD_NOTES.forEach((_, i) => setTimeout(() => audio.play(i), i * 240));
      award(12, 'Full scale sounded');
      completeRite('jadoo');
      save();
    },

    'oracle-draw'() { drawOracle(false); },
    'oracle-insight'() { drawOracle(true); },

    'oracle-share'() {
      const text = state.lastBlessing || 'The Oracle has not yet spoken.';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => toast('Blessing copied. Distribute responsibly.', '📋'))
          .catch(() => toast('Your browser declined the clipboard. The blessing remains yours.', '🔮'));
      } else {
        toast('No clipboard here. Read it aloud instead; that is more traditional.', '🔮');
      }
    },

    relic(payload) {
      const r = RELICS.find((x) => x.id === payload.id);
      if (!r || state.relics.includes(r.id)) return;
      if (state.points < r.cost) {
        toast(`Not enough dhoop. ${r.cost - state.points} more, and the vault will consider it.`, '🏺');
        return;
      }
      state.points -= r.cost;
      state.relics.push(r.id);
      award(15, `${r.name} acquired`);
      toast(`${r.name} enters your vault. It hums faintly.`, r.icon);
      save();
      render();
    },

    'passport-print'() {
      window.print();
    },

    'passport-reset'() {
      if (!state.devotee) return;
      if (!window.confirm('Renounce your devotion? Your passport will be shredded (deleted from this browser).')) return;
      state.devotee = null;
      delete state.rites.passport;
      save();
      toast('The passport is ash. You may begin again whenever you like.', '🪪');
      render();
    },

    'post-bless'(payload) {
      const id = Number(payload.id);
      const post = state.posts.find((p) => p.ts === id);
      if (!post) return;
      award(2, 'A word blessed');
      toast(`You bless ${post.author}'s word. The wall glows slightly.`, '🪔');
    },

    answer(payload) {
      const q = state.quiz;
      if (q.answered !== null) return;
      const idx = Number(payload.i);
      const correct = idx === TRIVIA[q.index].answer;
      q.answered = idx;
      if (correct) q.score += 1;
      save();
      render();
    },

    'quiz-next'() {
      const q = state.quiz;
      if (q.index + 1 >= TRIVIA.length) {
        q.done = true;
        const pct = Math.round((q.score / TRIVIA.length) * 100);
        award(q.score * 15 + (pct === 100 ? 60 : 0), `Trial concluded at ${pct}%`);
        toast(pct >= 75 ? 'The Order is impressed. It does not say so often.' : 'The trial ends. The films remain.', '⚔️');
      } else {
        q.index += 1;
        q.answered = null;
      }
      save();
      render();
    },

    'quiz-restart'() {
      state.quiz = { index: 0, score: 0, done: false, answered: null };
      save();
      render();
    },

    'toggle-mode'() {
      state.jadooMode = !state.jadooMode;
      document.body.classList.toggle('jadoo-mode', state.jadooMode);
      save();
      render();
      toast(state.jadooMode ? 'Jadoo mode. The sanctum turns blue and slightly hums.' : 'Solar gold. The sanctum remembers it is a temple.', state.jadooMode ? '🌌' : '☀️');
    },

    reset() {
      if (!window.confirm('Reset the entire sanctum? Dhoop, relics, rites, passport and wall posts will be cleared.')) return;
      const preservePosts = state.posts.filter((p) => SEED_POSTS.some((s) => s.ts === p.ts));
      state = defaultState();
      state.posts = preservePosts.length ? preservePosts : SEED_POSTS.slice();
      state.visits = 1;
      save();
      render();
      toast('The sanctum is swept clean. Broom provided by the Order.', '🧹');
    }
  };

  /* ------------------------------------------------------------------ *
   *  Event delegation
   * ------------------------------------------------------------------ */

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-act]');
    if (!trigger) return;
    const act = trigger.dataset.act;
    const handler = actions[act];
    if (!handler) return;
    if (trigger.disabled) return;
    e.preventDefault();
    handler({ ...trigger.dataset });

    if (act === 'pad') {
      const idx = Number(trigger.dataset.pad);
      const label = $('#scope-readout');
      if (label) {
        label.textContent = `▸ ${PAD_NOTES[idx].syllable} · ${PAD_NOTES[idx].note} · ${PAD_NOTES[idx].freq.toFixed(2)} Hz`;
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 8) {
      audio.play(n - 1);
      const label = $('#scope-readout');
      if (label) label.textContent = `▸ ${PAD_NOTES[n - 1].syllable} · ${PAD_NOTES[n - 1].note} · ${PAD_NOTES[n - 1].freq.toFixed(2)} Hz`;
    }
  });

  /* ------------------------------------------------------------------ *
   *  Boot
   * ------------------------------------------------------------------ */

  function boot() {
    cosmos.init();
    render();

    const { current } = rankFor(state.points);
    if (state.visits === 1) {
      setTimeout(() => toast('The sanctum opens. The dhoop is already lit for you.', '🕉️'), 500);
      setTimeout(() => toast('Tip: press 1–8 on the Jadoo Console to resonate.', '🎛️'), 3200);
    } else if (state.devotee) {
      setTimeout(() => toast(`Welcome back, ${state.devotee.name.split(' ')[0]} · ${current.title}`, '🪔'), 500);
    } else {
      setTimeout(() => toast('A seat is empty and it has your name on it.', '🪔'), 500);
    }

    save();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Expose a tiny, honest debug handle rather than a fake global API.
  window.Sanctum = {
    state: () => JSON.parse(JSON.stringify(state)),
    version: '3.0.0'
  };
})();

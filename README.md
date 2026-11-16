# 🕉️ Shri Hrithik Roshan Ji Sanctum — Order of the Sixth Thumb

A single-page, offline-first **fan-made parody shrine** built with plain HTML, CSS and vanilla JavaScript.
No frameworks, no build step, no tracking, no server. Everything you do stays in your own browser.

> This is affectionate fan fiction about a body of films. It is **not** a religion, charity, political
> organisation or anything else that exists in the real world, and it is not affiliated with Hrithik Roshan,
> his family, his representatives, or any film studio. No money is collected and no data leaves your browser.

---

## What's inside

### 🕯️ The Sanctum Altar
- Generous hero altar with a hand-drawn rotating **Seal of the Sixth Thumb** (inline SVG)
- Four offerings — dhoop, silver sikke, the Sixth Mudra, and the chant of "Lovely" — each awarding *dhoop* points
- Live standing panel with rank progression and progress bar
- Word of the Day oracle card
- The Five Pillars of the Sanctum creed

### 🌟 The Dashavatara Codex
Ten avatars, one per era of the canon (Rohit → Amaan → Rohan → Rohit Mehra → Karan → Krrish → Aryan → Akbar → Arjun → Anand).
Each card carries an epithet, a gift, a blessing, and a stat spread (Presence, Dance, Emotion, Action, Jadoo) rendered as bars.
Pick any one as your **patron**; the choice is reversible at any time.

### 🎛️ The Jadoo Resonance Console
- A real **Web Audio API synthesizer**: sine fundamental + detuned triangle a fifth above + sub-octave body, each with its own gain envelope
- Eight sargam pads (Sa Re Ga Ma Pa Dha Ni Sa') mapped to syllables (OM, HREEM, KREEM, SHREEM, JADOO, LOVELY, HRIT, SIXTH THUMB)
- Live **oscilloscope** drawn from an `AnalyserNode` time-domain buffer, with an animated fallback waveform when audio is silent
- Keyboard shortcuts **1–8** (ignored while typing in a field)
- "Play the full scale" arpeggio and a session log of the last syllables

### 📿 Liturgy & Trials
Nine observances tracked across the app (dhoop, chant, mudra, sikke, oracle, jadoo scale, patron, passport, satsang).
Each rite is recorded the first time you actually perform it, and the liturgy view marks the cycle complete when all nine land.

### 🔮 The Oracle of Lovely
A 16-template blessing generator that mixes your devotee name, your patron's blessing and your chosen deep question,
with copy-to-clipboard support. Drawings are counted, and the Oracle's mood changes as you return.

### 🏺 The Sacred Relics Vault
Eight relics purchasable with dhoop. Every relic is imaginary, ships nowhere, and grants no powers whatsoever.

### 🪪 Devotee Initiation
Generates a **Devotee Passport** with a deterministic cult ID (`HRJ-<year>-<digits>`), a sigil, your seat of devotion,
your founding film, your mantra and an initiation date. The passport rank updates live with your dhoop total.

### 🕊️ The Sangha Satsang Wall
Leave a word for the congregation (280 characters). Three seed posts greet new devotees; your own posts persist locally.
All user text is HTML-escaped before rendering.

### ⚔️ The Trial of Wissen
An eight-question trivia trial drawn from the films. Answers are marked instantly with an explanation, and the
conclusion awards dhoop plus a (completely informal) rank of scholar.

### ✨ Extras
- **Solar Gold** and **Jadoo Cosmic** visual modes, toggled from the header or sidebar
- Animated constellation canvas background with a slowly turning mandala
- Toast notifications for every action
- Full `localStorage` persistence, plus a one-click reset (with confirmation)
- Responsive layout down to phone widths, keyboard focus rings, a `prefers-reduced-motion` fallback, and a print stylesheet that puts only the passport on paper

---

## Running it

Any static file server works — there is no build step:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Audio requires a user gesture before it can start (a browser rule, not a sanctum rule), so press a pad or the
"Play the full scale" button once and the console wakes up.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Minimal shell: fonts, cosmos canvas, toast container, `#app` mount |
| `style.css` | Full design system — Solar Gold + Jadoo Cosmic themes, layout, components |
| `app.js` | All state, rendering, audio, persistence and interactions |
| `LICENSE` | MIT |

## Data & privacy

State lives under the `localStorage` key `hrj-sanctum-v3`. It contains only what you type into the ritual forms
and the counters you generate by clicking. Clearing site data (or the Reset button) wipes it. Nothing is sent anywhere;
there is no analytics, no network call after the page and fonts load.

## A note in good faith

The jokes here aim at the films, the fandom and the machinery of celebrity — never at real people's private lives.
If "cult" in the title ever reads as anything other than parody, that is a bug: the Sanctum collects nothing,
demands nothing, and would like everyone to go outside and watch a movie with a friend.

## License

MIT License. See [`LICENSE`](LICENSE).

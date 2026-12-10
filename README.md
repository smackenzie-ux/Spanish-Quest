# ¡Vamos! Spanish Quest

A free, three-year Mexican Spanish course that runs in the browser: 36 units from complete beginner (A1) to upper-intermediate (B2).

**Play it:** https://smackenzie-ux.github.io/Spanish-Quest/

## What's inside

- **Spaced repetition.** Every word and sentence comes back after 1, 2, 4, 7, 15 and 30 days. Miss one and it returns tomorrow.
- **Graded exercises.** Multiple choice, listening, fill the gap, sentence building, typing and speaking, getting harder as each item gets stronger.
- **Stories.** One short story per unit with comprehension questions. English support fades out over the three years.
- **Speaking.** The microphone listens, scores you out of 100 and shows which words it caught (Chrome, Edge and Safari). Other browsers use "say it, then check yourself".
- **Learning path.** One node per bite-sized lesson, with a story, speaking round and boss fight in every unit.
- **Game layer.** Levels, 43 badges, daily and weekly missions, monedas and a dress-up alebrije.
- **Timed games that teach.** Relámpago, Oído veloz, Sobrevive and Parejas pick due, weak and missed items first. A right answer on a due item counts as its review; a miss comes back the same day and lands in "Mis errores".
- **Turbo (rapid recall).** See the English, type the Spanish from memory. It moves on the instant you're right, adds time for each answer and gives a speed bonus under 4 seconds.
- **Arcade games.** Lotería (Mexican bingo: hear the word, find its card, fill a line), Lluvia de palabras (catch falling words before they land) and Memorama (flip-card memory). A "¡A jugar!" strip on the home screen opens them in one tap.
- **Power-ups.** Tiempo extra, Congelar, Doble puntos, 50/50 and Escudo, up to 3 per round in the timed games (Escudo and 50/50 also work against bosses). Earned by getting 10 spaced reviews right, ×10 combos, missions, bosses and the daily challenge, or bought with monedas. They change the clock and points, never the review: a mistake blocked by Escudo still comes back.

## How it teaches

Units are aligned to CEFR levels with can-do goals. Practice is built on retrieval practice and spaced repetition (Roediger and Karpicke 2006; Cepeda et al. 2006; Dunlosky et al. 2013), with graded difficulty, mixed review and same-day error correction. The course holds about 600 words and sentences: a solid A1 to A2 vocabulary with a grammar path to B2.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: layout, styles and game logic |
| `course-y1.js` | Year 1 content (A1 to A2) |
| `course-y2.js` | Year 2 content (A2 to B1) |
| `course-y3.js` | Year 3 content (B1 to B2) |
| `curriculum.js` | CEFR level and "I can…" goal for each unit |
| `dialogues.js` | Conversations for the lesson "Conversation" step (Year 1 so far) |
| `news.js` | Daily news lessons, newest first (latest 7) |

To add or change content, edit the `course-y*.js` files. Each unit lists its words (`w`), sentences (`x`) and story (`r`). Use `|` to separate other accepted answers.

## Privacy

There are no accounts, no tracking and no server. Progress is stored only in the visitor's own browser (localStorage). Clearing browser data resets it. Speech recognition is provided by the visitor's browser, which may send audio to the browser maker's speech service; this site never receives or stores audio.

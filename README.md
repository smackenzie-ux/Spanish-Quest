# ¡Vamos! Spanish Quest

A free, three-year Mexican Spanish course that runs in the browser: 36 units from complete beginner (A1) to upper-intermediate (B2).

**Play it:** https://smackenzie-ux.github.io/Spanish-Quest/

## Use it as an iPhone app

Open the link in Safari, tap ••• then Share, then **Add to Home Screen**, and leave **Open as Web App** on. It gets its own icon, runs full screen and opens offline.

- The app keeps its own progress, separate from Safari. Use **Back up or move progress** (bottom of the page) to copy it across.
- iOS does not offer speech recognition to Home Screen apps, so speaking exercises there use "say it, then check yourself".

## What's inside

- **Adaptive spaced repetition.** Each word and sentence has its own memory model (stability, difficulty, last review) using the open FSRS formulas. It comes back when your predicted recall drops to 90%, so gaps grow from a day to weeks, months and years. Recalling an answer (typing, speaking, building) stretches the gap more than recognising it in a multiple-choice question. A miss shrinks the gap instead of resetting it.
- **Successive relearning.** A missed item comes back a few questions later in the same session until you get it right, then again on later days. Daily review starts with the items you are most likely to have forgotten.
- **Steady workload.** New items pause when reviews pile up (2 new at 20 due, none at 40) and are capped at 20 a day.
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

Units are aligned to CEFR levels with can-do goals, the scale also used by the Instituto Cervantes *Plan curricular*. The practice design follows the research on long-term retention:

- Retrieval practice, and keep testing items you already know: about 80% vs 35% recall a week later (Karpicke and Roediger, 2008).
- Spacing, with gaps that grow as the time you want to remember for grows (Cepeda et al., 2008). Scheduling uses the FSRS model at 90% target retention.
- Successive relearning: recall to criterion in a session, then relearn across spaced sessions (Rawson, Dunlosky and Sciartelli, 2013).
- Recall formats over recognition for productive knowledge and spelling (Nakata, 2016).
- Blocked practice of new items, then mixed with earlier units; bosses include three earlier items (Suzuki and Sunada, 2019).
- High-frequency vocabulary first: Year 1 now adds 48 high-frequency words the course had been missing, such as sí, pero, ahora, esto and tener (checked against a Spanish subtitle frequency list).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: layout, styles and game logic |
| `course-y1.js` | Year 1 content (A1 to A2) |
| `course-y2.js` | Year 2 content (A2 to B1) |
| `course-y3.js` | Year 3 content (B1 to B2) |
| `curriculum.js` | CEFR level and "I can…" goal for each unit |
| `dialogues.js` | Conversations for the lesson "Conversation" step (Year 1 so far) |
| `manifest.webmanifest`, `sw.js`, `icons/`, `fonts/` | Home Screen app: name, icon, offline copy and fonts |
| `news.js` | Daily news lessons, newest first (latest 7) |

To add or change content, edit the `course-y*.js` files. Each unit lists its words (`w`), sentences (`x`) and story (`r`). Use `|` to separate other accepted answers.

## Privacy

There are no accounts, no tracking and no server. Progress is stored only in the visitor's own browser (localStorage). Clearing browser data resets it. Speech recognition is provided by the visitor's browser, which may send audio to the browser maker's speech service; this site never receives or stores audio.

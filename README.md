# Debug the Reasoning

**Built for ConstructEd 2026 — "Build beyond the right answer to construct a new educational future."**

🔗 **Live Demo:** https://lanternframestudio-design.github.io/debug-the-reasoning/

## The Problem
Most learning apps reward students for reaching the right final answer. A student can click the correct option, or copy a worked solution, without ever confronting the misconception behind their mistake.

## The Idea
Instead of solving problems, learners debug someone else's reasoning. Each subject starts with a short lesson, then moves into 20 practice questions where the player finds the first broken step and chooses why it is wrong.

## Subjects
| Subject | Lesson focus | Interactive element |
| :--- | :--- | :--- |
| Fractions | Adding denominators directly | Predict → Test → Revise lab with a twelfths bar |
| Algebra | Distributing over parentheses | Slider that tests any value of x |
| Coding | Off-by-one loops | Step-through loop debugger |
| Percentages | +50% then -50% | Slider showing the changing base |
| Everyday Logic | Averaging speeds | Slider for the return speed |

Each subject also has a 20-question Practice set (100 questions in total). Questions are generated from 15 misconception types with different numbers, so every playthrough is shuffled.

## Features
- **Lesson flow:** spot the flaw, use the sandbox, explain it in your own words, then solve a fresh transfer problem.
- **Rubric Coach:** a client-side check that looks for key ideas in an explanation and responds with a reflective prompt when one is missing. It matches keywords and does not judge whether an explanation is correct.
- **Create Studio:** teachers and students can author a puzzle and share it through a URL, with no database. Shared text is HTML-escaped.
- **Reasoning Analytics:** tracks diagnosis, explanation, and transfer results separately from raw scores.
- **XP, streaks, and sound:** synthesised with the Web Audio API, with no external audio files.

## Limitations
- Progress is stored only in the current browser session and resets on refresh.
- The Rubric Coach is keyword-based, so it can accept a loosely worded answer or miss a valid one.
- The practice bank uses templates and is not hand-written for each question.

## Built With
HTML5, Tailwind CSS (CDN), vanilla JavaScript, Web Audio API, GitHub Pages. There is no backend and no data is collected.

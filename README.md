# Fude 筆

Learn IELTS Academic Writing by taking it apart. Plain HTML/CSS/JS (no build step), wrapped for Android with Capacitor 9 (`com.mathepx.fude`).

- **Anatomy viewer** (`www/js/anatomi.js`): a model answer as a 3D object. Drag to turn, slide to separate the layers, tap a layer to focus it, open a paragraph into its sentences, Tour.
- **Task 1** (`task1.js`): anatomy of a report, reading the chart, paraphrase, overview, Trend Lab, comparisons and proportions, process diagrams (passive), maps.
- **Task 2** (`task2.js`): anatomy of an essay, question types, position and hedging, PEEL paragraph engine, Band 5→8 upgrade ladder, cohesion web, scoring criteria.
- **Sentence Forge** (`forge.js`): 20 high-band sentence patterns built from role-coloured tiles.
- **Practice** (`practice.js`, `ai.js`): timed writing with word targets, self-check, optional AI feedback with the learner's own Claude API key.

All charts, model answers and questions are original teaching material with illustrative data.

Build: `JAVA_HOME=~/development/jdk21/Contents/Home ANDROID_HOME=~/development/android-sdk npm run apk`

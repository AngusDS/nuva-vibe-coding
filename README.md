# Focus Training Games · 專注力訓練系統

A mobile-friendly web prototype for exploring short attention and memory games. The interface is in Traditional Chinese and offers three profiles for preschoolers, students and working adults, and older adults. Each profile has its own visual theme and opens the same four games.

| Game | What the player does |
| --- | --- |
| Reaction Timer | Tap when the screen turns green to measure reaction time. |
| Schulte Table | Find and select the numbers 1 through 25 in order. |
| Stroop Test | Match the ink color while ignoring the word. |
| Pattern Recall | Memorize a pattern and reproduce it on a grid. |

Players can see a score or elapsed time after a game and open a sample history screen. Profiles and history use mock data. The most recent result is held in memory for the current session.

## Run locally

Use Node.js 24 LTS and npm. Run these commands from the repository root.

```sh
cd focus-app
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), select a profile, and choose a game.

## Tests

Run from `focus-app` after installing dependencies.

```sh
npx vitest run tests/game-logic.test.ts tests/store.test.ts
npx playwright install chromium
npx playwright test
```

The Vitest tests cover Schulte Table number generation and profile selection. The Playwright test exercises choosing a profile, playing Reaction Timer, viewing the result, and returning to the menu.

## Project files

- [Application](focus-app/) · Next.js, React, TypeScript, Tailwind CSS, and Zustand
- [Product requirements](md_home/prd.md) and [technical specification](md_home/spec.md)
- [Implementation plan](md_home/implementation_plan_v1.md) and [test plan](md_home/testing_v1.md)

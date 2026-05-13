# Work Summary

## Bug Fixes

### 1. Double time bonus (`GameScreen.tsx`, `useGameState.ts`)
`GameScreen.handleComplete` called `onScoreUpdate(totalScore)` adding both base score and time bonus, then `completeLevel` in `useGameState` added the time bonus again. Score was inflated by 2× the bonus.
**Fix**: `GameScreen` now only calls `onScoreUpdate(baseScore)`. Time bonus is added once by `completeLevel`.

### 2. LevelCompleteScreen showed score=0 (`App.tsx`)
`handleLevelComplete` read `gameState.score` which was still 0 from `resetLevel` due to React batching.
**Fix**: `GameScreen` passes `baseScore` directly to `onComplete(timeRemaining, baseScore)`, and `App` uses it instead of the stale `gameState.score`.

### 3. SequencePuzzle sequence kept growing after mistake (`SequencePuzzle.tsx`)
On mistake, `setSequence([])` was scheduled but `startNewRound()` captured the old `sequence` from its closure, building `[...oldSequence, random]` instead of `[random]`.
**Fix**: Added `useRef` to track the active sequence. `startNewRound` reads from the ref, and the mistake handler resets `ref.current = []` before restarting.

### 4. Infinite re-render loop (`useGameState.ts`)
`checkAchievements` in `App.tsx` called `updateAchievementProgress` every render, which always created a new state object → triggered re-render → ran the effect again → infinite loop.
**Fix**: `updateAchievementProgress` now short-circuits by returning `prev` (same reference) when the progress value hasn't changed, preventing unnecessary re-renders.

## New Feature: Free Play Mode

- **`FreePlaySelect.tsx`** — Screen to pick any puzzle type (Memory/Pattern/Sequence) and difficulty (1–4 via slider)
- **`FreePlayGame.tsx`** — Standalone game screen with timer/lives/score that handles completion and game over internally
- **`MainMenu.tsx`** — Added "Free Play" button between Level Select and Reset Progress
- **`App.tsx`** — Added `freeplay` and `freeplayGame` screens with navigation wiring

Free play uses a 60s timer, 3 lives, and 100-point base score with time bonus. Runs independently of the level progression campaign.

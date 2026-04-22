# Four Pillars of Exercise — Shareable State

This project is ready for design. All core logic is implemented and all screens are navigable.

## What's Built

### ✅ Complete Core Logic
- **Pillar configuration** (`src/domain/pillarConfig.ts`) — all 4 pillars, body parts, movement patterns
- **2-pass builder state machine** (`src/stores/builderStore.ts`) — manages the flow from pillar selection → body parts → movements → review
- **Coverage scoring** (`src/domain/coverage.ts`) — pure function that rates routines with per-pillar feedback
- **WatermelonDB schema** (`src/db/schema.ts`) — relational database design
- **Seed data** (`src/data/seed/movements.json`) — 18 exercises to start

### ✅ Navigable Screens (Placeholder UI)
- **Today** — Shows planned workout + coverage score
- **Plan** — Create new routine button, saved routines library
- **History** — Workout history + stats
- **Profile** — Fitness settings, weekly targets, available equipment
- **Builder** — Full 4-phase flow (pillar select → body parts → movements → review)

### 🎨 Ready for Design

All screens have **minimal styling** (gray placeholders, basic typography). This is intentional—it's ready for Claude Design (or your designer) to create a beautiful, cohesive theme.

## How to Share with Claude Design

1. **Share the GitHub repo** — Everything is committed
2. **Point to the app structure** — All navigable, no dead ends
3. **Show the builder flow** — Tap "Create New Routine" in Plan tab → walks through 4-phase picker
4. **Highlight the data layer** — All logic in `src/`, fully typed TypeScript
5. **Design can now**:
   - Create a visual identity (colors, typography, icons)
   - Style all screens (placeholders → beautiful UI)
   - Add animations/micro-interactions
   - Build on top of the working state machine

## To Run

```bash
cd ~/Projects/four-pillars-of-exercise
npm start        # Start dev server
npm run web      # Test in browser
npm run ios      # Run on iOS simulator (macOS)
npm run android  # Run on Android emulator
```

## What Design Needs to Do

Create designs for:
1. **4 pillar visual identity** — icons, colors, personality for Strength/Cardio/Flexibility/Rest
2. **Card designs** — body part cards and movement cards (for swipe flow)
3. **Coverage badge** — visual representation of routine quality
4. **Home screen** — today's workout display, coverage, streak tracker
5. **Builder flow** — pillar selector, body part pass, movement pass, review screen
6. **Routine library** — saved routines list
7. **History calendar** — past workouts, stats
8. **Settings** — profile, equipment, targets

All screens have structure. Design adds the beauty.

## Stack Recap

- **Framework**: Expo Router (file-based routing)
- **State**: Zustand (simple, typed)
- **Gestures**: Reanimated v3 (ready for card swipes)
- **Data**: WatermelonDB (offline-first)
- **Code**: Full TypeScript, no unused dependencies

## Next After Design

Once designs are finalized:
1. Implement SwipeCard gesture component (Reanimated animations)
2. Style all screens per design system
3. Connect WatermelonDB initialization
4. Build set/rep logger for active workout
5. Add persistence (MMKV for preferences)

**Everything needed for beautiful, functional design is in place.**

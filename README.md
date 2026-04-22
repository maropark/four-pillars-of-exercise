# Four Pillars of Exercise

A mobile fitness app with an interactive card-swipe routine builder. Athletes design well-covered daily workouts by selecting target body parts and movements.

## Architecture

### Four Pillars
- **Strength** (weight lifting, resistance training)
- **Cardio** (steady-state & intervals)
- **Flexibility** (mobility, stretching)
- **Rest** (recovery, active recovery)

### Core Features
- 2-pass card-swipe routine builder
  - **Pass 1**: Select target body parts
  - **Pass 2**: Choose specific movements for selected parts
- Coverage scoring system (pure function, reactive)
- Offline-first data with WatermelonDB

## Tech Stack
- **Framework**: Expo (managed)
- **Navigation**: React Navigation v7
- **Gestures**: React Native Gesture Handler + Reanimated v3
- **State**: Zustand
- **Persistence**: WatermelonDB (relational) + MMKV (fast key-value)
- **Forms**: React Hook Form
- **Dates**: date-fns

## Folder Structure
```
app/                         # Screens (Expo Router / React Navigation)
  /(tabs)/                   # Bottom tab navigation
  /builder/                  # 2-pass routine builder screens
  /workout/                  # Active workout, completion
  /routine/                  # Routine detail

src/
  /components
    /cards                   # SwipeCard, BodyPartCard, MovementCard
    /coverage                # Coverage visualization
    /shared                  # Reusable UI components
    /workout                 # Workout-specific components

  /stores                    # Zustand stores (builderStore, etc.)
  
  /db                        # WatermelonDB setup
    schema.ts               # Database schema
    models/                 # Model definitions
    queries/                # Database queries

  /domain                    # Business logic
    pillarConfig.ts         # Single source of truth for pillar/body part/movement rules
    coverage.ts             # Coverage scoring logic
    routineBuilder.ts       # Routine building utilities

  /data/seed                 # Seed data (movements, body parts, pillars)
  
  /hooks                     # Custom React hooks
  
  /types                     # TypeScript type definitions
```

## Implementation Progress

### ✅ Complete
- `src/domain/pillarConfig.ts` — Pillar and body part definitions
- `src/stores/builderStore.ts` — 2-pass builder state machine (Zustand)
- `src/domain/coverage.ts` — Coverage scoring + feedback
- `src/db/schema.ts` — WatermelonDB schema
- `App.tsx` — Basic navigation structure

### Next Steps
1. Create `SwipeCard.tsx` component with gesture logic
2. Create body part and movement card components
3. Set up WatermelonDB database initialization
4. Create seed data (movements.json, bodyParts.json)
5. Build routine builder screens (BodyPartPassScreen, MovementPassScreen, RoutineReviewScreen)
6. Implement coverage display components
7. Build home/today screen

## Running the App
```bash
npm start          # Start Expo dev server
npm run web        # Run in web browser (testing)
npm run ios        # Run on iOS simulator (requires macOS)
npm run android    # Run on Android emulator
```

## Key Design Decisions
- **Builder as a state machine**: Zustand store manages phase, passes, and assembled routine
- **Coverage is a pure function**: `computeCoverageScore()` never stores state, always recomputes
- **SwipeCard is gesture-only**: Card swipe logic fully decoupled from content (reusable across Pass 1 & 2)
- **Pillar config is one file**: All rules, body parts, and movement patterns centralized in `pillarConfig.ts`
- **Seed data ships with app**: No network needed for core functionality

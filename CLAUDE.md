# Birdie — Project Context

## What this is
A mobile app for people on walks. The user photographs something in nature (plant, bird, insect, mushroom, etc.), the app identifies it, then quizzes the user on it (e.g. "What is this?" or "Which family does this belong to?"). Once the quiz is answered, the species goes into the user's personal **collection** (like a field guide / Pokédex). The goal is a light, fun game that teaches people about nature.

## Who is building it
A third-year CS student who has taken mobile development and computer vision / ML classes but has **little hands-on coding experience**. This is a portfolio/learning project meant to show both **mobile app development** and **CV/ML** skills.

How to work with them:
- Explain the *why* behind decisions, not just the code. Name the concept (e.g. "this is a custom hook", "this is transfer learning") so they can look it up.
- Prefer small, incremental steps they can run and understand over big rewrites.
- Favor simple, standard tools over clever abstractions. Don't add dependencies without saying why.
- When there's a real ML choice to make (pretrained API vs. on-device model vs. training their own), lay out the trade-off briefly and recommend one.

## Repo layout
The Expo app lives at the repo root.
```
birdie/
├── CLAUDE.md          # this file
├── AGENTS.md          # Expo-specific rules — READ BEFORE TOUCHING APP CODE
├── ROADMAP.md         # step-by-step plan
├── app.json           # Expo app config (name, icons, permissions, plugins)
├── tailwind.config.js # NativeWind / Tailwind v3 config
├── src/
│   ├── app/           # Expo Router screens (file = route)
│   ├── components/
│   ├── services/      # identify(), collection — screens call these, never APIs/DB directly
│   └── global.css
└── assets/
```
`example/` is the old Expo starter code moved aside by reset-project (gitignored, excluded from tsc) — reference only.
Future: `ml/` for Python model training/evaluation. If added, exclude it in `tsconfig.json`.

## Tech stack
- **Mobile:** Expo SDK 58, React Native 0.88, React 19, TypeScript, Expo Router.
- **Camera / images:** use Expo modules (`expo-camera` / `expo-image-picker`, `expo-image`). Install with `npx expo install`.
- **Identification (planned, phased):**
  1. Start with a hosted identification API (e.g. iNaturalist computer-vision, Pl@ntNet) or a vision-capable LLM to get the game loop working end to end.
  2. Then add an on-device model (e.g. a pretrained MobileNet/EfficientNet fine-tuned via transfer learning, exported to TFLite/ONNX/Core ML) — this is the main "ML" showcase.
- **Storage:** start local (`expo-sqlite` or AsyncStorage) for the collection; add a backend/auth only if needed.

## Core game loop
1. **Capture** — take a photo (or pick from library).
2. **Identify** — get top-k predictions with confidence scores.
3. **Quiz** — generate a question from the top prediction (multiple choice, distractors from similar species / other top-k guesses).
4. **Reveal** — show answer + a short fun fact.
5. **Collect** — save species, photo, date, location to the collection.

## Conventions
- Follow `AGENTS.md`: Expo APIs change every SDK — check the versioned docs instead of relying on memory.
- Before calling a task done: `npx expo lint` and `npx tsc --noEmit`.
- Never commit API keys. Use `.env` (gitignored) with `EXPO_PUBLIC_` prefix only for values safe to ship in the client; real secrets belong on a server.
- Keep non-screen code out of `src/app/`.

## Roadmap
The step-by-step plan lives in `ROADMAP.md`. When starting work, check which phase/step is next and keep the checkboxes updated.

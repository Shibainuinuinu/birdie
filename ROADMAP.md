# Birdie Roadmap

**Strategy:** with setup done, get one full playable round (snap → identify → quiz → collect) working on your phone as early as possible, building each piece **for real**. Polish comes after the loop works. Then train your own model.

Every phase ends with something you can **run on your phone**. Check items off as you go.

> Tip: after each step, run the app, commit (`git commit`), and only then move on. Small commits = easy to undo mistakes.

```
Phase 1  Build the core loop      ← camera, identification, quiz, collection (all real)
Phase 2  Your own ML model ⭐
Phase 3  Polish & fun
Phase 4  Ship it
```

**One rule that pays off later:** screens never call APIs or the database directly. They call small functions in `src/services/` (`identify()`, `getFinds()`, `addFind()`). That way you can swap the API for your own model in Phase 2 without touching any screen.

---

## Phase 1 — Build the core loop (~4–6 weeks)
Goal: play a real round on a real walk. Keep the UI plain; polish is Phase 3.

### 1a. Skeleton & types
- [ ] Tabs: **Capture**, **Collection**, **Profile** (`src/app/(tabs)/_layout.tsx`)
- [ ] Define TypeScript types in `src/types.ts`: `Prediction` (name, scientific name, confidence, category), `Find` (species, photo, date, location, quizCorrect)
- [ ] One reusable `Button` component in `src/components/`

### 1b. Camera
- [ ] `npx expo install expo-image-picker`; add permission messages in `app.json`
- [ ] Capture screen: "Take photo" + "Choose from library"; show the photo
- [ ] Handle permission denied with a friendly message
- [ ] Compress/resize the photo (`expo-image-manipulator`) — smaller uploads, faster inference later

### 1c. Identification
- [ ] Create `src/services/identify.ts` → `identify(photoUri): Promise<Prediction[]>`
- [ ] *(Optional shortcut)* have it return one hardcoded result for now so you can build the quiz without waiting on API setup
- [ ] Pick an API (iNaturalist CV, Pl@ntNet, or a vision-capable LLM); check free tier & terms
- [ ] Try it from a quick test script first to understand the response
- [ ] Expo API route `src/app/api/identify+api.ts` holds the key (in `.env`, gitignored) and forwards the photo
- [ ] `identify()` calls your API route and maps the response to `Prediction[]`
- [ ] Loading state; errors: network failure, nothing found, low confidence ("Try another angle")

### 1d. Quiz
- [ ] Quiz flow as stack screens outside the tabs: `src/app/quiz.tsx`, `src/app/reveal.tsx`
- [ ] "What is this?" with 4 answers; distractors = other top-k predictions, then same-category species from a small local list
- [ ] Shuffle answers; tap shows correct/incorrect
- [ ] Unit tests for the quiz-generation function (pure logic — perfect first tests)
- [ ] Reveal screen: name, scientific name, fun fact (API response or Wikipedia summary API)
- [ ] Second question type (family, habitat, edible/toxic, native/invasive); scoring

### 1e. Collection
- [ ] `npx expo install expo-sqlite`; create a `finds` table
- [ ] `src/services/collection.ts` → `getFinds()`, `getFind(id)`, `addFind(find)`
- [ ] Copy photos into app storage (`expo-file-system`) so they aren't lost
- [ ] "Add to collection" on Reveal → `addFind()`
- [ ] Collection grid with `FlatList`; detail screen `src/app/collection/[id].tsx`
- [ ] Duplicates: same species again → increase count, keep best photo
- [ ] Location with `expo-location`; filter by category
- [ ] Profile: total finds, quiz accuracy

✅ **Milestone: MVP.** Go on a real walk and play it. Write down what's annoying.

**You'll learn:** Expo Router (tabs, stacks, dynamic routes), components & props, state, TypeScript types, native modules & permissions, HTTP/`fetch`, API routes, secrets handling, unit tests, SQL, file storage.

---

## Phase 2 — Your own ML model (~3–5 weeks) ⭐ the CV/ML showcase
Goal: identify species on-device with a model *you* trained. Work in a new top-level `ml/` folder (Python).

- [ ] Python env (`venv` or `uv`), Jupyter, PyTorch (or TensorFlow)
- [ ] Narrow scope: 30–100 common species in your area (birds *or* plants first)
- [ ] Dataset from iNaturalist / GBIF research-grade images (check licenses); train/val/test split
- [ ] Baseline: pretrained MobileNetV3 / EfficientNet-Lite, train only the last layer (transfer learning)
- [ ] Data augmentation; then fine-tune more layers
- [ ] Evaluate: top-1 / top-5 accuracy, confusion matrix, inspect mistakes
- [ ] Export to TFLite or Core ML; try quantization to shrink it
- [ ] Run it in the app (e.g. `react-native-fast-tflite`) — needs a **development build**, not Expo Go
- [ ] Preprocess in-app exactly like training (resize, normalize)
- [ ] Swap `identify()` to hybrid: your model when confident, API fallback otherwise
- [ ] Write up results: accuracy, model size, speed vs. the API

**You'll learn:** datasets, transfer learning, evaluation, model export & quantization, on-device inference.

---

## Phase 3 — Polish & fun (ongoing)
Now make it look and feel good.

- [ ] Visual design pass: colors, typography, spacing, custom theme in `tailwind.config.js`
- [ ] Animations on correct answers (Reanimated) + haptics (`expo-haptics`)
- [ ] Map of your finds (`react-native-maps`)
- [ ] Streaks, daily goals, badges ("10 birds", "first mushroom")
- [ ] Rarity tiers based on how common a species is locally
- [ ] Onboarding screens; offline support

---

## Phase 4 — Ship it (~1 week)
- [ ] App icon & splash screen
- [ ] Error tracking; tests for core logic
- [ ] Build with EAS (`npx eas-cli@latest build`)
- [ ] TestFlight / internal testing with friends
- [ ] Portfolio README: screenshots, demo GIF, ML results

---

## Stretch ideas
- Accounts + cloud sync (Supabase)
- Friends & leaderboards
- Object detection (locate the animal, crop, then classify)
- Active learning: users confirm/correct IDs to grow your dataset

# Birdie 🌿

**Turn your walks into a nature quiz.** Snap a photo of a plant, bird, bug, or mushroom, guess what it is, and add it to your personal collection.

## How it works
1. **Snap** a photo of something you spot outdoors.
2. **Identify** — a computer vision model figures out what it is.
3. **Quiz** — you guess the species (or its family, habitat, a fun fact...).
4. **Collect** — it's saved to your collection with the photo, date, and location.

Over time you build up a personal field guide of everything you've found.

## Tech stack
| Area | Tools |
|---|---|
| Mobile app | Expo (React Native), TypeScript, Expo Router |
| Camera & images | expo-camera / expo-image-picker, expo-image |
| Species identification | Hosted vision API to start → custom on-device model (transfer learning, TFLite / Core ML) |
| Local storage | expo-sqlite |

## Getting started
Prerequisites: [Node.js](https://nodejs.org/) (LTS) and the **Expo Go** app on your phone, or an iOS simulator / Android emulator.

```bash
npm install
npx expo start
```
Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Project structure
```
birdie/
├── src/app/  # screens (Expo Router)
├── src/      # components, services, styles
├── assets/   # images & icons
└── ml/       # (planned) model training & evaluation
```

## Roadmap
- [ ] Camera / photo picker screen
- [ ] Identification via a hosted API
- [ ] Multiple-choice quiz screen
- [ ] Collection screen with local storage
- [ ] Location + date tagging, map of finds
- [ ] Train & ship an on-device classification model
- [ ] Compare on-device model vs. API accuracy
- [ ] Streaks, badges, and rarity

## License
See [LICENSE](LICENSE).

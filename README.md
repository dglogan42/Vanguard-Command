# VANGUARD COMMAND

Offline turn-based squad tactics for **Android sideload** and **PC browser**.

Grid movement + ranged combat, cards you draw each round, and a three-role squad (assault / sniper / support). Four operations. Progress and the leaderboard stay on-device.

Package: `com.vanguard.command` · minSdk 26 (Android 8) · targetSdk 35 · version 1.0

Original game. Inspired by the *Mario + Rabbids* / *Midnight Suns* / *Girls' Frontline* loop — not a port, not affiliated with Nintendo, Marvel, or MICA.

## Play on Android

Sideload **VanguardCommand-debug.apk** (Android 8+). No internet permission.

## Play on PC

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. The Express leaderboard server is optional; the APK and the built client use localStorage instead.

## Campaign

| Op | Sector | Notes |
|----|--------|--------|
| OP-07 | Sector 7 | Scrap patrol + brute |
| OP-12 | Foundry | Heat corridor, two brutes |
| OP-19 | Ridge Line | Long-range marksmen |
| OP-30 | Core Vault | Overlord boss |

Clear one to unlock the next. Fastest clears log to the on-device command board.

## How to play

- Tap a cyan squad member to select them
- Tap a highlighted tile to move, or a red-outlined hostile to fire
- Each round you draw 3 tactical cards and get 3 energy
- **HOLD** skips a unit. **END ROUND** starts the hostile phase
- Obstacles block movement and cut damage to units next to them

## Project layout

```
client/                 React (Vite) game
  src/game/             grid, combat, cards, AI
  src/components/       HUD, briefing, overlay
server/                 optional Express leaderboard (PC only)
android/                WebView host
  app/src/main/assets/www/   production Vite build
```

## Build the APK

Requires JDK 17 and Android SDK 35. `android/local.properties` must set `sdk.dir=`.

Gradle resolves Android libraries from **Google Maven** then **Maven Central** (`android/settings.gradle` → `dependencyResolutionManagement.repositories`). Do not add JCenter.

```powershell
cd client
npm.cmd install
npm.cmd run build
# copy client/dist → android/app/src/main/assets/www
cd ..\android
.\gradlew.bat assembleDebug
```

Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`

## License

MIT. See [LICENSE](LICENSE) if present.

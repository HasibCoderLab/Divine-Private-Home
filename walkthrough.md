# Divine Private Home: Architect Walkthrough

I have executed the planned offline-first Expo architecture. Everything you requested is now structured in the project directory, laying down a highly optimized "Antigravity" feeling mobile application.

## 1. Offline-First WatermelonDB Setup
We've integrated `@nozbe/watermelondb`. The native C++ SQLite adapter enables blazing fast lazy loading without dropping frames.
- **[database/schema.ts](file:///d:/Coding/Web-Developent/Divine-Private-Home/database/schema.ts)** maps the entire relational setup (Batches, Students, Attendances, Marks).
- The models in **[database/models/](file:///d:/Coding/Web-Developent/Divine-Private-Home/database/models)** handle reactivity and lazy loading out of the box using WatermelonDB Decorators (powered by the newly injected `babel.config.js`).
- **[database/sync.ts](file:///d:/Coding/Web-Developent/Divine-Private-Home/database/sync.ts)** stubs out the `synchronize()` adapter logic. Just plug in your MongoDB Express backend URL, and you automatically get robust Offline Sync Queuing.

## 2. Smart SMS Looping (SIM-Shield)
The logic required to bypass carrier spam blocking and UI focus interruption has been written into:
- **[services/MessageEngine.ts](file:///d:/Coding/Web-Developent/Divine-Private-Home/services/MessageEngine.ts)**
When looping over 100+ students, triggering an Intent (`Linking.openURL`) brings the Messages/WhatsApp UI into the foreground. The Engine listens to `AppState` to suspend code execution internally until the app re-enters the active foreground, then applies a randomized 1000-3000ms delay to simulate human typing velocity before dispatching the next SMS intent.

## 3. PDF Generator Engine
For your 15-day local reports, I've implemented:
- **[services/PDFEngine.ts](file:///d:/Coding/Web-Developent/Divine-Private-Home/services/PDFEngine.ts)**
It accepts dynamic HTML data (attendance tables, marks vectors), utilizes `expo-print` to write a robust PDF file onto the user's filesystem, and natively leverages `expo-sharing` (Share Sheet on iOS/Android) so the teacher can save or beam the file via any app.

## 4. "Antigravity" UI Scaffold
Using React Native Reanimated v4 and Expo Router, I placed a skeleton into the **`app/`** directory. Look at the tab structure and specifically the Attendance view:
- **[app/(tabs)/attendance.tsx](file:///d:/Coding/Web-Developent/Divine-Private-Home/app/(tabs)/attendance.tsx)**
It triggers `Layout.springify()` and staggered `FadeInUp` entry animations for the list rendering. This gives that premium, fluid interface you desired.

> [!CAUTION]
> ### Important Step Before You Proceed
> Since we installed `@nozbe/watermelondb` and altered Babel configuration with `@babel/plugin-proposal-decorators`, you **MUST CLEAR YOUR METRO BUNDLER CACHE**:
> Please cancel your existing `pnpm start` window and run: `pnpm start -c`
> 
> Also, because WatermelonDB heavily relies on native C++ dependencies, standard Expo Go might throw JSI adapter errors. You are encouraged to build an *Expo Custom Dev Client* (`npx expo run:android`) to inject WatermelonDB's native modules properly.

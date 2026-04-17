# Architectural Breakdown: Divine Private Home

This document outlines the architecture and implementation plan for the minimal, high-performance, and scalable Expo application "Divine Private Home".

## Goal Description

Establish the boilerplate and core architecture for the application, fulfilling the specific requirements for an offline-first experience with a clean UI, custom theming, structured database setup via WatermelonDB, and an underlying SMS dispatch system that follows Android Intent loops. 

## User Review Required

> [!IMPORTANT]
> Please review the architectural breakdown below. Once you approve this plan, I will generate the code for each section progressively.

## 1. File Tree architecture

The project will be organized efficiently to support a scalable feature set and offline-first capabilities.

```text
d:\Coding\Web-Developent\Divine-Private-Home
├── app/                  # Expo Router views (UI Foundations)
│   ├── (tabs)/           # Main tab navigation
│   ├── _layout.tsx       # Root layout file (Provider wrapping & theme config)
│   └── +not-found.tsx    # 404 screen
├── components/           # Reusable UI components (Clean & Eye-catching UI)
│   ├── typography/       # Text components
│   ├── layout/           # View wrappers, cards
│   └── forms/            # Inputs, Buttons
├── constants/            # Global constants
│   ├── Colors.ts         # Theme Configuration (Dark/Light mode, Accents)
│   └── theme.ts          # Typography and styling spacing guidelines
├── database/             # WatermelonDB Configuration & Models
│   ├── models/           # All table models (Student, Batch, Attendance, etc.)
│   ├── schema.ts         # Database schemas
│   └── index.ts          # Database instance initialization
└── hooks/                # Custom React Hooks
    ├── useSMS.ts         # Android Intent looper for SMS handling
    └── useDatabase.ts    # React Context hooks for WatermelonDB (optional)
```

## 2. Database Layer Setup

We will configure the core WatermelonDB SQLite adapter:

### `database/schema.ts`
Establish the `appSchema` covering the core entities and relationships needed for "Offline-First":
- `students`, `batches`, `student_batches`, `sessions`, `attendances`, `marks`, `message_templates`.

### `database/index.ts`
Setup the `Database` instance wrapped with the `SQLiteAdapter` focusing on iOS and Android configuration, with JSI integration enabled for supreme performance.

## 3. Core Models Optimization

For WatermelonDB to work seamlessly with strict TypeScript (avoiding the "Definitely assigned fields" TS2564 error), each model property must use the definite assignment assertion modifier (`!`).

**Example Fix for `Student.ts`:**
```diff
- @field('name') name: string;
+ @field('name') name!: string;
```
This fix will be applied across all core models: `Student.ts`, `Batch.ts`, `Attendance.ts`, `Session.ts`, `Mark.ts`, `StudentBatch.ts`, and `MessageTemplate.ts`.

## 4. UI Foundations & Theming

A sophisticated, eye-catching UI starts at the root layout.

### `app/_layout.tsx`
We will wrap the application within a Theme Provider, mapping custom typography and custom color palettes directly into `ThemeProvider` from `@react-navigation/native` and our own Context if needed.

### `constants/Colors.ts` & `constants/theme.ts`
We will overhaul `theme.ts` (currently an Expo default) into a polished, premium aesthetic color schema (high-contrast text, sleek backgrounds) adhering to modern minimalist principles.

## 5. SMS Logic Hook

The app requires an Android-based hook to process background/foreground SMS loops via Intents.

### `hooks/useSMS.ts`
We will design a React hook `useSMS` that:
1. Accepts an array of recipient phone numbers and a message payload.
2. Loops through the recipients.
3. Uses `expo-linking` (with SMS URI schema `sms:number?body=text`) to fire an Intent.
4. Pauses for `5000ms` (5 seconds) before proceeding to the next message to prevent spam triggers and intent collisions.
5. Keeps track of sent vs. failed states.

## Verification Plan

### Automated Tests
- TypeScript Compiler (`tsc --noEmit`) to verify that the "Definitely assigned" errors are resolved in all models.

### Manual Verification
- Render the application layout using `npx expo start` to verify that the Expo Router resolves the root `_layout.tsx` with the updated custom Theme.
- Test the `useSMS` hook with dummy contacts using an Android physical device to verify the 5-second interval delay and successful Intent handoff.

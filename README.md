# Astrology Platform Mobile Application

## Overview

This project is a React Native application built using Clean Architecture and Feature-Based Modular Architecture.

The platform supports two primary user roles:

1. Customer
2. Astrologer

The application provides:

* Authentication
* Profile Management
* Astrologer Discovery
* Booking Management
* Chat
* Audio Calls
* Video Calls
* Wallet
* Payments
* Notifications
* Reviews & Ratings
* Real-Time Status Updates

---

# Technology Stack

| Layer            | Technology               |
| ---------------- | ------------------------ |
| Framework        | React Native             |
| Language         | TypeScript               |
| Architecture     | Clean Architecture       |
| Modularization   | Feature Modules          |
| State Management | Redux Toolkit            |
| API Layer        | Apollo GraphQL           |
| Navigation       | React Navigation         |
| Local Storage    | MMKV                     |
| Forms            | React Hook Form          |
| Validation       | Zod                      |
| Notifications    | Firebase Cloud Messaging |
| Analytics        | Firebase Analytics       |
| Crash Reporting  | Firebase Crashlytics     |

---

# Architecture Principles

The project follows:

* Separation of Concerns
* Single Responsibility Principle
* Dependency Inversion
* Feature Isolation
* Scalable Modular Design

Application Flow:

```
Presentation
↓
Redux State
↓
Use Case
↓
Repository Interface
↓
Repository Implementation
↓
Apollo Client
↓
GraphQL Backend
```

---

# High Level Folder Structure

```
src/
│
├── app/
├── core/
├── shared/
├── features/
└── assets/
```

---

# Application Layer

Responsible for application bootstrap.

`src/app/`

```
app/
├── navigation/
├── providers/
├── store/
└── App.tsx
```

Responsibilities:

* Navigation
* Redux Store
* Apollo Provider
* Global Providers
* App Initialization

---

# Core Layer

Contains reusable infrastructure.

`src/core/`

```
core/
├── graphql/
├── storage/
├── analytics/
├── permissions/
├── constants/
├── config/
└── localization/
```

Responsibilities:

* Networking
* Storage
* Environment Configuration
* Analytics
* Shared Infrastructure

---

# Shared Layer

Reusable components and utilities.

`src/shared/`

```
shared/
├── components/
├── hooks/
├── theme/
├── utils/
├── constants/
└── types/
```

Examples:

* Button
* Loader
* Modal
* Avatar
* App Typography
* Theme Tokens

---

# Features Layer

Each business feature owns its complete implementation.

```
features/
├── auth/
├── astrologers/
├── booking/
├── wallet/
├── chat/
├── calls/
├── payments/
├── notifications/
├── profile/
└── settings/
```

---

# Feature Architecture

Every feature follows Clean Architecture.

```
features/
└── booking/
    │
    ├── presentation/
    │
    ├── domain/
    │
    ├── data/
    │
    └── state/
```

---

# Presentation Layer

```
presentation/
├── screens/
├── components/
├── hooks/
└── navigation/
```

Responsibilities:

* UI Rendering
* User Interaction
* Navigation
* Form Handling

Rules:

* No API Calls
* No Business Logic
* No Direct Storage Access

---

# Domain Layer

Contains business logic.

```
domain/
├── models/
├── repository/
└── usecases/
```

Examples:

```
models/
├── User.ts
├── Booking.ts
├── Wallet.ts

usecases/
├── LoginUseCase.ts
├── CreateBookingUseCase.ts
├── CreatePaymentUseCase.ts

repository/
├── AuthRepository.ts
├── BookingRepository.ts
```

Responsibilities:

* Business Rules
* Validation Rules
* Repository Contracts

---

# Data Layer

Responsible for implementation details.

```
data/
├── graphql/
├── repository/
└── mapper/

graphql/
├── queries.ts
├── mutations.ts
├── subscriptions.ts
└── fragments.ts
```

Responsibilities:

* Apollo Communication
* DTO Mapping
* Repository Implementation

---

# State Layer

Redux Toolkit state management.

```
state/
├── authSlice.ts
├── authThunk.ts
├── selectors.ts
└── types.ts
```

Responsibilities:

* Global Feature State
* Async Operations
* State Updates

---

# Redux Responsibilities

Redux should contain:

* Authentication State
* User State
* Call State
* Notification State
* Wallet Summary
* Application Settings
* Feature Flags

Do NOT store:

* Form Inputs
* Search Text
* Modal Visibility
* Bottom Sheet State
* Temporary Screen State

Use local component state for UI-only data.

---

# Apollo Client Architecture

Apollo is responsible for:

* GraphQL Queries
* Mutations
* Subscriptions
* Caching

`core/graphql/`

```
graphql/
├── ApolloClient.ts
├── cache.ts
├── authLink.ts
├── errorLink.ts
└── websocketLink.ts
```

---

# GraphQL Organization

Feature-specific GraphQL files.

Example: `features/astrologers/data/graphql/`

```
graphql/
├── queries.ts
├── mutations.ts
├── subscriptions.ts
└── fragments.ts
```

Examples:

* GetAstrologers
* GetAstrologerDetails
* GetReviews

---

# Navigation Architecture

```
navigation/
├── RootNavigator.tsx
├── AuthNavigator.tsx
├── CustomerNavigator.tsx
└── AstrologerNavigator.tsx
```

Role-based Navigation:

```
if (!user)     → AuthNavigator
if Customer    → CustomerNavigator
if Astrologer  → AstrologerNavigator
```

---

# Storage Strategy

MMKV is used for:

* Access Token
* Refresh Token
* User Preferences
* Language Selection
* Theme

Never store:

* Sensitive payment information
* Card information

---

# Feature List

### Customer Features

* Authentication
* Astrologer Listing
* Astrologer Details
* Book Consultation
* Wallet Recharge
* Chat
* Audio Call
* Video Call
* Payment History
* Notifications
* Reviews

### Astrologer Features

* Authentication
* Availability Management
* Earnings Dashboard
* Consultation Requests
* Chat
* Audio Call
* Video Call
* Wallet
* Profile Management

---

# Naming Convention

| Type         | Example                  |
| ------------ | ------------------------ |
| Components   | `LoginScreen.tsx`        |
| Components   | `WalletCard.tsx`         |
| Components   | `BookingItem.tsx`        |
| Hooks        | `useAuth.ts`             |
| Hooks        | `useBooking.ts`          |
| Use Cases    | `LoginUseCase.ts`        |
| Use Cases    | `CreateBookingUseCase.ts`|
| Repositories | `AuthRepository.ts`      |
| Repositories | `BookingRepository.ts`   |
| Redux        | `authSlice.ts`           |
| Redux        | `bookingSlice.ts`        |
| Redux        | `walletSlice.ts`         |
| GraphQL      | `queries.ts`             |
| GraphQL      | `mutations.ts`           |
| GraphQL      | `subscriptions.ts`       |

---

# Development Rules

### Rule 1 — Never call Apollo Client inside Screens

Incorrect:
```ts
apolloClient.query(...)
```

Correct:
```
Screen → Thunk → UseCase → Repository → Apollo
```

---

### Rule 2 — Never put business logic inside UI

Incorrect:
```ts
if (walletBalance < 100)
```

Correct:
```ts
WalletUseCase
```

---

### Rule 3 — Business logic belongs inside UseCases

---

### Rule 4 — Repositories must hide implementation details

UI should never know whether data comes from:

* Apollo
* REST
* MMKV
* Firebase

---

### Rule 5 — Every feature should be isolated

Features must not directly depend on each other.

Shared functionality belongs inside `shared/` or `core/`.

---

# Git Strategy

```
main
develop
feature/auth
feature/booking
feature/chat
feature/wallet
release/v1.0.0
hotfix/login-fix
```

---

# Pull Request Checklist

Before creating a PR:

- [ ] No business logic in UI
- [ ] No Apollo usage inside screens
- [ ] No `any` types
- [ ] Proper TypeScript interfaces
- [ ] Feature boundaries respected
- [ ] Redux selectors used
- [ ] Unit tests added
- [ ] GraphQL operations organized

---

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Start Metro

```sh
npm start
# OR
yarn start
```

## Run on Android

```sh
npm run android
# OR
yarn android
```

## Run on iOS

Install CocoaPods dependencies (first clone or after updating native deps):

```sh
bundle install
bundle exec pod install
```

Then run:

```sh
npm run ios
# OR
yarn ios
```

---

# Long-Term Goal

The architecture should support:

* Multiple development teams
* Feature scalability
* Easy testing
* High maintainability
* Future platform growth

without major refactoring.

This architecture is considered the baseline standard for the Astrology Platform project.

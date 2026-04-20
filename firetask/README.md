# 🔥 FireTask

A real-time Todo application built with React and Firebase.

## Features

- 🔐 Email/Password Authentication
- 🔵 Google Sign-In
- ✅ Real-time CRUD with Firestore
- ⚡ Live updates with onSnapshot
- 🔒 User-specific tasks (protected)

## Tech Stack

- React + Vite
- Firebase Authentication
- Cloud Firestore
- Firebase v9 (Modular SDK)

## Setup Guide

1. Clone the repo
```bash
   git clone https://github.com/GoluSen/firetask.git
   cd firetask
   npm install
```

2. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)

3. Enable Authentication (Email/Password + Google)

4. Create Firestore Database (Test mode)

5. Add your Firebase config in `src/firebase/config.js`

6. Run the app
```bash
   npm run dev
```

## Project Structure

```
src/
  firebase/
    config.js
  components/
    Auth.jsx
    TodoList.jsx
  App.jsx
  App.css
```
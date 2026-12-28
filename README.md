# Multi-Page Authentication App – Routing, Protected Navigation & Testing

**Author:** Divyansh Chauhan  
**GitHub Repository:** https://github.com/bobthebuilder0011/Auth_Routing_App_Divyansh-Chauhan

## Features
- **React Router v6 (`src/App.jsx`):** `Home`, `About`, `Login`, `Signup`, protected `Dashboard`, dynamic `/profile/:userId` & `/order/:orderId`, and `404` fallback.
- **AuthContext (`src/context/AuthContext.jsx`):** `login`, `signup`, `logout` with `localStorage` persistence and `ProtectedRoute`.
- **Component Testing (`src/tests/`):** Vitest + React Testing Library tests for `Counter` and `ProtectedRoute` / `404` routing.

## Run & Test
```bash
npm install
npm test
npm run dev
npm run build
```

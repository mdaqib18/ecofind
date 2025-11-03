git branch -M main# EcoFinds – Sustainable Second-Hand Marketplace (MVP)

Modern, pretty, and hackathon-ready. Built with **React + Vite + Tailwind + Firebase**.

## ✨ Features (MVP)
- Email/password auth
- Profile (username, email) – editable dashboard
- Product CRUD (title, description, category, price, image upload)
- Feed with search + category filter
- Product detail page + Add to Cart
- Cart page with total and mock checkout
- Previous Purchases placeholder

## 🧰 Tech
- React 18, Vite 5
- TailwindCSS 3
- Firebase Auth, Firestore, Storage
- React Router v6
- Framer Motion + Lucide Icons

## 🚀 Setup

```bash
# 1) Install dependencies
npm install

# 2) Copy env
cp .env.example .env
# Fill your Firebase config in .env (keep VITE_ prefixes)

# 3) Run dev
npm run dev
```

> If you hit CORS/permissions with Firebase Storage, check your Storage rules in Firebase Console for the hackathon.

## 📁 Useful Paths
- `src/services/firebaseConfig.js` – reads env from `.env`
- `src/pages/*` – screens
- `src/components/*` – UI components
- `src/context/*` – global auth + cart

Good luck and have fun! 🌿

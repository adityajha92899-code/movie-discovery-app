# 🎬 AJ CINEMA  — Movie Discovery App

A **React-based movie discovery platform** built as a Capstone Project. Explore trending movies, search, filter, save favorites, and view analytics — all powered by the TMDB API.

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/your-username/movie-discovery-app
cd movie-discovery-app
npm install
```

### 2. Add Your API Key
```bash
cp .env.example .env
# Edit .env and paste your TMDB API key
```
> Get a **free** TMDB API key at: https://www.themoviedb.org/settings/api

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## 🌐 Deployment (Vercel)
1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add `VITE_TMDB_API_KEY` in Vercel Environment Variables
4. Deploy!

---

## 🛠️ Tech Stack

| Tech | Usage |
|------|-------|
| React 18 + Vite | Frontend framework |
| Redux Toolkit | Global state (movies, favorites) |
| React Router v6 | Client-side routing |
| Axios | API calls to TMDB |
| Tailwind CSS | Styling |
| Recharts | Dashboard charts |
| Context API | Auth state |

---

## ✅ Features

- 🔍 **Real-time search** with 500ms debounce
- 🎭 **Filter** by genre, rating, sort order, and year
- 🔥 **Trending / Popular / Top Rated / Upcoming** tabs
- 🎬 **Movie detail** page with trailer, cast, and similar movies
- ❤️ **Favorites** with Redux + localStorage persistence
- 📊 **Dashboard** with Recharts visualizations (genre pie, ratings bar, year timeline)
- 🌙 **Dark mode** toggle
- 📄 **Pagination** across all movie lists
- 🔒 **Protected routes** (Favorites, Dashboard require login)
- ⚡ **Lazy loading** for all pages
- 🛡️ **Error Boundary** for crash recovery
- 📱 **Fully responsive** mobile-first design

---

## 📁 Project Structure

```
src/
├── components/     → Navbar, MovieCard, FilterBar, Skeleton, Pagination, ErrorBoundary
├── pages/          → Home, Search, MovieDetail, Favorites, Dashboard, Login
├── redux/          → store, moviesSlice, favoritesSlice, uiSlice
├── context/        → AuthContext (user session)
├── hooks/          → useFetch, useDebounce, useLocalStorage
└── utils/          → api.js, constants.js
```

---

## 📸 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero + Trending/Popular/Top Rated/Upcoming tabs |
| Search | `/search` | Search + filters + pagination |
| Movie Detail | `/movie/:id` | Full info + trailer + cast + similar |
| Favorites | `/favorites` | Protected — saved movies |
| Dashboard | `/dashboard` | Protected — analytics charts |
| Login | `/login` | Simple auth form |

---

## 👨‍💻 Author
Built as a Capstone Project — Entertainment & Media Domain
API: TMDB | Domain: Entertainment & Media

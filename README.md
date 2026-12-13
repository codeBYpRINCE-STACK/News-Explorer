# News Explorer

A responsive, editorial-style news aggregation web application built with **React 18**, **Vite**, **Bootstrap 5**, **Lucide React**, and the **GNews REST API**. Designed as a clean, frontend-only client with automatic Demo Mode fallback when no API key is configured.

## Features

- **Top Headlines & Featured Hero:** Displays top stories with an editorial lead story layout and responsive 3-column article grid.
- **Debounced Keyword Search:** Real-time article search (`400ms` debounce) with `AbortController` request cancellation, sorting (`Newest First` / `Most Relevant`), and incremental `Load More` pagination.
- **9 Category Desks:** Dedicated category routing for General, World, Nation, Business, Technology, Entertainment, Sports, Science, and Health.
- **Country & Language Filtering:** Filter headlines and search results across major countries and languages.
- **Article Preview Modal:** Inspect full headline metadata, publisher attribution, publication timestamp, and verified source URL before opening the external article.
- **Persistent Bookmarks:** Save and manage reading lists in `localStorage` with defensive schema validation.
- **Editorial Light & Dark Themes:** Accessible color contrast across light paper and dark slate themes, persisted in `localStorage`.
- **Automatic Demo Mode:** Seamlessly serves clearly labeled sample articles when `VITE_GNEWS_API_KEY` is absent.

## Technology Stack

- **Frontend Framework:** React 18 (Functional Components, `useState`, `useEffect`, `useMemo`, `useCallback`)
- **Routing:** React Router v6
- **Styling:** Bootstrap 5 + Custom CSS Variables
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Data Source:** GNews REST API v4 (`/top-headlines` and `/search`)

## Screenshots

- **Homepage (Light Editorial Theme):** `[Placeholder: ./docs/screenshots/home-light.png]`
- **Category Explorer (Dark Mode):** `[Placeholder: ./docs/screenshots/category-dark.png]`
- **Search Results & Filters:** `[Placeholder: ./docs/screenshots/search-results.png]`
- **Article Preview Modal & Bookmarks:** `[Placeholder: ./docs/screenshots/article-modal.png]`

## Project Folder Structure

```text
news-explorer/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── ArticleModal.jsx
    │   ├── CategoryTabs.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Footer.jsx
    │   ├── LoadingSkeleton.jsx
    │   ├── Navbar.jsx
    │   ├── NewsCard.jsx
    │   └── NewsGrid.jsx
    ├── data/
    │   └── demoNews.js
    ├── hooks/
    │   └── useDebounce.js
    ├── pages/
    │   ├── Bookmarks.jsx
    │   ├── CategoryPage.jsx
    │   ├── Home.jsx
    │   ├── NotFound.jsx
    │   └── SearchResults.jsx
    ├── services/
    │   └── newsApi.js
    ├── styles/
    │   ├── components.css
    │   └── global.css
    ├── utils/
    │   ├── formatDate.js
    │   ├── storage.js
    │   └── validators.js
    ├── App.jsx
    └── main.jsx
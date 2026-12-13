import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ArticleModal from "./components/ArticleModal";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Bookmarks from "./pages/Bookmarks";
import CategoryPage from "./pages/CategoryPage";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults";
import { isDemoModeActive } from "./services/newsApi";
import {
  loadBookmarks,
  loadThemePreference,
  saveBookmarks,
  saveThemePreference,
} from "./utils/storage";

export default function App() {
  const [theme, setTheme] = useState(() => loadThemePreference());
  const [bookmarks, setBookmarks] = useState(() => loadBookmarks());
  const [selectedArticle, setSelectedArticle] = useState(null);

  const demoMode = useMemo(() => isDemoModeActive(), []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveThemePreference(theme);
  }, [theme]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  const bookmarkedUrls = useMemo(
    () => new Set(bookmarks.map((item) => item.url)),
    [bookmarks]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleToggleBookmark = useCallback((article) => {
    if (!article || !article.url) return;
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.url === article.url);
      if (exists) {
        return prev.filter((item) => item.url !== article.url);
      }
      return [article, ...prev];
    });
  }, []);

  const handleClearBookmarks = useCallback(() => {
    setBookmarks([]);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          bookmarkCount={bookmarks.length}
          isDemo={demoMode}
        />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  bookmarkedUrls={bookmarkedUrls}
                  onToggleBookmark={handleToggleBookmark}
                  onSelectArticle={setSelectedArticle}
                />
              }
            />
            <Route
              path="/category/:categoryName"
              element={
                <CategoryPage
                  bookmarkedUrls={bookmarkedUrls}
                  onToggleBookmark={handleToggleBookmark}
                  onSelectArticle={setSelectedArticle}
                />
              }
            />
            <Route
              path="/search"
              element={
                <SearchResults
                  bookmarkedUrls={bookmarkedUrls}
                  onToggleBookmark={handleToggleBookmark}
                  onSelectArticle={setSelectedArticle}
                />
              }
            />
            <Route
              path="/bookmarks"
              element={
                <Bookmarks
                  bookmarks={bookmarks}
                  bookmarkedUrls={bookmarkedUrls}
                  onToggleBookmark={handleToggleBookmark}
                  onClearBookmarks={handleClearBookmarks}
                  onSelectArticle={setSelectedArticle}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <ArticleModal
          article={selectedArticle}
          isBookmarked={
            selectedArticle ? bookmarkedUrls.has(selectedArticle.url) : false
          }
          onToggleBookmark={handleToggleBookmark}
          onClose={() => setSelectedArticle(null)}
        />
      </div>
    </BrowserRouter>
  );
}
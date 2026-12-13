import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Globe, Languages } from "lucide-react";
import CategoryTabs from "../components/CategoryTabs";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSkeleton from "../components/LoadingSkeleton";
import NewsGrid from "../components/NewsGrid";
import { CATEGORIES, COUNTRIES, LANGUAGES, fetchTopHeadlines } from "../services/newsApi";

export default function CategoryPage({
  bookmarkedUrls,
  onToggleBookmark,
  onSelectArticle,
}) {
  const { categoryName } = useParams();
  const normalizedSlug = (categoryName || "").toLowerCase();

  const matchedCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === normalizedSlug),
    [normalizedSlug]
  );

  const [country, setCountry] = useState("");
  const [lang, setLang] = useState("en");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    if (!matchedCategory) return undefined;

    const controller = new AbortController();

    async function loadCategoryHeadlines() {
      setLoading(true);
      setError("");
      try {
        const result = await fetchTopHeadlines({
          category: matchedCategory.id,
          country,
          lang,
          signal: controller.signal,
        });
        setArticles(result.articles);
      } catch (err) {
        if (err && err.name === "AbortError") return;
        setError(err?.message || "Failed to load category headlines.");
        setArticles([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCategoryHeadlines();
    return () => controller.abort();
  }, [matchedCategory, country, lang, reloadToken]);

  const handleRetry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  if (!matchedCategory) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
        <div>
          <span className="text-uppercase small fw-semibold text-editorial-muted">
            Section Desk
          </span>
          <h1 className="h2 editorial-heading mb-0">{matchedCategory.label} News</h1>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <div className="d-flex align-items-center gap-1">
            <Globe size={15} className="text-editorial-muted" aria-hidden="true" />
            <select
              className="form-select form-select-sm editorial-select"
              aria-label="Filter category by country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              {COUNTRIES.map((c) => (
                <option key={c.code || "all"} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="d-flex align-items-center gap-1">
            <Languages size={15} className="text-editorial-muted" aria-hidden="true" />
            <select
              className="form-select form-select-sm editorial-select"
              aria-label="Filter category by language"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code || "all"} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <CategoryTabs activeCategory={matchedCategory.id} />

      {loading && <LoadingSkeleton count={6} />}

      {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!loading && !error && articles.length === 0 && (
        <div className="surface-card p-5 text-center my-4">
          <h2 className="h5 editorial-heading">No Articles Available</h2>
          <p className="text-editorial-secondary mb-0">
            No {matchedCategory.label.toLowerCase()} headlines found for the selected region or language.
          </p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <NewsGrid
          articles={articles}
          bookmarkedUrls={bookmarkedUrls}
          onToggleBookmark={onToggleBookmark}
          onSelectArticle={onSelectArticle}
        />
      )}
    </div>
  );
}
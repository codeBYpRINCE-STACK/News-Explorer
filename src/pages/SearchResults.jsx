import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSkeleton from "../components/LoadingSkeleton";
import NewsGrid from "../components/NewsGrid";
import { useDebounce } from "../hooks/useDebounce";
import { COUNTRIES, LANGUAGES, SORT_OPTIONS, searchArticles } from "../services/newsApi";
import { sanitizeSearchQuery } from "../utils/validators";

export default function SearchResults({
  bookmarkedUrls,
  onToggleBookmark,
  onSelectArticle,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [rawInput, setRawInput] = useState(initialQuery);
  const debouncedQuery = useDebounce(rawInput, 400);

  const [country, setCountry] = useState("");
  const [lang, setLang] = useState("en");
  const [sortBy, setSortBy] = useState("publishedAt");
  const [page, setPage] = useState(1);

  const [articles, setArticles] = useState([]);
  const [totalArticles, setTotalArticles] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  // Sync local input when URL query changes via Navbar search
  useEffect(() => {
    const urlQuery = searchParams.get("q") || "";
    setRawInput(urlQuery);
  }, [searchParams]);

  // Reset pagination when query or filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, country, lang, sortBy]);

  useEffect(() => {
    const cleaned = sanitizeSearchQuery(debouncedQuery);

    if (cleaned !== (searchParams.get("q") || "")) {
      setSearchParams(cleaned ? { q: cleaned } : {}, { replace: true });
    }

    if (!cleaned) {
      setArticles([]);
      setTotalArticles(0);
      setHasMore(false);
      setError("");
      return undefined;
    }

    const controller = new AbortController();

    async function executeSearch() {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError("");

      try {
        const result = await searchArticles({
          query: cleaned,
          country,
          lang,
          sortBy,
          page,
          signal: controller.signal,
        });

        setArticles((prev) =>
          page === 1 ? result.articles : [...prev, ...result.articles]
        );
        setTotalArticles(result.totalArticles);
        setHasMore(Boolean(result.hasMore));
      } catch (err) {
        if (err && err.name === "AbortError") return;
        setError(err?.message || "Search request failed.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    }

    executeSearch();
    return () => controller.abort();
  }, [debouncedQuery, country, lang, sortBy, page]);

  const activeKeyword = sanitizeSearchQuery(debouncedQuery);

  return (
    <div className="container py-4">
      <div className="surface-card p-4 mb-4">
        <h1 className="h3 editorial-heading mb-3">Search Articles</h1>

        <div className="row g-2">
          <div className="col-12 col-lg-6">
            <div className="input-group">
              <span className="input-group-text editorial-input">
                <Search size={16} />
              </span>
              <input
                type="search"
                className="form-control editorial-input"
                placeholder="Type keywords (e.g., climate, artificial intelligence, markets)..."
                aria-label="Search news keywords"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                maxLength={150}
              />
            </div>
          </div>

          <div className="col-4 col-lg-2">
            <select
              className="form-select editorial-select"
              aria-label="Sort results"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="col-4 col-lg-2">
            <select
              className="form-select editorial-select"
              aria-label="Filter by country"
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

          <div className="col-4 col-lg-2">
            <select
              className="form-select editorial-select"
              aria-label="Filter by language"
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

      {activeKeyword && !loading && !error && (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <p className="mb-0 text-editorial-secondary">
            Results for <strong>&ldquo;{activeKeyword}&rdquo;</strong>
          </p>
          {totalArticles > 0 && (
            <span className="small text-editorial-muted">
              Showing {articles.length} of {totalArticles.toLocaleString()} matching articles
            </span>
          )}
        </div>
      )}

      {loading && <LoadingSkeleton count={6} />}

      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && !activeKeyword && (
        <div className="surface-card p-5 text-center">
          <h2 className="h5 editorial-heading">Enter a Search Topic</h2>
          <p className="text-editorial-secondary mb-0">
            Search across global publications by keyword, phrase, country, or language.
          </p>
        </div>
      )}

      {!loading && !error && activeKeyword && articles.length === 0 && (
        <div className="surface-card p-5 text-center">
          <h2 className="h5 editorial-heading">No Matching Articles</h2>
          <p className="text-editorial-secondary mb-0">
            No articles matched &ldquo;{activeKeyword}&rdquo;. Try broader keywords or reset filters.
          </p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          <NewsGrid
            articles={articles}
            bookmarkedUrls={bookmarkedUrls}
            onToggleBookmark={onToggleBookmark}
            onSelectArticle={onSelectArticle}
          />

          {hasMore && (
            <div className="text-center mt-4">
              <button
                type="button"
                className="btn btn-outline-primary"
                disabled={loadingMore}
                onClick={() => setPage((prev) => prev + 1)}
              >
                {loadingMore ? "Loading more..." : "Load More Articles"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
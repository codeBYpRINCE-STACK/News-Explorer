import React, { useCallback, useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Calendar, ExternalLink, Globe, Languages } from "lucide-react";
import CategoryTabs from "../components/CategoryTabs";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSkeleton from "../components/LoadingSkeleton";
import NewsGrid from "../components/NewsGrid";
import { COUNTRIES, LANGUAGES, fetchTopHeadlines } from "../services/newsApi";
import { formatPublishedDate } from "../utils/formatDate";

export default function Home({
  bookmarkedUrls,
  onToggleBookmark,
  onSelectArticle,
}) {
  const [articles, setArticles] = useState([]);
  const [country, setCountry] = useState("");
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHeadlines() {
      setLoading(true);
      setError("");
      try {
        const result = await fetchTopHeadlines({
          category: "general",
          country,
          lang,
          signal: controller.signal,
        });
        setArticles(result.articles);
      } catch (err) {
        if (err && err.name === "AbortError") return;
        setError(err?.message || "Failed to load top headlines.");
        setArticles([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadHeadlines();
    return () => controller.abort();
  }, [country, lang, reloadToken]);

  const handleRetry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  const featuredArticle = articles[0] || null;
  const remainingArticles = articles.slice(1);

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
        <div>
          <span className="text-uppercase small fw-semibold text-editorial-muted">
            Today&apos;s Briefing
          </span>
          <h1 className="h2 editorial-heading mb-0">Top Headlines</h1>
        </div>

        {/* Country & Language Filters */}
        <div className="d-flex flex-wrap gap-2">
          <div className="d-flex align-items-center gap-1">
            <Globe size={15} className="text-editorial-muted" aria-hidden="true" />
            <select
              className="form-select form-select-sm editorial-select"
              aria-label="Filter headlines by country"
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
              aria-label="Filter headlines by language"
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

      <CategoryTabs activeCategory="general" />

      {loading && <LoadingSkeleton count={6} />}

      {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!loading && !error && articles.length === 0 && (
        <div className="surface-card p-5 text-center my-4">
          <h2 className="h5 editorial-heading">No Headlines Found</h2>
          <p className="text-editorial-secondary mb-0">
            No articles matched the selected country and language combination. Try broadening your filters.
          </p>
        </div>
      )}

      {!loading && !error && featuredArticle && (
        <>
          {/* Featured Headline Hero */}
          <section aria-label="Featured Headline" className="featured-hero mb-4">
            <div className="row g-0">
              <div className="col-12 col-lg-7">
                <div className="featured-hero-media">
                  {featuredArticle.image ? (
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                    />
                  ) : (
                    <div className="w-100 h-100 d-flex align-items-center justify-content-center text-editorial-muted">
                      Featured Story
                    </div>
                  )}
                </div>
              </div>
              <div className="col-12 col-lg-5 p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="source-badge">{featuredArticle.source.name}</span>
                    <span className="small text-editorial-muted">Featured</span>
                  </div>
                  <h2 className="h3 editorial-heading mb-3">
                    <button
                      type="button"
                      className="btn btn-link p-0 text-start text-decoration-none editorial-heading"
                      onClick={() => onSelectArticle(featuredArticle)}
                    >
                      {featuredArticle.title}
                    </button>
                  </h2>
                  <p className="text-editorial-secondary mb-3">
                    {featuredArticle.description}
                  </p>
                </div>

                <div className="pt-3 border-top editorial-divider d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <span className="small text-editorial-muted d-inline-flex align-items-center gap-1">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{formatPublishedDate(featuredArticle.publishedAt)}</span>
                  </span>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        bookmarkedUrls.has(featuredArticle.url)
                          ? "btn-primary"
                          : "btn-outline-secondary"
                      }`}
                      onClick={() => onToggleBookmark(featuredArticle)}
                      aria-label="Toggle featured article bookmark"
                    >
                      {bookmarkedUrls.has(featuredArticle.url) ? (
                        <BookmarkCheck size={15} />
                      ) : (
                        <Bookmark size={15} />
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => onSelectArticle(featuredArticle)}
                    >
                      Preview
                    </button>

                    <a
                      href={featuredArticle.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary d-inline-flex align-items-center gap-1"
                    >
                      <span>Read</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Latest News Grid */}
          {remainingArticles.length > 0 && (
            <section aria-label="Latest News">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h2 className="h4 editorial-heading mb-0">Latest Coverage</h2>
                <span className="small text-editorial-muted">
                  Showing {articles.length} stories
                </span>
              </div>
              <NewsGrid
                articles={remainingArticles}
                bookmarkedUrls={bookmarkedUrls}
                onToggleBookmark={onToggleBookmark}
                onSelectArticle={onSelectArticle}
              />
            </section>
          )}
        </>
      )}
    </div>
  );
}
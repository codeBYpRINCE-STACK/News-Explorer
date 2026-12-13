import React, { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Calendar, ExternalLink, ImageOff, X } from "lucide-react";
import { formatPublishedDate } from "../utils/formatDate";

export default function ArticleModal({
  article,
  isBookmarked,
  onToggleBookmark,
  onClose,
}) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [article]);

  useEffect(() => {
    if (!article) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="article-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="article-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom editorial-divider">
          <div className="d-flex align-items-center gap-2">
            <span className="source-badge">{article.source.name}</span>
            {article.isDemo && (
              <span className="badge text-bg-warning text-dark">Sample Data</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={onClose}
            aria-label="Close article preview"
          >
            <X size={18} />
          </button>
        </div>

        {article.image && !imageError ? (
          <img
            src={article.image}
            alt={article.title}
            className="article-modal-hero"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="d-flex flex-column align-items-center justify-content-center text-editorial-muted"
            style={{ height: "200px", backgroundColor: "var(--bg-subtle)" }}
          >
            <ImageOff size={32} />
            <span className="small mt-1">Publisher image unavailable</span>
          </div>
        )}

        <div className="p-4">
          <div className="small text-editorial-muted d-flex align-items-center gap-1 mb-2">
            <Calendar size={14} aria-hidden="true" />
            <span>Published {formatPublishedDate(article.publishedAt)}</span>
          </div>

          <h2 id="article-modal-title" className="h4 editorial-heading mb-3">
            {article.title}
          </h2>

          <p className="text-editorial-secondary mb-3">{article.description}</p>

          <div className="p-3 rounded mb-4" style={{ backgroundColor: "var(--bg-subtle)" }}>
            <div className="small text-editorial-muted mb-1">Original Source URL</div>
            <div className="small text-break">{article.url}</div>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <button
              type="button"
              className={`btn ${
                isBookmarked ? "btn-primary" : "btn-outline-secondary"
              } d-inline-flex align-items-center gap-2`}
              onClick={() => onToggleBookmark(article)}
            >
              {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              <span>{isBookmarked ? "Bookmarked" : "Save Bookmark"}</span>
            </button>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary d-inline-flex align-items-center gap-2"
            >
              <span>Read Full Article</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
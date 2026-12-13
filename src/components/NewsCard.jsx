import React, { useState } from "react";
import { Bookmark, BookmarkCheck, Calendar, ExternalLink, ImageOff } from "lucide-react";
import { formatPublishedDate } from "../utils/formatDate";

export default function NewsCard({
  article,
  isBookmarked,
  onToggleBookmark,
  onSelectArticle,
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="news-card">
      <div
        className="news-card-media"
        role="button"
        tabIndex={0}
        onClick={() => onSelectArticle(article)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectArticle(article);
          }
        }}
        aria-label={`Read details for ${article.title}`}
      >
        {article.image && !imageError ? (
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-editorial-muted">
            <ImageOff size={28} aria-hidden="true" />
            <span className="small mt-1">Image unavailable</span>
          </div>
        )}
      </div>

      <div className="p-3 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
          <span className="source-badge text-truncate">{article.source.name}</span>
          {article.isDemo && (
            <span className="badge text-bg-warning text-dark">Sample</span>
          )}
        </div>

        <h3 className="h6 editorial-heading card-title-clamp mb-2">
          <button
            type="button"
            className="btn btn-link p-0 text-start text-decoration-none editorial-heading"
            onClick={() => onSelectArticle(article)}
          >
            {article.title}
          </button>
        </h3>

        <p className="small text-editorial-secondary card-desc-clamp mb-3 flex-grow-1">
          {article.description}
        </p>

        <div className="pt-2 border-top editorial-divider d-flex align-items-center justify-content-between gap-2">
          <span className="small text-editorial-muted d-inline-flex align-items-center gap-1">
            <Calendar size={13} aria-hidden="true" />
            <span>{formatPublishedDate(article.publishedAt)}</span>
          </span>

          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className={`btn btn-sm ${
                isBookmarked ? "btn-primary" : "btn-outline-secondary"
              }`}
              onClick={() => onToggleBookmark(article)}
              aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
              title={isBookmarked ? "Remove bookmark" : "Save bookmark"}
            >
              {isBookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            </button>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-secondary"
              aria-label={`Open ${article.title} in new tab`}
              title="Open original publisher"
            >
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
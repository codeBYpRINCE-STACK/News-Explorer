import React from "react";
import { Link } from "react-router-dom";
import { Bookmark, Trash2 } from "lucide-react";
import NewsGrid from "../components/NewsGrid";

export default function Bookmarks({
  bookmarks,
  bookmarkedUrls,
  onToggleBookmark,
  onClearBookmarks,
  onSelectArticle,
}) {
  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <span className="text-uppercase small fw-semibold text-editorial-muted">
            Reading List
          </span>
          <h1 className="h2 editorial-heading mb-0">
            Saved Bookmarks ({bookmarks.length})
          </h1>
        </div>

        {bookmarks.length > 0 && (
          <button
            type="button"
            className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
            onClick={onClearBookmarks}
          >
            <Trash2 size={15} />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <div className="surface-card p-5 text-center">
          <Bookmark size={36} className="text-editorial-muted mb-2" aria-hidden="true" />
          <h2 className="h5 editorial-heading">No Saved Articles Yet</h2>
          <p className="text-editorial-secondary mb-3">
            Bookmark stories from any headline feed to save them locally in your browser for later reading.
          </p>
          <Link to="/" className="btn btn-primary btn-sm">
            Browse Top Headlines
          </Link>
        </div>
      ) : (
        <NewsGrid
          articles={bookmarks}
          bookmarkedUrls={bookmarkedUrls}
          onToggleBookmark={onToggleBookmark}
          onSelectArticle={onSelectArticle}
        />
      )}
    </div>
  );
}
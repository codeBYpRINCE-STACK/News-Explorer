import React from "react";
import NewsCard from "./NewsCard";

export default function NewsGrid({
  articles,
  bookmarkedUrls,
  onToggleBookmark,
  onSelectArticle,
}) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <div className="row g-4">
      {articles.map((article) => (
        <div key={article.url} className="col-12 col-md-6 col-lg-4">
          <NewsCard
            article={article}
            isBookmarked={bookmarkedUrls.has(article.url)}
            onToggleBookmark={onToggleBookmark}
            onSelectArticle={onSelectArticle}
          />
        </div>
      ))}
    </div>
  );
}
import React from "react";

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="row g-4" aria-busy="true" aria-label="Loading articles">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="col-12 col-md-6 col-lg-4">
          <div className="news-card p-3">
            <div className="skeleton-box mb-3" style={{ height: "180px" }} />
            <div className="skeleton-box mb-2" style={{ height: "16px", width: "35%" }} />
            <div className="skeleton-box mb-2" style={{ height: "22px", width: "90%" }} />
            <div className="skeleton-box mb-3" style={{ height: "22px", width: "70%" }} />
            <div className="skeleton-box mt-auto" style={{ height: "14px", width: "50%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container py-5">
      <div className="surface-card p-5 text-center mx-auto" style={{ maxWidth: "540px" }}>
        <span className="text-uppercase small fw-semibold text-editorial-muted">
          Error 404
        </span>
        <h1 className="h2 editorial-heading mt-1 mb-3">Page Not Found</h1>
        <p className="text-editorial-secondary mb-4">
          The requested news section or page does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Front Page
        </Link>
      </div>
    </div>
  );
}
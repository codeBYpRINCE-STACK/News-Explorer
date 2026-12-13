import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="editorial-footer mt-5 py-4">
      <div className="container">
        <div className="row gy-3 align-items-center">
          <div className="col-12 col-md-6">
            <div className="editorial-heading h6 mb-1">News Explorer</div>
            <p className="mb-0 text-editorial-muted small">
              A lightweight, privacy-conscious editorial news reader built with React and Bootstrap 5.
            </p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <div className="d-flex flex-wrap gap-3 justify-content-md-end mb-1 small">
              <Link to="/" className="text-decoration-none text-editorial-secondary">
                Top Headlines
              </Link>
              <Link to="/category/world" className="text-decoration-none text-editorial-secondary">
                World
              </Link>
              <Link to="/category/technology" className="text-decoration-none text-editorial-secondary">
                Technology
              </Link>
              <Link to="/bookmarks" className="text-decoration-none text-editorial-secondary">
                Bookmarks
              </Link>
            </div>
            <div className="small text-editorial-muted">
              Headlines data provided by{" "}
              <a
                href="https://gnews.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-underline text-editorial-secondary"
              >
                GNews API
              </a>
              . &copy; {new Date().getFullYear()} News Explorer.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
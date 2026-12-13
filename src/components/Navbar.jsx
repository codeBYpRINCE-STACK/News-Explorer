import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bookmark, Menu, Moon, Newspaper, Search, Sun, X } from "lucide-react";
import { sanitizeSearchQuery } from "../utils/validators";

export default function Navbar({ theme, onToggleTheme, bookmarkCount, isDemo }) {
  const [searchInput, setSearchInput] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearchSubmit(event) {
    event.preventDefault();
    const cleaned = sanitizeSearchQuery(searchInput);
    if (!cleaned) return;
    setMobileOpen(false);
    navigate(`/search?q=${encodeURIComponent(cleaned)}`);
  }

  return (
    <header className="editorial-navbar">
      {isDemo && (
        <div className="demo-banner py-1 px-3 text-center">
          <strong>Demo Mode Active:</strong> Displaying curated sample articles because{" "}
          <code>VITE_GNEWS_API_KEY</code> is not configured.
        </div>
      )}

      <nav className="container py-2" aria-label="Primary Navigation">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <Link
            to="/"
            className="brand-wordmark"
            onClick={() => setMobileOpen(false)}
          >
            <Newspaper size={22} aria-hidden="true" />
            <span>News Explorer</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="d-none d-lg-flex align-items-center gap-1">
            <NavLink to="/" end className="nav-editorial-link">
              Home
            </NavLink>
            <NavLink to="/category/technology" className="nav-editorial-link">
              Categories
            </NavLink>
            <NavLink to="/bookmarks" className="nav-editorial-link d-inline-flex align-items-center gap-1">
              <Bookmark size={15} aria-hidden="true" />
              <span>Bookmarks</span>
              {bookmarkCount > 0 && (
                <span className="badge rounded-pill text-bg-secondary ms-1">
                  {bookmarkCount}
                </span>
              )}
            </NavLink>
          </div>

          {/* Desktop Search + Theme Toggle */}
          <div className="d-none d-lg-flex align-items-center gap-2">
            <form onSubmit={handleSearchSubmit} className="d-flex" role="search">
              <div className="input-group input-group-sm">
                <input
                  type="search"
                  className="form-control editorial-input"
                  placeholder="Search headlines..."
                  aria-label="Search news articles"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  maxLength={150}
                />
                <button
                  type="submit"
                  className="btn btn-outline-secondary"
                  aria-label="Submit search"
                >
                  <Search size={15} />
                </button>
              </div>
            </form>

            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="d-flex d-lg-none align-items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-sm btn-outline-secondary"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Responsive Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="d-lg-none pt-3 pb-2 border-top mt-2 editorial-divider">
            <form onSubmit={handleSearchSubmit} className="mb-3" role="search">
              <div className="input-group">
                <input
                  type="search"
                  className="form-control editorial-input"
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  maxLength={150}
                />
                <button type="submit" className="btn btn-primary">
                  <Search size={16} />
                </button>
              </div>
            </form>

            <div className="d-flex flex-column gap-1">
              <NavLink
                to="/"
                end
                className="nav-editorial-link"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/category/technology"
                className="nav-editorial-link"
                onClick={() => setMobileOpen(false)}
              >
                Categories
              </NavLink>
              <NavLink
                to="/bookmarks"
                className="nav-editorial-link d-flex align-items-center justify-content-between"
                onClick={() => setMobileOpen(false)}
              >
                <span>Bookmarks</span>
                <span className="badge rounded-pill text-bg-secondary">{bookmarkCount}</span>
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
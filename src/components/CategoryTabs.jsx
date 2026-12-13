import React from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../services/newsApi";

export default function CategoryTabs({ activeCategory = "general" }) {
  return (
    <nav aria-label="News Categories" className="category-strip my-3">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;
        const targetPath = category.id === "general" ? "/" : `/category/${category.id}`;
        return (
          <Link
            key={category.id}
            to={targetPath}
            className={`category-pill ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            {category.label}
          </Link>
        );
      })}
    </nav>
  );
}
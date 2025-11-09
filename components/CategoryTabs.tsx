"use client";

import clsx from "clsx";
import { categories } from "@/lib/games";

type CategoryTabsProps = {
  activeCategory: string;
  onSelect: (categoryId: string) => void;
};

export function CategoryTabs({ activeCategory, onSelect }: CategoryTabsProps) {
  return (
    <nav className="categoryTabs" aria-label="Game categories">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={clsx("tabButton", category.id === activeCategory && "active")}
          onClick={() => onSelect(category.id)}
        >
          {category.label}
        </button>
      ))}
    </nav>
  );
}

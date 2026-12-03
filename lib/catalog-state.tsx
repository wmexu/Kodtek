"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CategoryFilter } from "@/data/services";

interface CatalogState {
  query: string;
  setQuery: (q: string) => void;
  category: CategoryFilter;
  setCategory: (c: CategoryFilter) => void;
  reset: () => void;
}

const CatalogContext = createContext<CatalogState | null>(null);

/** Shared catalog filters so the header search and breadcrumbs can drive the grid from any page. */
export function CatalogProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const value = useMemo<CatalogState>(
    () => ({
      query,
      setQuery,
      category,
      setCategory,
      reset: () => {
        setQuery("");
        setCategory("all");
      },
    }),
    [query, category],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogState {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used inside <CatalogProvider>");
  return ctx;
}

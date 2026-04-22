import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { mockProducts } from "../data/mockProducts";
import type { SearchSuggestion } from "../types";

interface SearchContextValue {
  query: string;
  setQuery: (q: string) => void;
  suggestions: SearchSuggestion[];
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  clearSearch: () => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQueryRaw] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const setQuery = useCallback((q: string) => {
    setQueryRaw(q);
  }, []);

  const openSearch = useCallback(() => setIsOpen(true), []);
  const closeSearch = useCallback(() => setIsOpen(false), []);
  const clearSearch = useCallback(() => {
    setQueryRaw("");
    setIsOpen(false);
  }, []);

  const suggestions = useMemo<SearchSuggestion[]>(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    const productSuggestions: SearchSuggestion[] = mockProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q),
      )
      .slice(0, 5)
      .map((p) => ({
        id: p.id,
        label: p.name,
        type: "product" as const,
        href: `/products/${p.id}`,
      }));

    const brandSet = new Set<string>();
    const brandSuggestions: SearchSuggestion[] = mockProducts
      .filter((p) => p.brand.toLowerCase().includes(q))
      .filter((p) => {
        if (brandSet.has(p.brand)) return false;
        brandSet.add(p.brand);
        return true;
      })
      .slice(0, 2)
      .map((p) => ({
        id: `brand-${p.brand}`,
        label: p.brand,
        type: "brand" as const,
        href: `/products?brand=${encodeURIComponent(p.brand)}`,
      }));

    return [...productSuggestions, ...brandSuggestions].slice(0, 7);
  }, [query]);

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        suggestions,
        isOpen,
        openSearch,
        closeSearch,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used inside SearchProvider");
  return ctx;
}

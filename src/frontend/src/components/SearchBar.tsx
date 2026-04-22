import { Link, useNavigate } from "@tanstack/react-router";
import { BarChart2, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearch } from "../contexts/SearchContext";

interface SearchBarProps {
  placeholder?: string;
  size?: "default" | "hero";
  className?: string;
}

export default function SearchBar({
  placeholder = "Cerca prodotti, brand, categorie…",
  size = "default",
  className = "",
}: SearchBarProps) {
  const navigate = useNavigate();
  const { query, setQuery, suggestions, clearSearch } = useSearch();
  const [localQuery, setLocalQuery] = useState(query);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync suggestions open state with query
  useEffect(() => {
    setQuery(localQuery);
    setOpen(localQuery.trim().length >= 2);
  }, [localQuery, setQuery]);

  // Close on outside click
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      navigate({
        to: "/search",
        search: { q: localQuery, category: undefined },
      });
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setLocalQuery("");
    clearSearch();
    setOpen(false);
    inputRef.current?.focus();
  };

  const handleSuggestionClick = () => {
    setOpen(false);
    clearSearch();
    setLocalQuery("");
  };

  const isHero = size === "hero";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search
            size={isHero ? 20 : 16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            ref={inputRef}
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder={placeholder}
            className={`w-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 shadow-subtle ${
              isHero
                ? "pl-12 pr-28 py-4 rounded-xl text-base"
                : "pl-10 pr-20 py-2.5 rounded-lg text-sm"
            }`}
            onFocus={() => localQuery.trim().length >= 2 && setOpen(true)}
            autoComplete="off"
            data-ocid="searchbar-input"
          />
          {localQuery && (
            <button
              type="button"
              onClick={handleClear}
              className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200 ${
                isHero ? "right-24" : "right-20"
              }`}
              aria-label="Cancella ricerca"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="submit"
            className={`absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors duration-200 rounded-lg ${
              isHero ? "px-5 py-2 text-sm" : "px-3 py-1.5 text-xs"
            }`}
            data-ocid="searchbar-submit"
          >
            Cerca
          </button>
        </div>
      </form>

      {/* Autocomplete dropdown */}
      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-elevated z-50 overflow-hidden animate-fade-in">
          {suggestions.map((s) => (
            <li key={s.id}>
              <Link
                to={s.href as "/"}
                onClick={handleSuggestionClick}
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-secondary transition-colors duration-150"
                data-ocid={`suggestion-${s.id}`}
              >
                {s.type === "product" ? (
                  <BarChart2
                    size={14}
                    className="text-muted-foreground shrink-0"
                  />
                ) : (
                  <Search
                    size={14}
                    className="text-muted-foreground shrink-0"
                  />
                )}
                <span className="text-foreground truncate">{s.label}</span>
                <span className="ml-auto text-xs text-muted-foreground capitalize shrink-0">
                  {s.type === "product" ? "Prodotto" : "Brand"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

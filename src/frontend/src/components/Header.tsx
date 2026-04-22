import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import { BarChart2, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCompare } from "../contexts/CompareContext";
import { useSearch } from "../contexts/SearchContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Prodotti" },
  { href: "/compare", label: "Confronta" },
  { href: "/admin", label: "Admin" },
];

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { query, setQuery, suggestions, clearSearch } = useSearch();
  const { compareIds } = useCompare();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: "/search", search: { q: query, category: undefined } });
      setSearchOpen(false);
    }
  };

  const handleSuggestionClick = (href: string) => {
    clearSearch();
    setSearchOpen(false);
    navigate({ to: href as "/" });
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="container mx-auto px-6 h-16 flex items-center gap-6">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 hover:opacity-80 transition-opacity duration-200"
          data-ocid="header-logo"
        >
          <img
            src="https://dirty-copper-vevw7czdcb.edgeone.app/WhatsApp%20Image%202026-04-10%20at%206.27.39%20PM.jpeg"
            alt="ConfrontaPrezzi"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1 ml-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href as "/"}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors duration-200 [&.active]:text-foreground [&.active]:font-medium"
              data-ocid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Compare badge */}
        {compareIds.length > 0 && (
          <Link
            to="/compare"
            className="relative flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            data-ocid="header-compare-badge"
          >
            <SlidersHorizontal size={18} />
            <Badge variant="secondary" className="text-xs">
              {compareIds.length}
            </Badge>
          </Link>
        )}

        {/* Search toggle */}
        <button
          type="button"
          onClick={() => setSearchOpen((v) => !v)}
          className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-200"
          aria-label="Apri ricerca"
          data-ocid="header-search-toggle"
        >
          {searchOpen ? <X size={18} /> : <Search size={18} />}
        </button>
      </div>

      {/* Expanded search */}
      {searchOpen && (
        <div className="border-t border-border bg-card px-6 py-3 relative animate-slide-up">
          <form onSubmit={handleSearchSubmit} className="container mx-auto">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cerca prodotti, brand, categorie…"
                className="pl-9 bg-background border-border focus:border-primary"
                data-ocid="header-search-input"
              />
            </div>

            {suggestions.length > 0 && (
              <ul className="absolute left-6 right-6 top-full bg-card border border-border rounded-lg shadow-elevated mt-1 z-50 overflow-hidden animate-fade-in">
                {suggestions.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-secondary transition-colors duration-150 flex items-center gap-3"
                      onClick={() => handleSuggestionClick(s.href)}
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
                      <span className="text-foreground">{s.label}</span>
                      <span className="ml-auto text-xs text-muted-foreground capitalize">
                        {s.type === "product" ? "Prodotto" : "Brand"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      )}
    </header>
  );
}

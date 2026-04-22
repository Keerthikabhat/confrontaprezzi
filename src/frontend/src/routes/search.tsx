import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search, Star, TrendingUp, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCompare } from "../contexts/CompareContext";
import { categories, mockProducts, searchProducts } from "../data/mockProducts";
import { CATEGORY_LABELS, type CategorySlug, type Product } from "../types";

// ── Types ──────────────────────────────────────────────────────────────────

interface SearchPageProps {
  q: string;
  category?: CategorySlug;
}

interface Suggestion {
  id: string;
  label: string;
  type: "product" | "brand" | "category";
}

// ── Helpers ────────────────────────────────────────────────────────────────

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-transparent text-primary font-semibold">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function buildSuggestions(q: string): Suggestion[] {
  if (q.trim().length < 2) return [];
  const lower = q.toLowerCase();
  const productSugg: Suggestion[] = mockProducts
    .filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.brand.toLowerCase().includes(lower),
    )
    .slice(0, 5)
    .map((p) => ({ id: p.id, label: p.name, type: "product" as const }));

  const seen = new Set<string>();
  const brandSugg: Suggestion[] = mockProducts
    .filter((p) => p.brand.toLowerCase().includes(lower))
    .filter((p) => {
      if (seen.has(p.brand)) return false;
      seen.add(p.brand);
      return true;
    })
    .slice(0, 2)
    .map((p) => ({
      id: `brand-${p.brand}`,
      label: p.brand,
      type: "brand" as const,
    }));

  return [...productSugg, ...brandSugg].slice(0, 7);
}

const POPULAR_SEARCHES = [
  "Nike Vaporfly",
  "Garmin GPS",
  "Giacca impermeabile",
  "Scarpe da trail",
  "Apple Watch",
  "Base layer merino",
];

// ── Product Card ───────────────────────────────────────────────────────────

function SearchProductCard({
  product,
  query,
  index,
}: {
  product: Product;
  query: string;
  index: number;
}) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group bg-card border border-border rounded-xl overflow-hidden hover-lift cursor-pointer"
      onClick={() =>
        navigate({ to: "/products/$id", params: { id: product.id } })
      }
      data-ocid={`search-result-${product.id}`}
    >
      <div className="aspect-square overflow-hidden bg-secondary relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <Badge variant="outline" className="text-xs mb-2 capitalize">
          {CATEGORY_LABELS[product.category]}
        </Badge>
        <h3 className="font-medium text-foreground text-sm leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {highlightMatch(product.name, query)}
        </h3>
        <p className="text-muted-foreground text-xs mb-2">
          {highlightMatch(product.brand, query)}
        </p>
        <div className="flex items-center gap-1 mb-3">
          <Star size={11} className="text-primary fill-primary" />
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviewCount})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold text-foreground text-sm">
            da €{product.price}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              isInCompare(product.id)
                ? removeFromCompare(product.id)
                : addToCompare(product.id);
            }}
            className={`text-xs px-2.5 py-1 rounded-md border transition-colors duration-200 ${
              isInCompare(product.id)
                ? "border-primary text-primary bg-primary/5"
                : "border-border text-muted-foreground hover:border-primary hover:text-primary"
            }`}
            aria-label={
              isInCompare(product.id)
                ? "Rimuovi dal confronto"
                : "Aggiungi al confronto"
            }
            data-ocid={`search-compare-${product.id}`}
          >
            {isInCompare(product.id) ? "✓ Confronta" : "+ Confronta"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Skeleton Grid ──────────────────────────────────────────────────────────

function SearchSkeletonGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => (
        <div
          key={key}
          className="bg-card border border-border rounded-xl overflow-hidden"
        >
          <Skeleton className="aspect-square w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-24" />
            <div className="flex justify-between items-center pt-1">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-7 w-20 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────

export default function SearchPage({ q, category }: SearchPageProps) {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState(q);
  const [debouncedInput, setDebouncedInput] = useState(q);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">(
    category ?? "all",
  );
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Product[]>([]);
  const [highlightIdx, setHighlightIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync input when URL q changes
  useEffect(() => {
    setInputValue(q);
    setDebouncedInput(q);
  }, [q]);

  // Sync category from URL
  useEffect(() => {
    setActiveCategory(category ?? "all");
  }, [category]);

  // Debounce input → suggestions
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedInput(inputValue);
      setSuggestions(buildSuggestions(inputValue));
    }, 250);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [inputValue]);

  // Run search with loading simulation for smooth UX
  useEffect(() => {
    const effectiveQ = debouncedInput.trim();
    if (!effectiveQ) {
      setResults([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const t = setTimeout(() => {
      let found = searchProducts(effectiveQ);
      if (activeCategory !== "all") {
        found = found.filter((p) => p.category === activeCategory);
      }
      setResults(found);
      setIsLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, [debouncedInput, activeCategory]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const commitSearch = useCallback(
    (value: string, cat?: CategorySlug | "all") => {
      const trimmed = value.trim();
      if (!trimmed) return;
      setShowDropdown(false);
      navigate({
        to: "/search",
        search: {
          q: trimmed,
          category: cat && cat !== "all" ? cat : undefined,
        },
      });
    },
    [navigate],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (highlightIdx >= 0 && suggestions[highlightIdx]) {
        const s = suggestions[highlightIdx];
        setInputValue(s.label);
        commitSearch(s.label, activeCategory);
      } else {
        commitSearch(inputValue, activeCategory);
      }
      setHighlightIdx(-1);
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  const handleSuggestionClick = (s: Suggestion) => {
    setInputValue(s.label);
    commitSearch(s.label, activeCategory);
    setHighlightIdx(-1);
  };

  const handleCategoryChange = (cat: CategorySlug | "all") => {
    setActiveCategory(cat);
    if (debouncedInput.trim()) {
      navigate({
        to: "/search",
        search: {
          q: debouncedInput.trim(),
          category: cat !== "all" ? cat : undefined,
        },
      });
    }
  };

  const hasQuery = debouncedInput.trim().length >= 2;
  const relatedCategories =
    hasQuery && results.length < 3
      ? categories.filter((c) => {
          const found = searchProducts(debouncedInput.trim());
          return found.some((p) => p.category === c.slug);
        })
      : [];

  // ── Render ────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background" data-testid="search-page">
      {/* Hero Search Area */}
      <div className="bg-card border-b border-border py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-3"
          >
            Cosa stai cercando?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted-foreground mb-8 text-base"
          >
            Scopri, confronta e scegli il meglio — curato per te.
          </motion.p>

          {/* Search Input + Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setShowDropdown(true);
                  setHighlightIdx(-1);
                }}
                onFocus={() => {
                  if (inputValue.trim().length >= 2) setShowDropdown(true);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Cerca prodotti, brand, categorie…"
                className="w-full pl-14 pr-32 py-4 bg-background border-2 border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200 shadow-elevated text-base"
                aria-label="Ricerca prodotti"
                aria-autocomplete="list"
                aria-expanded={showDropdown && suggestions.length > 0}
                data-ocid="search-input-hero"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("");
                    setShowDropdown(false);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-28 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Cancella ricerca"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="button"
                onClick={() => commitSearch(inputValue, activeCategory)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity duration-200 flex items-center gap-1.5"
                data-ocid="search-submit-btn"
              >
                Cerca
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {showDropdown && suggestions.length > 0 && (
                <motion.div
                  ref={dropdownRef}
                  initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-2xl shadow-elevated z-50 overflow-hidden origin-top"
                  data-ocid="search-autocomplete"
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-selected={i === highlightIdx}
                      onMouseEnter={() => setHighlightIdx(i)}
                      onClick={() => handleSuggestionClick(s)}
                      className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-colors duration-150 ${
                        i === highlightIdx
                          ? "bg-secondary"
                          : "hover:bg-secondary/60"
                      }`}
                      data-ocid={`suggestion-${s.id}`}
                    >
                      <Search
                        size={14}
                        className="text-muted-foreground shrink-0"
                      />
                      <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                        {highlightMatch(s.label, inputValue)}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize shrink-0">
                        {s.type === "product"
                          ? "Prodotto"
                          : s.type === "brand"
                            ? "Brand"
                            : "Categoria"}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Category Filter Chips */}
        {hasQuery && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 flex-wrap mb-8"
            data-ocid="search-category-filters"
          >
            <span className="text-xs text-muted-foreground mr-1 font-medium uppercase tracking-wide">
              Filtra:
            </span>
            {(["all", "running-shoes", "clothing", "tech"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary shadow-subtle"
                      : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"
                  }`}
                  data-ocid={`filter-chip-${cat}`}
                >
                  {cat === "all"
                    ? "Tutti"
                    : CATEGORY_LABELS[cat as CategorySlug]}
                </button>
              ),
            )}
          </motion.div>
        )}

        {/* Results Count */}
        {hasQuery && !isLoading && results.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground mb-6"
            data-ocid="search-result-count"
          >
            <span className="font-semibold text-foreground">
              {results.length}
            </span>{" "}
            risultat{results.length === 1 ? "o" : "i"} per{" "}
            <em className="not-italic font-medium text-primary">
              "{debouncedInput}"
            </em>
            {activeCategory !== "all" && (
              <>
                {" "}
                in{" "}
                <span className="font-medium text-foreground">
                  {CATEGORY_LABELS[activeCategory as CategorySlug]}
                </span>
              </>
            )}
          </motion.p>
        )}

        {/* Loading Skeleton */}
        <AnimatePresence mode="wait">
          {isLoading && hasQuery && (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <SearchSkeletonGrid />
            </motion.div>
          )}

          {/* Results Grid */}
          {!isLoading && hasQuery && results.length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {results.map((product, i) => (
                  <SearchProductCard
                    key={product.id}
                    product={product}
                    query={debouncedInput}
                    index={i}
                  />
                ))}
              </div>

              {/* Related Categories (when few results) */}
              {relatedCategories.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-14"
                  data-ocid="related-categories"
                >
                  <h2 className="font-display text-xl font-semibold text-foreground mb-5">
                    Categorie correlate
                  </h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {relatedCategories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() =>
                          navigate({
                            to: "/products",
                            search: {
                              category: cat.slug,
                              brand: undefined,
                              minPrice: undefined,
                              maxPrice: undefined,
                              sort: undefined,
                              q: undefined,
                            },
                          })
                        }
                        className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary hover-lift text-left transition-colors duration-200"
                        data-ocid={`related-category-${cat.slug}`}
                      >
                        <img
                          src={cat.image}
                          alt={cat.label}
                          className="w-14 h-14 object-cover rounded-lg shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-foreground text-sm">
                            {cat.label}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {cat.description}
                          </p>
                        </div>
                        <ArrowRight
                          size={16}
                          className="text-muted-foreground shrink-0 ml-auto"
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Empty State — has query but no results */}
          {!isLoading && hasQuery && results.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="text-center py-20"
              data-ocid="search-empty-state"
            >
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-muted-foreground" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                Nessun risultato trovato
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Non abbiamo trovato prodotti per{" "}
                <strong className="text-foreground">"{debouncedInput}"</strong>.
                Prova con un termine diverso o esplora le categorie.
              </p>
              {/* Related category suggestions */}
              <div className="flex flex-wrap gap-2 justify-center mb-10">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() =>
                      navigate({
                        to: "/products",
                        search: {
                          category: cat.slug,
                          brand: undefined,
                          minPrice: undefined,
                          maxPrice: undefined,
                          sort: undefined,
                          q: undefined,
                        },
                      })
                    }
                    className="px-5 py-2.5 border border-border rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors duration-200 bg-card"
                    data-ocid={`empty-category-${cat.slug}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-3">
                Suggerimenti
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 max-w-xs mx-auto text-left list-disc list-inside">
                <li>Controlla l'ortografia del termine</li>
                <li>
                  Usa parole più generiche (es. "scarpe" invece di "scarpe da
                  gara")
                </li>
                <li>Prova a cercare per brand o categoria</li>
              </ul>
            </motion.div>
          )}

          {/* Empty State — no query yet */}
          {!hasQuery && (
            <motion.div
              key="no-query"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center py-16"
              data-ocid="search-placeholder"
            >
              <TrendingUp
                size={40}
                className="mx-auto mb-4 text-muted-foreground opacity-50"
              />
              <h2 className="font-display text-2xl font-semibold text-foreground/60 mb-2">
                Ricerche popolari
              </h2>
              <p className="text-muted-foreground text-sm mb-8">
                Inizia a digitare o scegli una ricerca popolare
              </p>
              <div className="flex flex-wrap gap-2.5 justify-center max-w-lg mx-auto">
                {POPULAR_SEARCHES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setInputValue(s);
                      commitSearch(s, "all");
                    }}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors duration-200 shadow-subtle"
                    data-ocid={`popular-search-${s.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Browse categories */}
              <div className="mt-14">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Esplora categorie
                </h3>
                <div className="grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
                  {categories.map((cat, i) => (
                    <motion.button
                      key={cat.slug}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      onClick={() =>
                        navigate({
                          to: "/products",
                          search: {
                            category: cat.slug,
                            brand: undefined,
                            minPrice: undefined,
                            maxPrice: undefined,
                            sort: undefined,
                            q: undefined,
                          },
                        })
                      }
                      className="relative overflow-hidden rounded-xl aspect-video hover-lift group"
                      data-ocid={`explore-category-${cat.slug}`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-foreground/30 flex items-end p-3">
                        <span className="text-sm font-semibold text-primary-foreground">
                          {cat.label}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { b as useNavigate, r as reactExports, s as searchProducts, e as categories, j as jsxRuntimeExports, S as Search, X, m as mockProducts, n as Skeleton, u as useCompare, B as Badge } from "./index-CiFLg7hH.js";
import { m as motion, C as CATEGORY_LABELS } from "./types-CnRI_R4d.js";
import { A as ArrowRight } from "./arrow-right-D0emMQtQ.js";
import { A as AnimatePresence } from "./index-Byg2SoXz.js";
import { T as TrendingUp } from "./trending-up-BN_yXgNC.js";
import { S as Star } from "./star-B6xstML7.js";
function highlightMatch(text, query) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    text.slice(0, idx),
    /* @__PURE__ */ jsxRuntimeExports.jsx("mark", { className: "bg-transparent text-primary font-semibold", children: text.slice(idx, idx + query.length) }),
    text.slice(idx + query.length)
  ] });
}
function buildSuggestions(q) {
  if (q.trim().length < 2) return [];
  const lower = q.toLowerCase();
  const productSugg = mockProducts.filter(
    (p) => p.name.toLowerCase().includes(lower) || p.brand.toLowerCase().includes(lower)
  ).slice(0, 5).map((p) => ({ id: p.id, label: p.name, type: "product" }));
  const seen = /* @__PURE__ */ new Set();
  const brandSugg = mockProducts.filter((p) => p.brand.toLowerCase().includes(lower)).filter((p) => {
    if (seen.has(p.brand)) return false;
    seen.add(p.brand);
    return true;
  }).slice(0, 2).map((p) => ({
    id: `brand-${p.brand}`,
    label: p.brand,
    type: "brand"
  }));
  return [...productSugg, ...brandSugg].slice(0, 7);
}
const POPULAR_SEARCHES = [
  "Nike Vaporfly",
  "Garmin GPS",
  "Giacca impermeabile",
  "Scarpe da trail",
  "Apple Watch",
  "Base layer merino"
];
function SearchProductCard({
  product,
  query,
  index
}) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.35,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1]
      },
      className: "group bg-card border border-border rounded-xl overflow-hidden hover-lift cursor-pointer",
      onClick: () => navigate({ to: "/products/$id", params: { id: product.id } }),
      "data-ocid": `search-result-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden bg-secondary relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: product.images[0],
            alt: product.name,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs mb-2 capitalize", children: CATEGORY_LABELS[product.category] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-medium text-foreground text-sm leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200", children: highlightMatch(product.name, query) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-2", children: highlightMatch(product.brand, query) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 11, className: "text-primary fill-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              product.rating,
              " (",
              product.reviewCount,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold text-foreground text-sm", children: [
              "da €",
              product.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  isInCompare(product.id) ? removeFromCompare(product.id) : addToCompare(product.id);
                },
                className: `text-xs px-2.5 py-1 rounded-md border transition-colors duration-200 ${isInCompare(product.id) ? "border-primary text-primary bg-primary/5" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`,
                "aria-label": isInCompare(product.id) ? "Rimuovi dal confronto" : "Aggiungi al confronto",
                "data-ocid": `search-compare-${product.id}`,
                children: isInCompare(product.id) ? "✓ Confronta" : "+ Confronta"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function SearchSkeletonGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20 rounded-md" })
          ] })
        ] })
      ]
    },
    key
  )) });
}
function SearchPage({ q, category }) {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = reactExports.useState(q);
  const [debouncedInput, setDebouncedInput] = reactExports.useState(q);
  const [suggestions, setSuggestions] = reactExports.useState([]);
  const [showDropdown, setShowDropdown] = reactExports.useState(false);
  const [activeCategory, setActiveCategory] = reactExports.useState(
    category ?? "all"
  );
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [results, setResults] = reactExports.useState([]);
  const [highlightIdx, setHighlightIdx] = reactExports.useState(-1);
  const inputRef = reactExports.useRef(null);
  const dropdownRef = reactExports.useRef(null);
  const debounceTimer = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setInputValue(q);
    setDebouncedInput(q);
  }, [q]);
  reactExports.useEffect(() => {
    setActiveCategory(category ?? "all");
  }, [category]);
  reactExports.useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedInput(inputValue);
      setSuggestions(buildSuggestions(inputValue));
    }, 250);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [inputValue]);
  reactExports.useEffect(() => {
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
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) && inputRef.current && !inputRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const commitSearch = reactExports.useCallback(
    (value, cat) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      setShowDropdown(false);
      navigate({
        to: "/search",
        search: {
          q: trimmed,
          category: cat && cat !== "all" ? cat : void 0
        }
      });
    },
    [navigate]
  );
  const handleKeyDown = (e) => {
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
  const handleSuggestionClick = (s) => {
    setInputValue(s.label);
    commitSearch(s.label, activeCategory);
    setHighlightIdx(-1);
  };
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (debouncedInput.trim()) {
      navigate({
        to: "/search",
        search: {
          q: debouncedInput.trim(),
          category: cat !== "all" ? cat : void 0
        }
      });
    }
  };
  const hasQuery = debouncedInput.trim().length >= 2;
  const relatedCategories = hasQuery && results.length < 3 ? categories.filter((c) => {
    const found = searchProducts(debouncedInput.trim());
    return found.some((p) => p.category === c.slug);
  }) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-testid": "search-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border py-12 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h1,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "font-display text-4xl md:text-5xl font-semibold text-foreground mb-3",
          children: "Cosa stai cercando?"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.5, delay: 0.1 },
          className: "text-muted-foreground mb-8 text-base",
          children: "Scopri, confronta e scegli il meglio — curato per te."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay: 0.15 },
          className: "relative max-w-2xl mx-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Search,
                {
                  size: 20,
                  className: "absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: inputRef,
                  value: inputValue,
                  onChange: (e) => {
                    setInputValue(e.target.value);
                    setShowDropdown(true);
                    setHighlightIdx(-1);
                  },
                  onFocus: () => {
                    if (inputValue.trim().length >= 2) setShowDropdown(true);
                  },
                  onKeyDown: handleKeyDown,
                  placeholder: "Cerca prodotti, brand, categorie…",
                  className: "w-full pl-14 pr-32 py-4 bg-background border-2 border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200 shadow-elevated text-base",
                  "aria-label": "Ricerca prodotti",
                  "aria-autocomplete": "list",
                  "aria-expanded": showDropdown && suggestions.length > 0,
                  "data-ocid": "search-input-hero"
                }
              ),
              inputValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    var _a;
                    setInputValue("");
                    setShowDropdown(false);
                    (_a = inputRef.current) == null ? void 0 : _a.focus();
                  },
                  className: "absolute right-28 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": "Cancella ricerca",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => commitSearch(inputValue, activeCategory),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity duration-200 flex items-center gap-1.5",
                  "data-ocid": "search-submit-btn",
                  children: [
                    "Cerca",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showDropdown && suggestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                ref: dropdownRef,
                initial: { opacity: 0, y: -8, scaleY: 0.95 },
                animate: { opacity: 1, y: 0, scaleY: 1 },
                exit: { opacity: 0, y: -8, scaleY: 0.95 },
                transition: { duration: 0.18 },
                className: "absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-2xl shadow-elevated z-50 overflow-hidden origin-top",
                "data-ocid": "search-autocomplete",
                children: suggestions.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-selected": i === highlightIdx,
                    onMouseEnter: () => setHighlightIdx(i),
                    onClick: () => handleSuggestionClick(s),
                    className: `w-full flex items-center gap-3 px-5 py-3 text-left transition-colors duration-150 ${i === highlightIdx ? "bg-secondary" : "hover:bg-secondary/60"}`,
                    "data-ocid": `suggestion-${s.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Search,
                        {
                          size: 14,
                          className: "text-muted-foreground shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground flex-1 min-w-0 truncate", children: highlightMatch(s.label, inputValue) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground capitalize shrink-0", children: s.type === "product" ? "Prodotto" : s.type === "brand" ? "Brand" : "Categoria" })
                    ]
                  },
                  s.id
                ))
              }
            ) })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-10", children: [
      hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "flex items-center gap-2 flex-wrap mb-8",
          "data-ocid": "search-category-filters",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mr-1 font-medium uppercase tracking-wide", children: "Filtra:" }),
            ["all", "running-shoes", "clothing", "tech"].map(
              (cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleCategoryChange(cat),
                  className: `px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary shadow-subtle" : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
                  "data-ocid": `filter-chip-${cat}`,
                  children: cat === "all" ? "Tutti" : CATEGORY_LABELS[cat]
                },
                cat
              )
            )
          ]
        }
      ),
      hasQuery && !isLoading && results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.p,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-sm text-muted-foreground mb-6",
          "data-ocid": "search-result-count",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: results.length }),
            " ",
            "risultat",
            results.length === 1 ? "o" : "i",
            " per",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { className: "not-italic font-medium text-primary", children: [
              '"',
              debouncedInput,
              '"'
            ] }),
            activeCategory !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " ",
              "in",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: CATEGORY_LABELS[activeCategory] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        isLoading && hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchSkeletonGrid, {})
          },
          "skeleton"
        ),
        !isLoading && hasQuery && results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.25 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: results.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SearchProductCard,
                {
                  product,
                  query: debouncedInput,
                  index: i
                },
                product.id
              )) }),
              relatedCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.4 },
                  className: "mt-14",
                  "data-ocid": "related-categories",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-5", children: "Categorie correlate" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-4", children: relatedCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => navigate({
                          to: "/products",
                          search: {
                            category: cat.slug,
                            brand: void 0,
                            minPrice: void 0,
                            maxPrice: void 0,
                            sort: void 0,
                            q: void 0
                          }
                        }),
                        className: "flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary hover-lift text-left transition-colors duration-200",
                        "data-ocid": `related-category-${cat.slug}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: cat.image,
                              alt: cat.label,
                              className: "w-14 h-14 object-cover rounded-lg shrink-0"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: cat.label }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1", children: cat.description })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ArrowRight,
                            {
                              size: 16,
                              className: "text-muted-foreground shrink-0 ml-auto"
                            }
                          )
                        ]
                      },
                      cat.slug
                    )) })
                  ]
                }
              )
            ]
          },
          "results"
        ),
        !isLoading && hasQuery && results.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            transition: { duration: 0.35 },
            className: "text-center py-20",
            "data-ocid": "search-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 32, className: "text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground mb-2", children: "Nessun risultato trovato" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-8 max-w-md mx-auto", children: [
                "Non abbiamo trovato prodotti per",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
                  '"',
                  debouncedInput,
                  '"'
                ] }),
                ". Prova con un termine diverso o esplora le categorie."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center mb-10", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({
                    to: "/products",
                    search: {
                      category: cat.slug,
                      brand: void 0,
                      minPrice: void 0,
                      maxPrice: void 0,
                      sort: void 0,
                      q: void 0
                    }
                  }),
                  className: "px-5 py-2.5 border border-border rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors duration-200 bg-card",
                  "data-ocid": `empty-category-${cat.slug}`,
                  children: cat.label
                },
                cat.slug
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium mb-3", children: "Suggerimenti" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-sm text-muted-foreground space-y-1 max-w-xs mx-auto text-left list-disc list-inside", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Controlla l'ortografia del termine" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: 'Usa parole più generiche (es. "scarpe" invece di "scarpe da gara")' }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Prova a cercare per brand o categoria" })
              ] })
            ]
          },
          "empty"
        ),
        !hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.3 },
            className: "text-center py-16",
            "data-ocid": "search-placeholder",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TrendingUp,
                {
                  size: 40,
                  className: "mx-auto mb-4 text-muted-foreground opacity-50"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground/60 mb-2", children: "Ricerche popolari" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Inizia a digitare o scegli una ricerca popolare" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2.5 justify-center max-w-lg mx-auto", children: POPULAR_SEARCHES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setInputValue(s);
                    commitSearch(s, "all");
                  },
                  className: "px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors duration-200 shadow-subtle",
                  "data-ocid": `popular-search-${s.replace(/\s+/g, "-").toLowerCase()}`,
                  children: s
                },
                s
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-6", children: "Esplora categorie" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto", children: categories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    type: "button",
                    initial: { opacity: 0, y: 12 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: i * 0.08 },
                    onClick: () => navigate({
                      to: "/products",
                      search: {
                        category: cat.slug,
                        brand: void 0,
                        minPrice: void 0,
                        maxPrice: void 0,
                        sort: void 0,
                        q: void 0
                      }
                    }),
                    className: "relative overflow-hidden rounded-xl aspect-video hover-lift group",
                    "data-ocid": `explore-category-${cat.slug}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: cat.image,
                          alt: cat.label,
                          className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/30 flex items-end p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-primary-foreground", children: cat.label }) })
                    ]
                  },
                  cat.slug
                )) })
              ] })
            ]
          },
          "no-query"
        )
      ] })
    ] })
  ] });
}
export {
  SearchPage as default
};

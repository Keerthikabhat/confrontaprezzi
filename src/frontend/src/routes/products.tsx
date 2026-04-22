import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  FilterX,
  GitCompareArrows,
  LayoutGrid,
  List,
  Package,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCompare } from "../contexts/CompareContext";
import { categories, mockProducts } from "../data/mockProducts";
import { CATEGORY_LABELS, type CategorySlug } from "../types";

type SortOption = "price-asc" | "price-desc" | "popular" | "name";

export interface ProductsSearchParams {
  category?: CategorySlug;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
  q?: string;
}

const ITEMS_PER_PAGE = 9;

const ALL_BRANDS = Array.from(new Set(mockProducts.map((p) => p.brand))).sort();
const MAX_PRICE = 1000;
const MIN_PRICE = 0;

function FilterSidebar({
  params,
  onChange,
}: {
  params: ProductsSearchParams;
  onChange: (updates: Partial<ProductsSearchParams>) => void;
}) {
  const activeCat = params.category;
  const activeMinPrice = params.minPrice ?? MIN_PRICE;
  const activeMaxPrice = params.maxPrice ?? MAX_PRICE;
  const activeBrand = params.brand;

  const handleBrandToggle = useCallback(
    (brand: string) => {
      onChange({ brand: activeBrand === brand ? undefined : brand });
    },
    [activeBrand, onChange],
  );

  return (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Categoria
        </h3>
        <ul className="space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => onChange({ category: undefined })}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                !activeCat
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              data-ocid="filter-category-all"
            >
              Tutti i prodotti
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => onChange({ category: cat.slug })}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                  activeCat === cat.slug
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
                data-ocid={`filter-category-${cat.slug}`}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Fascia di prezzo
        </h3>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Label className="text-xs text-muted-foreground mb-1 block">
              Min €
            </Label>
            <input
              type="number"
              min={MIN_PRICE}
              max={activeMaxPrice}
              value={activeMinPrice}
              onChange={(e) =>
                onChange({ minPrice: Number(e.target.value) || undefined })
              }
              className="w-full border border-border rounded-lg px-2.5 py-1.5 text-sm bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary transition-colors"
              data-ocid="filter-min-price"
              placeholder="0"
            />
          </div>
          <span className="text-muted-foreground mt-5">–</span>
          <div className="flex-1">
            <Label className="text-xs text-muted-foreground mb-1 block">
              Max €
            </Label>
            <input
              type="number"
              min={activeMinPrice}
              max={MAX_PRICE}
              value={activeMaxPrice}
              onChange={(e) =>
                onChange({ maxPrice: Number(e.target.value) || undefined })
              }
              className="w-full border border-border rounded-lg px-2.5 py-1.5 text-sm bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary transition-colors"
              data-ocid="filter-max-price"
              placeholder="1000"
            />
          </div>
        </div>
        <input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={10}
          value={activeMaxPrice}
          onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          className="w-full mt-3 accent-primary"
          data-ocid="filter-price-slider"
        />
        <p className="text-xs text-muted-foreground mt-1">
          fino a €{activeMaxPrice}
        </p>
      </div>

      <Separator />

      {/* Brand */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Brand
        </h3>
        <ul className="space-y-2">
          {ALL_BRANDS.map((brand) => (
            <li key={brand} className="flex items-center gap-2.5">
              <Checkbox
                id={`brand-${brand}`}
                checked={activeBrand === brand}
                onCheckedChange={() => handleBrandToggle(brand)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                data-ocid={`filter-brand-${brand.toLowerCase().replace(/\s+/g, "-")}`}
              />
              <label
                htmlFor={`brand-${brand}`}
                className="text-sm text-foreground cursor-pointer select-none"
              >
                {brand}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-3 w-20 rounded" />
        <Skeleton className="h-5 w-3/4 rounded" />
        <Skeleton className="h-3 w-1/3 rounded" />
        <div className="pt-2 flex items-center justify-between">
          <Skeleton className="h-5 w-20 rounded" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage({
  category: filterCategory,
  brand: filterBrand,
  minPrice: filterMinPrice,
  maxPrice: filterMaxPrice,
  sort: filterSort,
  q: filterQ,
}: ProductsSearchParams) {
  const navigate = useNavigate();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  const params: ProductsSearchParams = useMemo(
    () => ({
      category: filterCategory,
      brand: filterBrand,
      minPrice: filterMinPrice,
      maxPrice: filterMaxPrice,
      sort: filterSort,
      q: filterQ,
    }),
    [
      filterCategory,
      filterBrand,
      filterMinPrice,
      filterMaxPrice,
      filterSort,
      filterQ,
    ],
  );

  // Simulate loading on filter change — reset page on any filter mutation
  const prevParamsRef = useRef<string | null>(null);
  const paramsSnapshot = `${filterCategory}|${filterBrand}|${filterMinPrice}|${filterMaxPrice}|${filterSort}|${filterQ}`;
  useEffect(() => {
    if (prevParamsRef.current === null) {
      prevParamsRef.current = paramsSnapshot;
      return;
    }
    if (prevParamsRef.current !== paramsSnapshot) {
      prevParamsRef.current = paramsSnapshot;
      setIsLoading(true);
      setPage(1);
      const t = setTimeout(() => setIsLoading(false), 350);
      return () => clearTimeout(t);
    }
  }, [paramsSnapshot]);

  const handleFilterChange = useCallback(
    (updates: Partial<ProductsSearchParams>) => {
      navigate({
        to: "/products",
        search: (prev) => ({
          ...prev,
          ...updates,
          category:
            updates.category !== undefined ? updates.category : prev.category,
          brand: updates.brand !== undefined ? updates.brand : prev.brand,
        }),
      });
    },
    [navigate],
  );

  const activeFilters = useMemo(() => {
    const list: { key: string; label: string; onRemove: () => void }[] = [];
    if (filterCategory)
      list.push({
        key: "category",
        label: CATEGORY_LABELS[filterCategory],
        onRemove: () => handleFilterChange({ category: undefined }),
      });
    if (filterBrand)
      list.push({
        key: "brand",
        label: filterBrand,
        onRemove: () => handleFilterChange({ brand: undefined }),
      });
    if (filterMinPrice && filterMinPrice > 0)
      list.push({
        key: "minPrice",
        label: `Da €${filterMinPrice}`,
        onRemove: () => handleFilterChange({ minPrice: undefined }),
      });
    if (filterMaxPrice && filterMaxPrice < MAX_PRICE)
      list.push({
        key: "maxPrice",
        label: `Fino a €${filterMaxPrice}`,
        onRemove: () => handleFilterChange({ maxPrice: undefined }),
      });
    if (filterQ)
      list.push({
        key: "q",
        label: `"${filterQ}"`,
        onRemove: () => handleFilterChange({ q: undefined }),
      });
    return list;
  }, [
    filterCategory,
    filterBrand,
    filterMinPrice,
    filterMaxPrice,
    filterQ,
    handleFilterChange,
  ]);

  const filtered = useMemo(() => {
    let list = [...mockProducts];
    if (filterCategory)
      list = list.filter((p) => p.category === filterCategory);
    if (filterBrand) list = list.filter((p) => p.brand === filterBrand);
    if (filterMinPrice) list = list.filter((p) => p.price >= filterMinPrice);
    if (filterMaxPrice) list = list.filter((p) => p.price <= filterMaxPrice);
    if (filterQ) {
      const q = filterQ.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    const sort = filterSort ?? "popular";
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "popular") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [
    filterCategory,
    filterBrand,
    filterMinPrice,
    filterMaxPrice,
    filterSort,
    filterQ,
  ]);

  const visibleProducts = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = visibleProducts.length < filtered.length;

  return (
    <div className="container mx-auto px-4 sm:px-6 py-10">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-1 leading-tight">
          {filterCategory
            ? CATEGORY_LABELS[filterCategory]
            : "Tutti i Prodotti"}
        </h1>
        <p className="text-muted-foreground text-sm">
          Scopri, confronta e scegli al meglio.
        </p>
      </div>

      {/* Controls bar */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Mobile filter trigger */}
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden flex items-center gap-2 border-border"
                data-ocid="mobile-filter-trigger"
              >
                <SlidersHorizontal size={14} />
                Filtri
                {activeFilters.length > 0 && (
                  <span className="ml-1 bg-primary text-primary-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                    {activeFilters.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 overflow-y-auto">
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-foreground">
                  Filtri
                </SheetTitle>
              </SheetHeader>
              <FilterSidebar params={params} onChange={handleFilterChange} />
            </SheetContent>
          </Sheet>

          <span className="text-sm text-muted-foreground flex-1 hidden sm:block">
            <span className="font-medium text-foreground">
              {filtered.length}
            </span>{" "}
            prodotti trovati
          </span>

          <div className="flex items-center gap-2 ml-auto">
            {/* Sort */}
            <select
              value={filterSort ?? "popular"}
              onChange={(e) =>
                handleFilterChange({ sort: e.target.value as SortOption })
              }
              className="text-sm border border-border rounded-lg px-3 py-1.5 bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary transition-colors cursor-pointer"
              data-ocid="sort-select"
            >
              <option value="popular">Più popolari</option>
              <option value="price-asc">Prezzo crescente</option>
              <option value="price-desc">Prezzo decrescente</option>
              <option value="name">Nome A–Z</option>
            </select>

            {/* Layout toggle */}
            <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setLayout("grid")}
                className={`p-2 transition-colors duration-200 ${layout === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/60"}`}
                aria-label="Vista griglia"
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setLayout("list")}
                className={`p-2 transition-colors duration-200 ${layout === "list" ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/60"}`}
                aria-label="Vista lista"
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile count */}
        <p className="text-sm text-muted-foreground sm:hidden">
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          prodotti trovati
        </p>

        {/* Active filter badges */}
        <AnimatePresence>
          {activeFilters.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-2 flex-wrap"
              data-ocid="active-filters"
            >
              {activeFilters.map((f) => (
                <motion.div
                  key={f.key}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                >
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1.5 pl-3 pr-1.5 py-1 bg-primary/8 text-primary border border-primary/20 hover:bg-primary/15 transition-colors rounded-full text-xs font-medium"
                  >
                    {f.label}
                    <button
                      type="button"
                      onClick={f.onRemove}
                      className="rounded-full hover:bg-primary/20 p-0.5 transition-colors"
                      aria-label={`Rimuovi filtro ${f.label}`}
                    >
                      <X size={10} />
                    </button>
                  </Badge>
                </motion.div>
              ))}
              <button
                type="button"
                onClick={() =>
                  navigate({
                    to: "/products",
                    search: {
                      category: undefined,
                      brand: undefined,
                      minPrice: undefined,
                      maxPrice: undefined,
                      sort: undefined,
                      q: undefined,
                    },
                  })
                }
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors ml-1"
                data-ocid="clear-all-filters"
              >
                <FilterX size={12} />
                Rimuovi tutti
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-8">
        {/* Sidebar — desktop only */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-6 bg-card border border-border rounded-2xl p-6 shadow-subtle">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-base font-semibold text-foreground">
                Filtri
              </h2>
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/products",
                      search: {
                        category: undefined,
                        brand: undefined,
                        minPrice: undefined,
                        maxPrice: undefined,
                        sort: undefined,
                        q: undefined,
                      },
                    })
                  }
                  className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                  <FilterX size={12} />
                  Reset
                </button>
              )}
            </div>
            <FilterSidebar params={params} onChange={handleFilterChange} />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div
              className={
                layout === "grid"
                  ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "flex flex-col gap-4"
              }
              data-ocid="products-loading"
            >
              {Array.from({ length: 6 }, (_, i) => `skeleton-${i}`).map(
                (key) => (
                  <ProductCardSkeleton key={key} />
                ),
              )}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="products-empty-state"
            >
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4">
                <Package size={28} className="text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Nessun prodotto trovato
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs mb-6">
                Prova a modificare o rimuovere alcuni filtri per vedere più
                risultati.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  navigate({
                    to: "/products",
                    search: {},
                  })
                }
                className="flex items-center gap-2"
              >
                <FilterX size={14} />
                Rimuovi tutti i filtri
              </Button>
            </motion.div>
          ) : (
            <>
              <div
                className={
                  layout === "grid"
                    ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                }
              >
                {visibleProducts.map((product, i) => {
                  const lowestPrice = Math.min(
                    ...product.retailers.map((r) => r.price),
                  );
                  const inCompare = isInCompare(product.id);

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: Math.min(i * 0.05, 0.4),
                      }}
                      data-ocid={`product-card-${product.id}`}
                    >
                      {layout === "grid" ? (
                        <div className="group bg-card border border-border rounded-2xl overflow-hidden hover-lift h-full flex flex-col shadow-subtle">
                          {/* Image */}
                          <Link
                            to="/products/$id"
                            params={{ id: product.id }}
                            className="block"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          </Link>

                          {/* Content */}
                          <div className="p-5 flex flex-col flex-1 gap-1.5">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className="text-xs capitalize border-border text-muted-foreground"
                              >
                                {CATEGORY_LABELS[product.category]}
                              </Badge>
                            </div>

                            <Link
                              to="/products/$id"
                              params={{ id: product.id }}
                            >
                              <h3 className="font-display text-base font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors duration-200 mt-0.5">
                                {product.name}
                              </h3>
                            </Link>

                            <p className="text-muted-foreground text-sm">
                              {product.brand}
                            </p>

                            <div className="mt-auto pt-3">
                              <div className="mb-3">
                                <p className="font-display text-lg font-bold text-foreground">
                                  da €{lowestPrice}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Confronta {product.retailers.length} prezzi
                                </p>
                              </div>

                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant={inCompare ? "secondary" : "default"}
                                  className={`flex-1 text-xs gap-1.5 transition-all duration-200 ${
                                    inCompare
                                      ? "border-primary/40 text-primary"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    inCompare
                                      ? removeFromCompare(product.id)
                                      : addToCompare(product.id)
                                  }
                                  data-ocid={`compare-toggle-${product.id}`}
                                >
                                  <GitCompareArrows size={13} />
                                  {inCompare ? "Aggiunto" : "Confronta"}
                                </Button>
                                <Link
                                  to="/products/$id"
                                  params={{ id: product.id }}
                                  className="flex-1"
                                >
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="w-full text-xs border-border hover:border-primary hover:text-primary transition-colors duration-200"
                                    data-ocid={`detail-link-${product.id}`}
                                  >
                                    Dettagli
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* List layout */
                        <div className="bg-card border border-border rounded-2xl p-4 flex gap-4 items-start hover:shadow-elevated transition-shadow duration-200 shadow-subtle">
                          <Link
                            to="/products/$id"
                            params={{ id: product.id }}
                            className="shrink-0"
                          >
                            <div className="w-24 h-24 rounded-xl overflow-hidden bg-secondary shadow-subtle">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </Link>
                          <div className="flex-1 min-w-0 flex flex-col gap-1">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div className="min-w-0 flex-1">
                                <Badge
                                  variant="outline"
                                  className="text-xs mb-1 capitalize border-border text-muted-foreground"
                                >
                                  {CATEGORY_LABELS[product.category]}
                                </Badge>
                                <Link
                                  to="/products/$id"
                                  params={{ id: product.id }}
                                >
                                  <h3 className="font-display font-semibold text-foreground hover:text-primary transition-colors truncate">
                                    {product.name}
                                  </h3>
                                </Link>
                                <p className="text-sm text-muted-foreground">
                                  {product.brand}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="font-display font-bold text-foreground text-lg">
                                  da €{lowestPrice}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {product.retailers.length} negozi
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Button
                                size="sm"
                                variant={inCompare ? "secondary" : "default"}
                                className="text-xs gap-1.5"
                                onClick={() =>
                                  inCompare
                                    ? removeFromCompare(product.id)
                                    : addToCompare(product.id)
                                }
                                data-ocid={`compare-toggle-list-${product.id}`}
                              >
                                <GitCompareArrows size={13} />
                                {inCompare ? "Aggiunto" : "Confronta"}
                              </Button>
                              <Link
                                to="/products/$id"
                                params={{ id: product.id }}
                              >
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-xs border-border hover:border-primary hover:text-primary"
                                  data-ocid={`detail-link-list-${product.id}`}
                                >
                                  Dettagli
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Load more / Pagination */}
              {hasMore && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-10 flex flex-col items-center gap-3"
                  data-ocid="load-more-section"
                >
                  <p className="text-sm text-muted-foreground">
                    Mostrando {visibleProducts.length} di {filtered.length}{" "}
                    prodotti
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setPage((p) => p + 1)}
                    className="min-w-36 border-border hover:border-primary hover:text-primary transition-colors duration-200"
                    data-ocid="load-more-btn"
                  >
                    Carica altri
                  </Button>
                </motion.div>
              )}

              {!hasMore && filtered.length > ITEMS_PER_PAGE && (
                <p className="text-center text-sm text-muted-foreground mt-10">
                  Hai visto tutti i {filtered.length} prodotti
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

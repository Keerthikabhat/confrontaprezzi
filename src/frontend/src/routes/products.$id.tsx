import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Medal,
  MinusCircle,
  PlusCircle,
  Star,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCompare } from "../contexts/CompareContext";
import { getProductById, getProductsByCategory } from "../data/mockProducts";
import { CATEGORY_LABELS } from "../types";

interface ProductDetailPageProps {
  id: string;
}

function ProductDetailSkeleton() {
  return (
    <div className="container mx-auto px-6 py-10 animate-pulse">
      <div className="flex items-center gap-2 mb-8">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-3">
          <Skeleton className="aspect-[3/4] rounded-2xl w-full" />
          <div className="flex gap-2">
            <Skeleton className="w-16 h-16 rounded-lg" />
            <Skeleton className="w-16 h-16 rounded-lg" />
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <div className="flex gap-3">
            <Skeleton className="h-10 flex-1 rounded-lg" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage({ id }: ProductDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCompare, removeFromCompare, isInCompare, isFull, compareIds } =
    useCompare();

  // Simulate brief load for skeleton demo
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 350);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line

  // Reset active image when product changes
  useEffect(() => {
    setActiveImage(0);
  }, []); // eslint-disable-line

  const product = getProductById(id);

  if (isLoading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-24 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <XCircle className="text-muted-foreground" size={28} />
          </div>
          <h1 className="font-display text-3xl font-semibold text-foreground mb-3">
            Prodotto non trovato
          </h1>
          <p className="text-muted-foreground mb-8">
            Il prodotto che cerchi non è disponibile o è stato rimosso dal
            catalogo.
          </p>
          <Link
            to="/products"
            search={{
              category: undefined,
              brand: undefined,
              minPrice: undefined,
              maxPrice: undefined,
              sort: undefined,
              q: undefined,
            }}
            data-ocid="not-found-back-link"
          >
            <Button variant="default">← Torna ai prodotti</Button>
          </Link>
        </div>
      </div>
    );
  }

  const similar = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const sortedRetailers = [...product.retailers].sort(
    (a, b) => a.price - b.price,
  );
  const bestPrice = sortedRetailers[0].price;

  const inCompare = isInCompare(product.id);
  const compareDisabled = !inCompare && isFull;

  const handleCompareToggle = () => {
    if (inCompare) {
      removeFromCompare(product.id);
    } else if (!isFull) {
      addToCompare(product.id);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-3">
          <nav
            className="flex items-center gap-1.5 text-sm text-muted-foreground"
            aria-label="breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-foreground transition-colors duration-200"
            >
              Home
            </Link>
            <ChevronRight size={13} />
            <Link
              to="/products"
              search={{
                category: undefined,
                brand: undefined,
                minPrice: undefined,
                maxPrice: undefined,
                sort: undefined,
                q: undefined,
              }}
              className="hover:text-foreground transition-colors duration-200"
            >
              Prodotti
            </Link>
            <ChevronRight size={13} />
            <Link
              to="/products"
              search={{
                category: product.category,
                brand: undefined,
                minPrice: undefined,
                maxPrice: undefined,
                sort: undefined,
                q: undefined,
              }}
              className="hover:text-foreground transition-colors duration-200"
            >
              {CATEGORY_LABELS[product.category]}
            </Link>
            <ChevronRight size={13} />
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        {/* Hero grid: gallery + info */}
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 mb-16">
          {/* ── Gallery ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            {/* Main image – tall editorial */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary shadow-elevated mb-3">
              <motion.img
                key={activeImage}
                src={product.images[activeImage]}
                alt={`${product.name} – immagine ${activeImage + 1}`}
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
              />
              {/* Image counter */}
              <span className="absolute bottom-3 right-3 bg-foreground/60 text-background text-xs px-2.5 py-1 rounded-full backdrop-blur-sm">
                {activeImage + 1} / {product.images.length}
              </span>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-2" aria-label="Galleria immagini">
              {product.images.map((img, imgIdx) => (
                <button
                  type="button"
                  key={img}
                  onClick={() => setActiveImage(imgIdx)}
                  aria-label={`Immagine ${imgIdx + 1}`}
                  aria-pressed={activeImage === imgIdx}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                    activeImage === imgIdx
                      ? "border-primary ring-2 ring-primary/30"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* ── Product Info ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Category badge */}
            <Badge
              variant="secondary"
              className="self-start mb-4 text-xs tracking-wide"
            >
              {CATEGORY_LABELS[product.category]}
            </Badge>

            {/* Name */}
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-2">
              {product.name}
            </h1>

            {/* Brand */}
            <p className="text-base text-muted-foreground font-medium mb-4 tracking-wide uppercase text-xs">
              {product.brand}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="flex gap-0.5"
                aria-label={`Valutazione: ${product.rating} su 5`}
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={15}
                    className={
                      s <= Math.round(product.rating)
                        ? "text-primary fill-primary"
                        : "text-muted-foreground/40"
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">
                {product.rating}
              </span>
              <span className="text-sm text-muted-foreground">
                · {product.reviewCount.toLocaleString("it-IT")} recensioni
              </span>
            </div>

            {/* Price indicator */}
            <div className="flex items-baseline gap-2 mb-5">
              <span className="font-display text-3xl font-bold text-foreground">
                da €{product.price}
              </span>
              <span className="text-sm text-muted-foreground">
                presso {product.retailers.length} rivenditori
              </span>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 border-t border-border pt-5">
              {product.description}
            </p>

            {/* Specs grid */}
            <div className="bg-secondary/40 border border-border rounded-xl p-5 mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                Specifiche chiave
              </h3>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="min-w-0">
                    <dt className="text-xs text-muted-foreground mb-0.5">
                      {key}
                    </dt>
                    <dd className="text-sm font-semibold text-foreground truncate">
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-7">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full border border-border"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3 flex-wrap">
              <Button
                onClick={handleCompareToggle}
                variant={inCompare ? "default" : "outline"}
                disabled={compareDisabled}
                className="flex-1 min-w-[180px] gap-2"
                data-ocid="product-compare-toggle"
                aria-label={
                  inCompare
                    ? "Rimuovi dal confronto"
                    : compareDisabled
                      ? "Limite confronto raggiunto"
                      : "Aggiungi al confronto"
                }
              >
                {inCompare ? (
                  <>
                    <MinusCircle size={15} />
                    Rimuovi dal confronto
                  </>
                ) : compareDisabled ? (
                  <>
                    <XCircle size={15} />
                    Limite raggiunto ({compareIds.length}/5)
                  </>
                ) : (
                  <>
                    <PlusCircle size={15} />
                    Aggiungi al confronto
                  </>
                )}
              </Button>

              {compareIds.length >= 2 && (
                <Link to="/compare" className="flex-1 min-w-[120px]">
                  <Button
                    variant="default"
                    className="w-full gap-2"
                    data-ocid="product-go-compare"
                  >
                    <CheckCircle2 size={15} />
                    Confronta ({compareIds.length})
                  </Button>
                </Link>
              )}
            </div>

            {compareDisabled && (
              <p className="text-xs text-muted-foreground mt-2">
                Hai raggiunto il limite massimo di 5 prodotti nel confronto.{" "}
                <Link to="/compare" className="text-primary hover:underline">
                  Gestisci confronto →
                </Link>
              </p>
            )}
          </motion.div>
        </div>

        {/* ── Price Comparison Table ─────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Confronto Prezzi
            </h2>
            <span className="text-sm text-muted-foreground">
              {sortedRetailers.length} rivenditori disponibili
            </span>
          </div>

          <div className="rounded-2xl border border-border overflow-hidden shadow-subtle">
            {/* Table header */}
            <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 bg-secondary/60 px-6 py-3 border-b border-border">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Rivenditore
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-right">
                Prezzo
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-center">
                Disponibilità
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-right">
                Azione
              </span>
            </div>

            {/* Table rows */}
            {sortedRetailers.map((r, i) => {
              const isBest = r.price === bestPrice;
              return (
                <div
                  key={r.name}
                  className={`grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-6 py-4 transition-colors duration-200 ${
                    isBest
                      ? "bg-primary/8 border-l-4 border-l-primary"
                      : i % 2 === 1
                        ? "bg-card"
                        : "bg-background"
                  } ${i < sortedRetailers.length - 1 ? "border-b border-border" : ""}`}
                  data-ocid={`price-row-${r.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                >
                  {/* Retailer name */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isBest
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {r.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {r.name}
                      </p>
                      {isBest && (
                        <div className="flex items-center gap-1">
                          <Medal size={11} className="text-primary" />
                          <span className="text-xs text-primary font-semibold">
                            Miglior Prezzo
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <span
                      className={`font-display font-bold text-xl ${
                        isBest ? "text-primary" : "text-foreground"
                      }`}
                    >
                      €{r.price}
                    </span>
                  </div>

                  {/* Stock status */}
                  <div className="flex justify-center">
                    {r.inStock ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                        <CheckCircle2 size={11} />
                        Disponibile
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full border border-border">
                        <XCircle size={11} />
                        Esaurito
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="flex justify-end">
                    {r.inStock ? (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`retailer-cta-${r.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                          isBest
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                        }`}
                      >
                        Vedi su sito partner
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <span className="px-4 py-2 text-xs text-muted-foreground">
                        —
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground mt-3 text-center">
            I prezzi sono aggiornati periodicamente. Verifica sempre il prezzo
            finale sul sito del partner prima di acquistare.
          </p>
        </motion.section>

        {/* ── Similar Products ──────────────────────────────── */}
        {similar.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Prodotti Simili
              </h2>
              <Link
                to="/products"
                search={{
                  category: product.category,
                  brand: undefined,
                  minPrice: undefined,
                  maxPrice: undefined,
                  sort: undefined,
                  q: undefined,
                }}
                className="text-sm text-primary hover:underline font-medium"
              >
                Vedi tutti →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similar.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to="/products/$id"
                    params={{ id: p.id }}
                    className="group block bg-card border border-border rounded-2xl overflow-hidden hover-lift"
                    data-ocid={`similar-product-${p.id}`}
                  >
                    <div className="aspect-square overflow-hidden bg-secondary relative">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <Badge
                          variant="secondary"
                          className="text-xs shadow-subtle"
                        >
                          {CATEGORY_LABELS[p.category]}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        {p.brand}
                      </p>
                      <p className="font-medium text-foreground text-sm leading-snug line-clamp-2 mb-2">
                        {p.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-foreground">
                          da €{p.price}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star
                            size={11}
                            className="text-primary fill-primary"
                          />
                          <span className="text-xs text-muted-foreground">
                            {p.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}

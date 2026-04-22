import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ExternalLink,
  PackageSearch,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useCompare } from "../contexts/CompareContext";
import { getProductById } from "../data/mockProducts";
import type { Product, Retailer } from "../types";
import { CATEGORY_LABELS } from "../types";

// ─── Sub-components ──────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-32 px-6 text-center"
      data-ocid="compare-empty-state"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <PackageSearch size={40} className="text-muted-foreground/50" />
        </div>
        <h2 className="font-display text-3xl font-semibold text-foreground mb-3">
          Nessun prodotto selezionato
        </h2>
        <p className="text-muted-foreground max-w-xs mx-auto leading-relaxed">
          Aggiungi fino a 5 prodotti alla lista di confronto per analizzare
          prezzi e caratteristiche.
        </p>
      </motion.div>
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
      >
        <Button className="gap-2" data-ocid="compare-empty-cta">
          Sfoglia i prodotti
          <ArrowRight size={15} />
        </Button>
      </Link>
    </div>
  );
}

function CompareTopBar({ count }: { count: number }) {
  return (
    <div className="bg-card border-b border-border px-6 py-3">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{count}</span> prodott
          {count === 1 ? "o" : "i"} in confronto
          {count < 5 && (
            <span className="text-muted-foreground/60">
              {" "}
              · puoi aggiungerne ancora {5 - count}
            </span>
          )}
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
          className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline underline-offset-4"
          data-ocid="compare-add-more"
        >
          <Plus size={14} />
          Aggiungi prodotti
        </Link>
      </div>
    </div>
  );
}

// ─── Row label cell ──────────────────────────────────────────────────────────

function LabelCell({ label, sub }: { label: string; sub?: string }) {
  return (
    <td className="py-3.5 pr-6 text-sm text-muted-foreground whitespace-nowrap align-middle min-w-[140px]">
      <span className="font-medium text-foreground/80">{label}</span>
      {sub && (
        <span className="block text-xs text-muted-foreground/60 mt-0.5">
          {sub}
        </span>
      )}
    </td>
  );
}

// ─── Best price detection ────────────────────────────────────────────────────

function getBestRetailerPrices(products: Product[]) {
  // For each retailer position (0,1,2), find the minimum price across all products
  // We want per-column best: lowest price across all products for that retailer slot
  // Actually: best price is global per product (lowest retailer price for that product)
  // and also cross-product best (the product with the lowest min price)
  const productBestPrices = products.map((p) =>
    Math.min(...p.retailers.map((r) => r.price)),
  );
  const globalBest = Math.min(...productBestPrices);
  return { productBestPrices, globalBest };
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function ComparePage() {
  const { compareIds, removeFromCompare, clearCompare } = useCompare();
  const products = compareIds
    .map((id) => getProductById(id))
    .filter(Boolean) as Product[];

  if (products.length === 0) return <EmptyState />;

  const allSpecKeys = Array.from(
    new Set(products.flatMap((p) => Object.keys(p.specs))),
  );

  const { productBestPrices, globalBest } = getBestRetailerPrices(products);

  // Collect all unique retailer names across all products
  const allRetailerNames = Array.from(
    new Set(products.flatMap((p) => p.retailers.map((r) => r.name))),
  );

  // Column widths: label col fixed, product cols share remaining space
  const colCount = products.length;
  const colClass = colCount <= 2 ? "min-w-[220px]" : "min-w-[180px]";

  return (
    <>
      <CompareTopBar count={products.length} />

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="flex items-start justify-between mb-8 gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-1">
              Confronto Prodotti
            </h1>
            <p className="text-muted-foreground text-sm">
              Analizza prezzi e caratteristiche fianco a fianco
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={clearCompare}
            className="shrink-0 gap-2"
            data-ocid="compare-clear-all"
          >
            <Trash2 size={13} />
            Svuota tutto
          </Button>
        </div>

        {/* Table wrapper: horizontal scroll on mobile */}
        <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6">
          <table
            className="border-collapse"
            style={{ minWidth: `${140 + colCount * 200}px`, width: "100%" }}
          >
            {/* ─── Sticky product header row ─── */}
            <thead className="sticky top-0 z-10">
              <tr>
                {/* Empty label corner */}
                <th className="bg-background pr-6 pb-4 pt-2 w-[140px]" />

                {products.map((p, idx) => (
                  <th
                    key={p.id}
                    className={`bg-background pb-4 pt-2 px-3 align-top ${colClass}`}
                    data-ocid={`compare-col-${p.id}`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.07, duration: 0.35 }}
                      className="bg-card border border-border rounded-xl p-4 relative text-left shadow-sm"
                    >
                      {/* Remove button */}
                      <button
                        type="button"
                        onClick={() => removeFromCompare(p.id)}
                        className="absolute top-2.5 right-2.5 w-6 h-6 flex items-center justify-center rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
                        aria-label={`Rimuovi ${p.name}`}
                        data-ocid={`compare-remove-${p.id}`}
                      >
                        <X size={12} />
                      </button>

                      {/* Product image */}
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full aspect-square object-cover rounded-lg mb-3 bg-muted"
                      />

                      {/* Category badge */}
                      <Badge
                        variant="outline"
                        className="text-xs mb-2 capitalize"
                      >
                        {CATEGORY_LABELS[p.category]}
                      </Badge>

                      {/* Product name */}
                      <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 mb-1">
                        {p.name}
                      </h3>

                      {/* Brand */}
                      <p className="text-muted-foreground text-xs mb-2">
                        {p.brand}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        <Star size={11} className="text-primary fill-primary" />
                        <span className="text-xs font-medium text-foreground">
                          {p.rating}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({p.reviewCount})
                        </span>
                      </div>

                      {/* Best price highlight */}
                      {productBestPrices[idx] === globalBest && (
                        <span className="absolute -top-2 -left-1 inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                          ★ Miglior Prezzo
                        </span>
                      )}
                    </motion.div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* ─── Prezzi per rivenditore ─── */}
              <SectionHeader
                label="Prezzi per Rivenditore"
                colCount={colCount}
              />

              {allRetailerNames.map((retailerName, rIdx) => (
                <tr
                  key={retailerName}
                  className={`border-t border-border ${rIdx % 2 === 0 ? "bg-muted/10" : ""}`}
                >
                  <LabelCell label={retailerName} />
                  {products.map((p, pIdx) => {
                    const retailer = p.retailers.find(
                      (r) => r.name === retailerName,
                    ) as Retailer | undefined;
                    const productMinPrice = productBestPrices[pIdx];
                    const isBest =
                      retailer?.inStock && retailer.price === productMinPrice;

                    return (
                      <td
                        key={p.id}
                        className={`py-3 px-3 text-center align-middle ${
                          isBest
                            ? "bg-primary/8 border-x border-primary/15"
                            : ""
                        }`}
                      >
                        {retailer ? (
                          <div className="flex flex-col items-center gap-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`font-semibold text-base ${
                                  isBest ? "text-primary" : "text-foreground"
                                }`}
                              >
                                €{retailer.price}
                              </span>
                              {isBest && (
                                <span className="inline-flex items-center text-[9px] font-semibold uppercase tracking-wide bg-primary/15 text-primary px-1.5 py-0.5 rounded-full">
                                  Miglior Prezzo
                                </span>
                              )}
                            </div>
                            {retailer.inStock ? (
                              <a
                                href={retailer.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-primary/70 hover:text-primary flex items-center gap-0.5 transition-colors"
                                data-ocid={`compare-retailer-link-${p.id}-${rIdx}`}
                              >
                                Acquista <ExternalLink size={9} />
                              </a>
                            ) : (
                              <span className="text-[11px] text-muted-foreground/50">
                                Non disp.
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground/30 text-sm">
                            —
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* ─── Valutazione ─── */}
              <SectionHeader label="Valutazione" colCount={colCount} />

              <tr className="border-t border-border bg-muted/10">
                <LabelCell label="Voto medio" />
                {products.map((p) => (
                  <td key={p.id} className="py-3 px-3 text-center align-middle">
                    <div className="flex items-center justify-center gap-1.5">
                      <Star size={13} className="text-primary fill-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        {p.rating}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({p.reviewCount})
                      </span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* ─── Specifiche tecniche ─── */}
              <SectionHeader
                label="Caratteristiche Tecniche"
                colCount={colCount}
              />

              {allSpecKeys.map((key, i) => (
                <tr
                  key={key}
                  className={`border-t border-border ${i % 2 === 0 ? "bg-muted/10" : ""}`}
                >
                  <LabelCell label={key} />
                  {products.map((p) => (
                    <td
                      key={p.id}
                      className="py-3 px-3 text-center text-sm text-foreground align-middle"
                    >
                      {p.specs[key] ?? (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}

              {/* ─── Azioni ─── */}
              <SectionHeader label="Azioni" colCount={colCount} />

              {/* Vedi dettagli */}
              <tr className="border-t border-border">
                <LabelCell label="Scheda prodotto" />
                {products.map((p) => (
                  <td key={p.id} className="py-4 px-3 text-center align-middle">
                    <Link to="/products/$id" params={{ id: p.id }}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs gap-1.5"
                        data-ocid={`compare-detail-${p.id}`}
                      >
                        Vedi dettagli
                        <ArrowRight size={12} />
                      </Button>
                    </Link>
                  </td>
                ))}
              </tr>

              {/* Vedi su partner */}
              <tr className="border-t border-border bg-muted/10">
                <LabelCell
                  label="Miglior offerta"
                  sub="Reindirizza al partner"
                />
                {products.map((p) => {
                  const bestRetailer = p.retailers
                    .filter((r) => r.inStock)
                    .sort((a, b) => a.price - b.price)[0] as
                    | Retailer
                    | undefined;
                  return (
                    <td
                      key={p.id}
                      className="py-4 px-3 text-center align-middle"
                    >
                      {bestRetailer ? (
                        <a
                          href={bestRetailer.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full"
                          data-ocid={`compare-buy-${p.id}`}
                        >
                          <Button size="sm" className="w-full text-xs gap-1.5">
                            Vedi su {bestRetailer.name}
                            <ExternalLink size={11} />
                          </Button>
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Non disponibile
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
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
          >
            <Button
              variant="outline"
              className="gap-2"
              data-ocid="compare-browse-more"
            >
              <Plus size={15} />
              Aggiungi altri prodotti al confronto
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}

// ─── Section separator row ────────────────────────────────────────────────────

function SectionHeader({
  label,
  colCount,
}: {
  label: string;
  colCount: number;
}) {
  return (
    <tr className="border-t-2 border-border/60">
      <td colSpan={colCount + 1} className="pt-6 pb-2 pr-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
          {label}
        </span>
      </td>
    </tr>
  );
}

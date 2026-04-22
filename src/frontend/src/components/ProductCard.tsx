import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useCompare } from "../contexts/CompareContext";
import { CATEGORY_LABELS, type Product } from "../types";

interface ProductCardProps {
  product: Product;
  index?: number;
  showCompare?: boolean;
}

export default function ProductCard({
  product,
  index = 0,
  showCompare = true,
}: ProductCardProps) {
  const { addToCompare, isInCompare, isFull } = useCompare();
  const inCompare = isInCompare(product.id);
  const lowestPrice = Math.min(...product.retailers.map((r) => r.price));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative bg-card border border-border rounded-xl overflow-hidden hover-lift"
      data-ocid={`product-card-${product.id}`}
    >
      {/* Image */}
      <Link to="/products/$id" params={{ id: product.id }}>
        <div className="aspect-square overflow-hidden bg-secondary">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Body */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <Badge variant="outline" className="text-xs capitalize shrink-0">
            {CATEGORY_LABELS[product.category]}
          </Badge>
          <span className="text-xs text-muted-foreground truncate">
            {product.brand}
          </span>
        </div>

        <Link to="/products/$id" params={{ id: product.id }}>
          <h3 className="font-medium text-foreground text-sm leading-snug line-clamp-2 hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        {/* Price + rating */}
        <div className="flex items-center justify-between mt-1">
          <div>
            <span className="font-display font-semibold text-foreground text-base">
              da €{lowestPrice}
            </span>
            <span className="text-xs text-muted-foreground ml-1">
              · {product.retailers.length} negozi
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="text-primary">★</span>
            <span>{product.rating}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-1">
          <Link
            to="/products/$id"
            params={{ id: product.id }}
            className="flex-1 flex items-center justify-center gap-1 text-xs py-1.5 border border-border rounded-lg text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-200"
            data-ocid={`product-details-${product.id}`}
          >
            Dettagli <ArrowRight size={12} />
          </Link>
          {showCompare && (
            <button
              type="button"
              onClick={() => !inCompare && !isFull && addToCompare(product.id)}
              disabled={inCompare || isFull}
              className={`flex items-center justify-center gap-1 text-xs px-3 py-1.5 rounded-lg border transition-colors duration-200 ${
                inCompare
                  ? "border-primary text-primary bg-primary/5"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              aria-label={
                inCompare ? "Già nel confronto" : "Aggiungi al confronto"
              }
              data-ocid={`product-compare-${product.id}`}
            >
              {inCompare ? <Check size={12} /> : <Plus size={12} />}
              {inCompare ? "Aggiunto" : "Confronta"}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

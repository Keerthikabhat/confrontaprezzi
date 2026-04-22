import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { CategorySlug } from "../types";

interface CategoryCardProps {
  slug: CategorySlug;
  label: string;
  description: string;
  image: string;
  index?: number;
}

export default function CategoryCard({
  slug,
  label,
  description,
  image,
  index = 0,
}: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
    >
      <Link
        to="/products"
        search={{
          category: slug,
          brand: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          sort: undefined,
          q: undefined,
        }}
        className="group block bg-card rounded-xl overflow-hidden border border-border hover-lift"
        data-ocid={`category-card-${slug}`}
      >
        {/* Image */}
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={label}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
            {label}
          </h3>
          <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
            {description}
          </p>
          <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium">
            Scopri di più{" "}
            <ArrowRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

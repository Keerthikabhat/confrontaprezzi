export interface Retailer {
  name: string;
  price: number;
  url: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: "running-shoes" | "clothing" | "tech";
  brand: string;
  description: string;
  images: string[];
  price: number; // lowest price
  specs: Record<string, string>;
  retailers: Retailer[];
  rating: number;
  reviewCount: number;
  tags: string[];
}

export interface ComparisonItem {
  productId: string;
  addedAt: number;
}

export interface SearchSuggestion {
  id: string;
  label: string;
  type: "product" | "category" | "brand";
  href: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  status: "active" | "draft" | "archived";
  clicks: number;
  conversions: number;
  createdAt: string;
}

export interface AnalyticsData {
  totalClicks: number;
  totalConversions: number;
  conversionRate: number;
  topProducts: { productId: string; name: string; clicks: number }[];
  clicksByDay: { date: string; clicks: number }[];
  revenueByCategory: { category: string; revenue: number }[];
}

export type CategorySlug = "running-shoes" | "clothing" | "tech";

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  "running-shoes": "Scarpe da Corsa",
  clothing: "Abbigliamento",
  tech: "Tecnologia",
};

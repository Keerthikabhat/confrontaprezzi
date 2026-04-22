import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";
import { CompareProvider } from "./contexts/CompareContext";
import { SearchProvider } from "./contexts/SearchContext";
import { rootRoute } from "./routes/__root";
import type { CategorySlug } from "./types";

const HomePage = lazy(() => import("./routes/index"));
const ProductsPage = lazy(() => import("./routes/products"));
const ProductDetailPage = lazy(() => import("./routes/products.$id"));
const ComparePage = lazy(() => import("./routes/compare"));
const SearchPage = lazy(() => import("./routes/search"));
const AdminPage = lazy(() => import("./routes/admin"));

const LoadingFallback = () => (
  <div className="container mx-auto px-6 py-10 space-y-4">
    <Skeleton className="h-10 w-64" />
    <Skeleton className="h-64 w-full rounded-xl" />
    <div className="grid grid-cols-3 gap-4">
      <Skeleton className="h-48 rounded-xl" />
      <Skeleton className="h-48 rounded-xl" />
      <Skeleton className="h-48 rounded-xl" />
    </div>
  </div>
);

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <HomePage />
    </Suspense>
  ),
});

export type SortOption = "price-asc" | "price-desc" | "popular" | "name";

export type ProductsSearch = {
  category?: CategorySlug;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
  q?: string;
};

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  validateSearch: (s: Record<string, unknown>): ProductsSearch => ({
    category: (s.category as CategorySlug | undefined) ?? undefined,
    brand: (s.brand as string | undefined) ?? undefined,
    minPrice: (s.minPrice as number | undefined) ?? undefined,
    maxPrice: (s.maxPrice as number | undefined) ?? undefined,
    sort: (s.sort as SortOption | undefined) ?? undefined,
    q: (s.q as string | undefined) ?? undefined,
  }),
  component: () => {
    const { category, brand, minPrice, maxPrice, sort, q } =
      productsRoute.useSearch();
    return (
      <Suspense fallback={<LoadingFallback />}>
        <ProductsPage
          category={category}
          brand={brand}
          minPrice={minPrice}
          maxPrice={maxPrice}
          sort={sort}
          q={q}
        />
      </Suspense>
    );
  },
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$id",
  component: () => {
    const { id } = productDetailRoute.useParams();
    return (
      <Suspense fallback={<LoadingFallback />}>
        <ProductDetailPage id={id} />
      </Suspense>
    );
  },
});

const compareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/compare",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <ComparePage />
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  validateSearch: (s: Record<string, unknown>) => ({
    q: (s.q as string | undefined) ?? "",
    category: (s.category as CategorySlug | undefined) ?? undefined,
  }),
  component: () => {
    const { q, category } = searchRoute.useSearch();
    return (
      <Suspense fallback={<LoadingFallback />}>
        <SearchPage q={q} category={category} />
      </Suspense>
    );
  },
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <AdminPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailRoute,
  compareRoute,
  searchRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <CompareProvider>
        <SearchProvider>
          <RouterProvider router={router} />
        </SearchProvider>
      </CompareProvider>
    </ThemeProvider>
  );
}

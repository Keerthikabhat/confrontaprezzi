import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Edit,
  Layers,
  Moon,
  Package,
  PlugZap,
  Settings,
  Sun,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { mockProducts } from "../data/mockProducts";
import { CATEGORY_LABELS } from "../types";

// ── Mock analytics data ──────────────────────────────────────────
const analyticsCards = [
  {
    label: "Prodotti Totali",
    value: "48",
    change: "+4",
    changeLabel: "+9%",
    icon: Package,
    positive: true,
  },
  {
    label: "Click Totali",
    value: "24.891",
    change: "+2.341",
    changeLabel: "+10%",
    icon: Activity,
    positive: true,
  },
  {
    label: "Confronti Attivi",
    value: "1.204",
    change: "+87",
    changeLabel: "+8%",
    icon: Layers,
    positive: true,
  },
  {
    label: "Integrazioni Attive",
    value: "3",
    change: "-1",
    changeLabel: "-25%",
    icon: PlugZap,
    positive: false,
  },
];

// ── Last 7 days click data ────────────────────────────────────────
const last7DaysData = [
  {
    day: "Lun",
    "Scarpe da Corsa": 820,
    Abbigliamento: 540,
    Tecnologia: 680,
  },
  {
    day: "Mar",
    "Scarpe da Corsa": 960,
    Abbigliamento: 420,
    Tecnologia: 750,
  },
  {
    day: "Mer",
    "Scarpe da Corsa": 740,
    Abbigliamento: 610,
    Tecnologia: 920,
  },
  {
    day: "Gio",
    "Scarpe da Corsa": 1100,
    Abbigliamento: 490,
    Tecnologia: 840,
  },
  {
    day: "Ven",
    "Scarpe da Corsa": 980,
    Abbigliamento: 720,
    Tecnologia: 1050,
  },
  {
    day: "Sab",
    "Scarpe da Corsa": 1240,
    Abbigliamento: 880,
    Tecnologia: 1120,
  },
  {
    day: "Dom",
    "Scarpe da Corsa": 860,
    Abbigliamento: 650,
    Tecnologia: 930,
  },
];

// ── API Integrations ──────────────────────────────────────────────
const integrations = [
  {
    name: "Awin",
    status: "active" as const,
    lastSync: "2 min fa",
    products: 18400,
  },
  {
    name: "Amazon.it",
    status: "active" as const,
    lastSync: "5 min fa",
    products: 9200,
  },
  {
    name: "Zalando",
    status: "active" as const,
    lastSync: "12 min fa",
    products: 6800,
  },
  {
    name: "Nike.com",
    status: "pending" as const,
    lastSync: "In attesa",
    products: 0,
  },
  {
    name: "Adidas.it",
    status: "inactive" as const,
    lastSync: "3 giorni fa",
    products: 0,
  },
];

const STATUS_DOT: Record<
  "active" | "pending" | "inactive",
  { color: string; label: string; badge: string }
> = {
  active: {
    color: "bg-primary/70",
    label: "Attivo",
    badge: "bg-primary/10 text-primary",
  },
  pending: {
    color: "bg-accent/70",
    label: "In attesa",
    badge: "bg-accent/20 text-accent-foreground",
  },
  inactive: {
    color: "bg-muted-foreground/30",
    label: "Inattivo",
    badge: "bg-secondary text-muted-foreground",
  },
};

// ── Product table data ────────────────────────────────────────────
const tableProducts = mockProducts.map((p, i) => ({
  ...p,
  status: i % 5 === 4 ? ("inactive" as const) : ("active" as const),
  retailerCount: p.retailers.length,
}));

const ITEMS_PER_PAGE = 6;

type AdminTab = "overview" | "products" | "integrations";

// ── Theme Toggle ──────────────────────────────────────────────────
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-200"
      aria-label={isDark ? "Modalità chiara" : "Modalità scura"}
      data-ocid="admin-theme-toggle"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

// ── Custom Recharts Tooltip ───────────────────────────────────────
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-elevated text-sm">
      <p className="font-medium text-foreground mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: entry.color }}
          />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium text-foreground tabular-nums">
            {entry.value.toLocaleString("it-IT")}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = tableProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      CATEGORY_LABELS[p.category].toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Admin Header */}
      <div className="bg-card border-b border-border shadow-subtle sticky top-16 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-foreground leading-tight">
              Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Gestione piattaforma
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className="text-xs text-muted-foreground hidden sm:flex"
            >
              Modalità Demo
            </Badge>
            <ThemeToggle />
          </div>
        </div>

        {/* Tabs */}
        <div className="container mx-auto px-6 pb-0">
          <div className="flex gap-0 border-b border-transparent -mb-px">
            {(
              [
                { key: "overview", label: "Panoramica" },
                { key: "products", label: "Prodotti" },
                { key: "integrations", label: "Integrazioni" },
              ] as { key: AdminTab; label: string }[]
            ).map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeTab === tab.key
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`admin-tab-${tab.key}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* ── OVERVIEW TAB ─────────────────────────── */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* KPI Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {analyticsCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card border border-border rounded-xl p-5 shadow-subtle"
                  data-ocid={`kpi-${card.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <card.icon size={17} className="text-primary" />
                    </div>
                    <span
                      className={`text-xs font-medium flex items-center gap-0.5 ${
                        card.positive ? "text-primary" : "text-destructive"
                      }`}
                    >
                      {card.positive ? (
                        <ArrowUpRight size={12} />
                      ) : (
                        <ArrowDownRight size={12} />
                      )}
                      {card.changeLabel}
                    </span>
                  </div>
                  <p className="font-display text-3xl font-semibold text-foreground mb-1 tabular-nums">
                    {card.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    {card.change} vs. scorsa settimana
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Performance Chart */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    Click per Categoria
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ultimi 7 giorni
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs text-muted-foreground"
                >
                  Apr 6–12, 2026
                </Badge>
              </div>
              <div className="h-64" data-ocid="chart-clicks-category">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={last7DaysData}
                    barSize={10}
                    barCategoryGap="30%"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(var(--border))"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="day"
                      tick={{
                        fontSize: 11,
                        fill: "oklch(var(--muted-foreground))",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 11,
                        fill: "oklch(var(--muted-foreground))",
                      }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="Scarpe da Corsa"
                      fill="oklch(0.58 0.12 30)"
                      radius={[3, 3, 0, 0]}
                    />
                    <Bar
                      dataKey="Abbigliamento"
                      fill="oklch(0.65 0.08 180)"
                      radius={[3, 3, 0, 0]}
                    />
                    <Bar
                      dataKey="Tecnologia"
                      fill="oklch(0.72 0.1 85)"
                      radius={[3, 3, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="flex items-center gap-5 mt-4 flex-wrap">
                {[
                  { label: "Scarpe da Corsa", color: "oklch(0.58 0.12 30)" },
                  { label: "Abbigliamento", color: "oklch(0.65 0.08 180)" },
                  { label: "Tecnologia", color: "oklch(0.72 0.1 85)" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ background: item.color }}
                    />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── PRODUCTS TAB ─────────────────────────── */}
        {activeTab === "products" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* Search bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="relative max-w-sm w-full">
                <Input
                  placeholder="Cerca prodotti, brand, categorie…"
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-4 bg-card border-border"
                  data-ocid="admin-product-search"
                />
              </div>
              <Button size="sm" disabled data-ocid="admin-add-product">
                + Nuovo prodotto
              </Button>
            </div>

            {/* Table */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                        ID
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Nome
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                        Categoria
                      </th>
                      <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                        Prezzo Min.
                      </th>
                      <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground hidden lg:table-cell whitespace-nowrap">
                        # Rivenditori
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Stato
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Azioni
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {paginated.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center">
                          <p className="text-muted-foreground text-sm">
                            Nessun prodotto trovato
                          </p>
                        </td>
                      </tr>
                    ) : (
                      paginated.map((p) => (
                        <tr
                          key={p.id}
                          className="hover:bg-muted/20 transition-colors duration-150"
                          data-ocid={`admin-product-row-${p.id}`}
                        >
                          <td className="px-5 py-3">
                            <span className="font-mono text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                              {p.id.slice(0, 6)}…
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="w-9 h-9 rounded-lg object-cover bg-secondary shrink-0 hidden sm:block"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-foreground truncate max-w-[160px]">
                                  {p.name}
                                </p>
                                <p className="text-xs text-muted-foreground truncate">
                                  {p.brand}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden md:table-cell">
                            <Badge variant="outline" className="text-xs">
                              {CATEGORY_LABELS[p.category]}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-medium text-foreground tabular-nums">
                            €{p.price}
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-muted-foreground tabular-nums hidden lg:table-cell">
                            {p.retailerCount}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                p.status === "active"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-secondary text-muted-foreground"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  p.status === "active"
                                    ? "bg-primary/70"
                                    : "bg-muted-foreground/50"
                                }`}
                              />
                              {p.status === "active" ? "Attivo" : "Inattivo"}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                disabled
                                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed"
                                aria-label="Modifica"
                                data-ocid={`admin-edit-${p.id}`}
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                type="button"
                                disabled
                                className="p-1.5 text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/10 disabled:opacity-40 disabled:cursor-not-allowed"
                                aria-label="Elimina"
                                data-ocid={`admin-delete-${p.id}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-muted/20">
                <p className="text-xs text-muted-foreground">
                  {filtered.length} prodotti · pagina {page} di {totalPages}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Pagina precedente"
                    data-ocid="admin-pagination-prev"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setPage(n)}
                        className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${
                          n === page
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                        }`}
                        data-ocid={`admin-pagination-${n}`}
                      >
                        {n}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Pagina successiva"
                    data-ocid="admin-pagination-next"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── INTEGRATIONS TAB ─────────────────────── */}
        {activeTab === "integrations" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Integrazioni API
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Stato connessioni partner e feed dati
                </p>
              </div>
              <div className="divide-y divide-border">
                {integrations.map((intg, i) => {
                  const dot = STATUS_DOT[intg.status];
                  return (
                    <motion.div
                      key={intg.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-muted/20 transition-colors duration-150"
                      data-ocid={`integration-row-${intg.name.toLowerCase().replace(/\./g, "-")}`}
                    >
                      {/* Integration name */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                          <PlugZap
                            size={16}
                            className="text-muted-foreground"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {intg.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Ultimo sync: {intg.lastSync}
                          </p>
                        </div>
                      </div>

                      {/* Products count */}
                      <div className="hidden md:block text-right shrink-0">
                        <p className="text-sm font-medium text-foreground tabular-nums">
                          {intg.products > 0
                            ? intg.products.toLocaleString("it-IT")
                            : "—"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          prodotti
                        </p>
                      </div>

                      {/* Status badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${dot.badge}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${dot.color}`}
                        />
                        {dot.label}
                      </span>

                      {/* Action */}
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="shrink-0 text-xs"
                        data-ocid={`integration-config-${intg.name.toLowerCase().replace(/\./g, "-")}`}
                      >
                        <Settings size={13} className="mr-1" />
                        Configura
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Summary cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  label: "Connessioni attive",
                  value: "3",
                  sub: "di 5 configurate",
                },
                {
                  label: "Prodotti sincronizzati",
                  value: "34.400",
                  sub: "Totale feed attivi",
                },
                {
                  label: "Prossima sincronizzazione",
                  value: "02:00",
                  sub: "Aggiornamento notturno",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.3 }}
                  className="bg-card border border-border rounded-xl p-5 shadow-subtle"
                >
                  <p className="font-display text-3xl font-semibold text-foreground tabular-nums mb-1">
                    {item.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    {item.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Performance chart (integrations view) */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-5">
                Click settimanali per categoria
              </h2>
              <div className="h-56" data-ocid="chart-integrations-weekly">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={last7DaysData} barSize={10}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(var(--border))"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="day"
                      tick={{
                        fontSize: 11,
                        fill: "oklch(var(--muted-foreground))",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 11,
                        fill: "oklch(var(--muted-foreground))",
                      }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="Scarpe da Corsa"
                      fill="oklch(0.58 0.12 30)"
                      radius={[3, 3, 0, 0]}
                    />
                    <Bar
                      dataKey="Abbigliamento"
                      fill="oklch(0.65 0.08 180)"
                      radius={[3, 3, 0, 0]}
                    />
                    <Bar
                      dataKey="Tecnologia"
                      fill="oklch(0.72 0.1 85)"
                      radius={[3, 3, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* Fallback loading skeleton */}
        {!activeTab && (
          <div className="space-y-4">
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        )}
      </div>
    </div>
  );
}

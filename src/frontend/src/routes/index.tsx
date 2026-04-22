import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Scale,
  Search,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useCompare } from "../contexts/CompareContext";
import { categories, mockProducts } from "../data/mockProducts";

// ── Data ──────────────────────────────────────────────────────────────────────

const trending = mockProducts.slice(0, 6);
const comparisonPreview = mockProducts.slice(0, 3);

const partnerLogos = [
  { name: "Awin", tagline: "Affiliate Network Partner" },
  { name: "Zalando", tagline: "Official Integration" },
  { name: "Amazon.it", tagline: "Price Data Partner" },
  { name: "Nike.com", tagline: "Official Partner" },
];

const trustStats = [
  { value: "50+", label: "Rivenditori Partner" },
  { value: "2.000+", label: "Prodotti Confrontati" },
  { value: "€45k+", label: "Risparmio Generato" },
  { value: "98%", label: "Clienti Soddisfatti" },
];

// ── Section wrapper for entrance animation ────────────────────────────────────

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionHeading({
  title,
  subtitle,
  center = true,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base max-w-md mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { compareIds } = useCompare();

  return (
    <div className="flex flex-col">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-background min-h-[82vh] flex flex-col items-center justify-center py-24 px-6 text-center overflow-hidden">
        {/* Decorative background blob */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-[700px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-xs tracking-widest uppercase text-muted-foreground mb-6 font-medium"
          >
            Piattaforma di confronto prezzi italiana
          </motion.p>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight mb-6">
            Scopri. <span className="text-primary italic">Confronta.</span>
            <br />
            Scegli Meglio.
          </h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto leading-relaxed"
          >
            Il tuo assistente d'acquisto curato. Confrontiamo i prezzi dei
            migliori rivenditori per aiutarti a fare la scelta giusta — senza
            compromessi.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="max-w-xl mx-auto mb-8"
          >
            <SearchBar
              placeholder="Cerca scarpe, abbigliamento, tech…"
              size="hero"
            />
          </motion.div>

          {/* Category pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/products"
                search={{
                  category: c.slug,
                  brand: undefined,
                  minPrice: undefined,
                  maxPrice: undefined,
                  sort: undefined,
                  q: undefined,
                }}
                className="px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-200 border border-border"
                data-ocid={`hero-cat-pill-${c.slug}`}
              >
                {c.label}
              </Link>
            ))}
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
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
                size="lg"
                className="gap-2 font-medium text-base px-8"
                data-ocid="hero-cta"
              >
                Esplora i Prodotti <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Trust stats strip ─────────────────────────────────────────────── */}
      <Section className="bg-card border-y border-border py-10 px-6">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {trustStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="text-center min-w-[110px]"
              >
                <p className="font-display text-3xl font-semibold text-primary">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-xs mt-1 tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Featured categories ───────────────────────────────────────────── */}
      <Section className="bg-muted/30 py-24 px-6">
        <div className="container mx-auto">
          <SectionHeading
            title="Categorie in Evidenza"
            subtitle="Sfoglia la nostra selezione curata di prodotti tecnici premium"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                slug={cat.slug}
                label={cat.label}
                description={cat.description}
                image={cat.image}
                index={i}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* ── Trending products carousel ────────────────────────────────────── */}
      <Section className="bg-background py-24 px-6">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={20} className="text-primary" />
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Questa settimana
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                Prodotti in Tendenza
              </h2>
            </div>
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
              className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              data-ocid="trending-view-all"
            >
              Vedi tutti <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>

          <Carousel
            opts={{ align: "start", loop: false }}
            className="w-full"
            data-ocid="trending-carousel"
          >
            <CarouselContent className="-ml-4">
              {trending.map((product, i) => (
                <CarouselItem
                  key={product.id}
                  className="pl-4 basis-4/5 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <ProductCard product={product} index={i} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 bg-card border-border shadow-subtle" />
            <CarouselNext className="-right-4 bg-card border-border shadow-subtle" />
          </Carousel>

          <div className="mt-8 text-center md:hidden">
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
              <Button variant="outline" data-ocid="trending-view-all-mobile">
                Tutti i prodotti <ArrowRight size={14} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Comparison highlight ──────────────────────────────────────────── */}
      <Section className="bg-muted/30 py-24 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest mb-4">
                <Scale size={14} />
                Funzionalità core
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Confronta Fianco a Fianco
              </h2>
              <p className="text-muted-foreground text-base max-w-md mx-auto leading-relaxed">
                Metti a confronto fino a 5 prodotti, prezzi e specifiche in una
                sola schermata. Nessuna tab aperta in più.
              </p>
            </div>

            {/* Mini comparison table preview */}
            <div className="bg-card rounded-2xl border border-border shadow-elevated overflow-hidden mb-8">
              {/* Header row */}
              <div className="grid grid-cols-4 bg-muted/50 border-b border-border">
                <div className="p-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Prodotto
                </div>
                {comparisonPreview.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 text-center border-l border-border first:border-l-0"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded-lg mx-auto mb-2"
                    />
                    <p className="text-xs font-medium text-foreground line-clamp-2 leading-snug">
                      {p.name}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price row */}
              <div className="grid grid-cols-4 border-b border-border hover:bg-secondary/30 transition-colors duration-150">
                <div className="p-4 text-sm text-muted-foreground flex items-center gap-1.5">
                  Prezzo min
                </div>
                {comparisonPreview.map((p, i) => (
                  <div
                    key={p.id}
                    className={`p-4 text-center border-l border-border ${i === 0 ? "bg-primary/5" : ""}`}
                  >
                    <span
                      className={`font-display font-semibold text-base ${i === 0 ? "text-primary" : "text-foreground"}`}
                    >
                      €{p.price}
                    </span>
                    {i === 0 && (
                      <span className="block text-xs text-primary mt-0.5 font-medium">
                        ★ Migliore
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Rating row */}
              <div className="grid grid-cols-4 border-b border-border hover:bg-secondary/30 transition-colors duration-150">
                <div className="p-4 text-sm text-muted-foreground">Rating</div>
                {comparisonPreview.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 text-center border-l border-border text-sm font-medium text-foreground"
                  >
                    ★ {p.rating}
                    <span className="block text-xs text-muted-foreground font-normal">
                      ({p.reviewCount})
                    </span>
                  </div>
                ))}
              </div>

              {/* Retailers row */}
              <div className="grid grid-cols-4 hover:bg-secondary/30 transition-colors duration-150">
                <div className="p-4 text-sm text-muted-foreground">Negozi</div>
                {comparisonPreview.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 text-center border-l border-border text-sm text-foreground"
                  >
                    {p.retailers.length} partner
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Link to="/compare">
                <Button
                  size="lg"
                  className="gap-2 font-medium"
                  data-ocid="comparison-cta"
                >
                  <Scale size={18} />
                  Prova il Confronto
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── How it works ──────────────────────────────────────────────────── */}
      <Section className="bg-background py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading
            title="Come Funziona"
            subtitle="Tre passi per trovare il prodotto giusto al prezzo migliore"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search size={24} className="text-primary" />,
                step: "01",
                title: "Cerca",
                desc: "Digita il prodotto che cerchi o sfoglia le categorie curate.",
              },
              {
                icon: <Scale size={24} className="text-primary" />,
                step: "02",
                title: "Confronta",
                desc: "Aggiungi fino a 5 prodotti e confronta prezzi, specifiche e recensioni.",
              },
              {
                icon: <Zap size={24} className="text-primary" />,
                step: "03",
                title: "Acquista",
                desc: "Clicca sul rivenditore migliore e completa l'acquisto in pochi secondi.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.45 }}
                className="relative flex flex-col items-center text-center p-6 rounded-xl border border-border bg-card hover-lift"
                data-ocid={`how-it-works-step-${i + 1}`}
              >
                <span className="font-display text-5xl font-semibold text-muted/50 absolute top-4 right-5 leading-none select-none">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Partner trust section ─────────────────────────────────────────── */}
      <Section className="bg-muted/30 py-16 px-6 border-t border-border">
        <div className="container mx-auto">
          <div className="flex items-center justify-center gap-2 mb-8">
            <ShieldCheck size={16} className="text-muted-foreground" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
              Partner ufficiali
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {partnerLogos.map((partner, i) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex flex-col items-center gap-1 text-center"
                data-ocid={`partner-${partner.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              >
                <span className="font-display text-lg font-semibold text-foreground/60 hover:text-foreground transition-colors duration-200">
                  {partner.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {partner.tagline}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Floating compare bar ──────────────────────────────────────────── */}
      {compareIds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-foreground text-background px-6 py-3 rounded-xl shadow-elevated flex items-center gap-4"
          data-ocid="compare-float-bar"
        >
          <span className="text-sm font-medium">
            {compareIds.length} prodott{compareIds.length === 1 ? "o" : "i"} nel
            confronto
          </span>
          <Link to="/compare">
            <Button size="sm" variant="secondary" data-ocid="compare-float-cta">
              Confronta ora <ArrowRight size={14} className="ml-1" />
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}

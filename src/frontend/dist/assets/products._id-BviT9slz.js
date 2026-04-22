import { c as createLucideIcon, r as reactExports, u as useCompare, o as getProductById, j as jsxRuntimeExports, L as Link, p as getProductsByCategory, B as Badge, n as Skeleton } from "./index-CiFLg7hH.js";
import { B as Button } from "./button-4wTfZsBu.js";
import { C as CATEGORY_LABELS, m as motion } from "./types-CnRI_R4d.js";
import { C as ChevronRight } from "./chevron-right-BXFf3HXf.js";
import { S as Star } from "./star-B6xstML7.js";
import { E as ExternalLink } from "./external-link-B5lqfa-U.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }]
];
const CircleMinus = createLucideIcon("circle-minus", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza"
    }
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
];
const Medal = createLucideIcon("medal", __iconNode);
function ProductDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-10 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] rounded-2xl w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-lg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-lg" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-lg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-lg" })
        ] })
      ] })
    ] })
  ] });
}
function ProductDetailPage({ id }) {
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [activeImage, setActiveImage] = reactExports.useState(0);
  const { addToCompare, removeFromCompare, isInCompare, isFull, compareIds } = useCompare();
  reactExports.useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 350);
    return () => clearTimeout(t);
  }, []);
  reactExports.useEffect(() => {
    setActiveImage(0);
  }, []);
  const product = getProductById(id);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductDetailSkeleton, {});
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 py-24 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "text-muted-foreground", size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground mb-3", children: "Prodotto non trovato" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Il prodotto che cerchi non è disponibile o è stato rimosso dal catalogo." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          search: {
            category: void 0,
            brand: void 0,
            minPrice: void 0,
            maxPrice: void 0,
            sort: void 0,
            q: void 0
          },
          "data-ocid": "not-found-back-link",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "default", children: "← Torna ai prodotti" })
        }
      )
    ] }) });
  }
  const similar = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);
  const sortedRetailers = [...product.retailers].sort(
    (a, b) => a.price - b.price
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-1.5 text-sm text-muted-foreground",
        "aria-label": "breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-foreground transition-colors duration-200",
              children: "Home"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              search: {
                category: void 0,
                brand: void 0,
                minPrice: void 0,
                maxPrice: void 0,
                sort: void 0,
                q: void 0
              },
              className: "hover:text-foreground transition-colors duration-200",
              children: "Prodotti"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              search: {
                category: product.category,
                brand: void 0,
                minPrice: void 0,
                maxPrice: void 0,
                sort: void 0,
                q: void 0
              },
              className: "hover:text-foreground transition-colors duration-200",
              children: CATEGORY_LABELS[product.category]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[200px]", children: product.name })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1fr_1.05fr] gap-12 mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -24 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5 },
            className: "flex flex-col",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary shadow-elevated mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.img,
                  {
                    src: product.images[activeImage],
                    alt: `${product.name} – immagine ${activeImage + 1}`,
                    className: "w-full h-full object-cover",
                    initial: { opacity: 0, scale: 1.03 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.35 }
                  },
                  activeImage
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-3 right-3 bg-foreground/60 text-background text-xs px-2.5 py-1 rounded-full backdrop-blur-sm", children: [
                  activeImage + 1,
                  " / ",
                  product.images.length
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "aria-label": "Galleria immagini", children: product.images.map((img, imgIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveImage(imgIdx),
                  "aria-label": `Immagine ${imgIdx + 1}`,
                  "aria-pressed": activeImage === imgIdx,
                  className: `relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${activeImage === imgIdx ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/50"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: img,
                      alt: "",
                      className: "w-full h-full object-cover"
                    }
                  )
                },
                img
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 24 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5, delay: 0.1 },
            className: "flex flex-col",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "self-start mb-4 text-xs tracking-wide",
                  children: CATEGORY_LABELS[product.category]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-2", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground font-medium mb-4 tracking-wide uppercase text-xs", children: product.brand }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-0.5",
                    "aria-label": `Valutazione: ${product.rating} su 5`,
                    children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        size: 15,
                        className: s <= Math.round(product.rating) ? "text-primary fill-primary" : "text-muted-foreground/40"
                      },
                      s
                    ))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: product.rating }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                  "· ",
                  product.reviewCount.toLocaleString("it-IT"),
                  " recensioni"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-3xl font-bold text-foreground", children: [
                  "da €",
                  product.price
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                  "presso ",
                  product.retailers.length,
                  " rivenditori"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-6 border-t border-border pt-5", children: product.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/40 border border-border rounded-xl p-5 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4", children: "Specifiche chiave" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "grid grid-cols-2 gap-x-6 gap-y-3", children: Object.entries(product.specs).map(([key, val]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-xs text-muted-foreground mb-0.5", children: key }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-sm font-semibold text-foreground truncate", children: val })
                ] }, key)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-7", children: product.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full border border-border",
                  children: [
                    "#",
                    tag
                  ]
                },
                tag
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: handleCompareToggle,
                    variant: inCompare ? "default" : "outline",
                    disabled: compareDisabled,
                    className: "flex-1 min-w-[180px] gap-2",
                    "data-ocid": "product-compare-toggle",
                    "aria-label": inCompare ? "Rimuovi dal confronto" : compareDisabled ? "Limite confronto raggiunto" : "Aggiungi al confronto",
                    children: inCompare ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleMinus, { size: 15 }),
                      "Rimuovi dal confronto"
                    ] }) : compareDisabled ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 15 }),
                      "Limite raggiunto (",
                      compareIds.length,
                      "/5)"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 15 }),
                      "Aggiungi al confronto"
                    ] })
                  }
                ),
                compareIds.length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/compare", className: "flex-1 min-w-[120px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "default",
                    className: "w-full gap-2",
                    "data-ocid": "product-go-compare",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15 }),
                      "Confronta (",
                      compareIds.length,
                      ")"
                    ]
                  }
                ) })
              ] }),
              compareDisabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                "Hai raggiunto il limite massimo di 5 prodotti nel confronto.",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/compare", className: "text-primary hover:underline", children: "Gestisci confronto →" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground", children: "Confronto Prezzi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                sortedRetailers.length,
                " rivenditori disponibili"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border overflow-hidden shadow-subtle", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_auto_auto] gap-4 bg-secondary/60 px-6 py-3 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Rivenditore" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground text-right", children: "Prezzo" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground text-center", children: "Disponibilità" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground text-right", children: "Azione" })
              ] }),
              sortedRetailers.map((r, i) => {
                const isBest = r.price === bestPrice;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-6 py-4 transition-colors duration-200 ${isBest ? "bg-primary/8 border-l-4 border-l-primary" : i % 2 === 1 ? "bg-card" : "bg-background"} ${i < sortedRetailers.length - 1 ? "border-b border-border" : ""}`,
                    "data-ocid": `price-row-${r.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${isBest ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`,
                            children: r.name.charAt(0).toUpperCase()
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm truncate", children: r.name }),
                          isBest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { size: 11, className: "text-primary" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-semibold", children: "Miglior Prezzo" })
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `font-display font-bold text-xl ${isBest ? "text-primary" : "text-foreground"}`,
                          children: [
                            "€",
                            r.price
                          ]
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: r.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 11 }),
                        "Disponibile"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full border border-border", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 11 }),
                        "Esaurito"
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: r.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: r.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "data-ocid": `retailer-cta-${r.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
                          className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${isBest ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle" : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"}`,
                          children: [
                            "Vedi su sito partner",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 11 })
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 py-2 text-xs text-muted-foreground", children: "—" }) })
                    ]
                  },
                  r.name
                );
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-3 text-center", children: "I prezzi sono aggiornati periodicamente. Verifica sempre il prezzo finale sul sito del partner prima di acquistare." })
          ]
        }
      ),
      similar.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground", children: "Prodotti Simili" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: {
                    category: product.category,
                    brand: void 0,
                    minPrice: void 0,
                    maxPrice: void 0,
                    sort: void 0,
                    q: void 0
                  },
                  className: "text-sm text-primary hover:underline font-medium",
                  children: "Vedi tutti →"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: similar.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.08, duration: 0.4 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/products/$id",
                    params: { id: p.id },
                    className: "group block bg-card border border-border rounded-2xl overflow-hidden hover-lift",
                    "data-ocid": `similar-product-${p.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-square overflow-hidden bg-secondary relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: p.images[0],
                            alt: p.name,
                            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 right-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "secondary",
                            className: "text-xs shadow-subtle",
                            children: CATEGORY_LABELS[p.category]
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: p.brand }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm leading-snug line-clamp-2 mb-2", children: p.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground", children: [
                            "da €",
                            p.price
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Star,
                              {
                                size: 11,
                                className: "text-primary fill-primary"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: p.rating })
                          ] })
                        ] })
                      ] })
                    ]
                  }
                )
              },
              p.id
            )) })
          ]
        }
      )
    ] })
  ] });
}
export {
  ProductDetailPage as default
};

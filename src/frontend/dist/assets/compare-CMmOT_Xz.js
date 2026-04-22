import { c as createLucideIcon, u as useCompare, o as getProductById, j as jsxRuntimeExports, X, B as Badge, L as Link } from "./index-CiFLg7hH.js";
import { B as Button } from "./button-4wTfZsBu.js";
import { m as motion, C as CATEGORY_LABELS } from "./types-CnRI_R4d.js";
import { T as Trash2 } from "./trash-2-CSbkcERB.js";
import { S as Star } from "./star-B6xstML7.js";
import { E as ExternalLink } from "./external-link-B5lqfa-U.js";
import { A as ArrowRight } from "./arrow-right-D0emMQtQ.js";
import { P as Plus } from "./plus-CitDeO6I.js";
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
      d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
      key: "e7tb2h"
    }
  ],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }],
  ["circle", { cx: "18.5", cy: "15.5", r: "2.5", key: "b5zd12" }],
  ["path", { d: "M20.27 17.27 22 19", key: "1l4muz" }]
];
const PackageSearch = createLucideIcon("package-search", __iconNode);
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-32 px-6 text-center",
      "data-ocid": "compare-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.85 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
            className: "mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PackageSearch, { size: 40, className: "text-muted-foreground/50" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-semibold text-foreground mb-3", children: "Nessun prodotto selezionato" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xs mx-auto leading-relaxed", children: "Aggiungi fino a 5 prodotti alla lista di confronto per analizzare prezzi e caratteristiche." })
            ]
          }
        ),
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
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "gap-2", "data-ocid": "compare-empty-cta", children: [
              "Sfoglia i prodotti",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15 })
            ] })
          }
        )
      ]
    }
  );
}
function CompareTopBar({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto flex items-center justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: count }),
      " prodott",
      count === 1 ? "o" : "i",
      " in confronto",
      count < 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/60", children: [
        " ",
        "· puoi aggiungerne ancora ",
        5 - count
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
        className: "inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline underline-offset-4",
        "data-ocid": "compare-add-more",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
          "Aggiungi prodotti"
        ]
      }
    )
  ] }) });
}
function LabelCell({ label, sub }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3.5 pr-6 text-sm text-muted-foreground whitespace-nowrap align-middle min-w-[140px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground/80", children: label }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs text-muted-foreground/60 mt-0.5", children: sub })
  ] });
}
function getBestRetailerPrices(products) {
  const productBestPrices = products.map(
    (p) => Math.min(...p.retailers.map((r) => r.price))
  );
  const globalBest = Math.min(...productBestPrices);
  return { productBestPrices, globalBest };
}
function ComparePage() {
  const { compareIds, removeFromCompare, clearCompare } = useCompare();
  const products = compareIds.map((id) => getProductById(id)).filter(Boolean);
  if (products.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {});
  const allSpecKeys = Array.from(
    new Set(products.flatMap((p) => Object.keys(p.specs)))
  );
  const { productBestPrices, globalBest } = getBestRetailerPrices(products);
  const allRetailerNames = Array.from(
    new Set(products.flatMap((p) => p.retailers.map((r) => r.name)))
  );
  const colCount = products.length;
  const colClass = colCount <= 2 ? "min-w-[220px]" : "min-w-[180px]";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CompareTopBar, { count: products.length }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-8 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-semibold text-foreground mb-1", children: "Confronto Prodotti" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Analizza prezzi e caratteristiche fianco a fianco" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: clearCompare,
            className: "shrink-0 gap-2",
            "data-ocid": "compare-clear-all",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 }),
              "Svuota tutto"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "border-collapse",
          style: { minWidth: `${140 + colCount * 200}px`, width: "100%" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "bg-background pr-6 pb-4 pt-2 w-[140px]" }),
              products.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: `bg-background pb-4 pt-2 px-3 align-top ${colClass}`,
                  "data-ocid": `compare-col-${p.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -8 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: idx * 0.07, duration: 0.35 },
                      className: "bg-card border border-border rounded-xl p-4 relative text-left shadow-sm",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => removeFromCompare(p.id),
                            className: "absolute top-2.5 right-2.5 w-6 h-6 flex items-center justify-center rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors",
                            "aria-label": `Rimuovi ${p.name}`,
                            "data-ocid": `compare-remove-${p.id}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: p.images[0],
                            alt: p.name,
                            className: "w-full aspect-square object-cover rounded-lg mb-3 bg-muted"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-xs mb-2 capitalize",
                            children: CATEGORY_LABELS[p.category]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 mb-1", children: p.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-2", children: p.brand }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 11, className: "text-primary fill-primary" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: p.rating }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                            "(",
                            p.reviewCount,
                            ")"
                          ] })
                        ] }),
                        productBestPrices[idx] === globalBest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-2 -left-1 inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm", children: "★ Miglior Prezzo" })
                      ]
                    }
                  )
                },
                p.id
              ))
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SectionHeader,
                {
                  label: "Prezzi per Rivenditore",
                  colCount
                }
              ),
              allRetailerNames.map((retailerName, rIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: `border-t border-border ${rIdx % 2 === 0 ? "bg-muted/10" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LabelCell, { label: retailerName }),
                    products.map((p, pIdx) => {
                      const retailer = p.retailers.find(
                        (r) => r.name === retailerName
                      );
                      const productMinPrice = productBestPrices[pIdx];
                      const isBest = (retailer == null ? void 0 : retailer.inStock) && retailer.price === productMinPrice;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: `py-3 px-3 text-center align-middle ${isBest ? "bg-primary/8 border-x border-primary/15" : ""}`,
                          children: retailer ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "span",
                                {
                                  className: `font-semibold text-base ${isBest ? "text-primary" : "text-foreground"}`,
                                  children: [
                                    "€",
                                    retailer.price
                                  ]
                                }
                              ),
                              isBest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center text-[9px] font-semibold uppercase tracking-wide bg-primary/15 text-primary px-1.5 py-0.5 rounded-full", children: "Miglior Prezzo" })
                            ] }),
                            retailer.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "a",
                              {
                                href: retailer.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-[11px] text-primary/70 hover:text-primary flex items-center gap-0.5 transition-colors",
                                "data-ocid": `compare-retailer-link-${p.id}-${rIdx}`,
                                children: [
                                  "Acquista ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 9 })
                                ]
                              }
                            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground/50", children: "Non disp." })
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30 text-sm", children: "—" })
                        },
                        p.id
                      );
                    })
                  ]
                },
                retailerName
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { label: "Valutazione", colCount }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border bg-muted/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LabelCell, { label: "Voto medio" }),
                products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-center align-middle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "text-primary fill-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: p.rating }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "(",
                    p.reviewCount,
                    ")"
                  ] })
                ] }) }, p.id))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SectionHeader,
                {
                  label: "Caratteristiche Tecniche",
                  colCount
                }
              ),
              allSpecKeys.map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: `border-t border-border ${i % 2 === 0 ? "bg-muted/10" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LabelCell, { label: key }),
                    products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "py-3 px-3 text-center text-sm text-foreground align-middle",
                        children: p.specs[key] ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30", children: "—" })
                      },
                      p.id
                    ))
                  ]
                },
                key
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { label: "Azioni", colCount }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LabelCell, { label: "Scheda prodotto" }),
                products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-3 text-center align-middle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: { id: p.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "w-full text-xs gap-1.5",
                    "data-ocid": `compare-detail-${p.id}`,
                    children: [
                      "Vedi dettagli",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12 })
                    ]
                  }
                ) }) }, p.id))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border bg-muted/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LabelCell,
                  {
                    label: "Miglior offerta",
                    sub: "Reindirizza al partner"
                  }
                ),
                products.map((p) => {
                  const bestRetailer = p.retailers.filter((r) => r.inStock).sort((a, b) => a.price - b.price)[0];
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "py-4 px-3 text-center align-middle",
                      children: bestRetailer ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: bestRetailer.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "w-full",
                          "data-ocid": `compare-buy-${p.id}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "w-full text-xs gap-1.5", children: [
                            "Vedi su ",
                            bestRetailer.name,
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 11 })
                          ] })
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Non disponibile" })
                    },
                    p.id
                  );
                })
              ] })
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-2",
              "data-ocid": "compare-browse-more",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
                "Aggiungi altri prodotti al confronto"
              ]
            }
          )
        }
      ) })
    ] })
  ] });
}
function SectionHeader({
  label,
  colCount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-t-2 border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: colCount + 1, className: "pt-6 pb-2 pr-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground/70", children: label }) }) });
}
export {
  ComparePage as default
};

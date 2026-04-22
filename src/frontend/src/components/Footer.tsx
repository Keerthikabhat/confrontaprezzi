import { Link } from "@tanstack/react-router";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmHref = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <img
            src="https://dirty-copper-vevw7czdcb.edgeone.app/WhatsApp%20Image%202026-04-10%20at%206.27.39%20PM.jpeg"
            alt="ConfrontaPrezzi"
            className="h-8 w-auto object-contain mx-auto md:mx-0"
          />
          <p className="text-muted-foreground text-sm mt-1">
            Scopri. Confronta. Scegli meglio.
          </p>
        </div>

        <nav className="flex gap-6 text-sm text-muted-foreground">
          <Link
            to="/"
            className="hover:text-foreground transition-colors duration-200"
          >
            Home
          </Link>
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
          <Link
            to="/compare"
            className="hover:text-foreground transition-colors duration-200"
          >
            Confronta
          </Link>
          <Link
            to="/admin"
            className="hover:text-foreground transition-colors duration-200"
          >
            Admin
          </Link>
        </nav>

        <p className="text-xs text-muted-foreground">
          © {year}.{" "}
          <a
            href={utmHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-200"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

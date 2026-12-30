import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ArrowUpRight, Menu, Search, X } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Motion } from "@/components/motion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { contact } from "@/lib/contact";
import { games, programs } from "@/lib/data";
import { photos } from "@/lib/photos";

export type Panel = { title: string; body: string } | "search" | null;

const SiteContext = createContext<{ open: (panel: Panel) => void; close: () => void }>({
  open: () => {},
  close: () => {},
});

export const useSite = () => useContext(SiteContext);

export function useEnroll() {
  const navigate = useNavigate();
  return () => void navigate({ to: "/enroll" });
}

export function Brand() {
  return (
    <Link className="brand" to="/" hash="home" aria-label="IHB home">
      <span>
        <img src="/images/logo-dark.png" alt="" />
      </span>
      IHB.
    </Link>
  );
}

function NavLinks() {
  const { close } = useSite();
  return (
    <>
      <Link to="/" hash="home" onClick={close}>
        Home
      </Link>
      <Link to="/" hash="programs" onClick={close}>
        Programs
      </Link>
      <Link to="/coaches" onClick={close}>
        Coaches
      </Link>
      <Link to="/" hash="schedule" onClick={close}>
        Schedule
      </Link>
      <Link to="/contact" onClick={close}>
        Contact
      </Link>
    </>
  );
}

export function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="label">
      <span>{n}</span>
      <span>{children}</span>
    </div>
  );
}

export function Pill({
  children,
  onClick,
  light,
}: {
  children: ReactNode;
  onClick: () => void;
  light?: boolean;
}) {
  return (
    <button className={light ? "pill light" : "pill"} onClick={onClick}>
      {children}
      <span>
        <ArrowUpRight size={18} />
      </span>
    </button>
  );
}

export function BallIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M5.5 5.8c7 1 7 11.4 0 12.4M18.5 5.8c-7 1-7 11.4 0 12.4" />
    </svg>
  );
}

export function SiteHeader() {
  const { open, close } = useSite();
  const enroll = useEnroll();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header>
        <Brand />
        <nav className="nav" aria-label="Main navigation">
          <NavLinks />
          <button className="search" aria-label="Search" onClick={() => open("search")}>
            <Search size={18} />
          </button>
        </nav>
        <Pill light onClick={enroll}>
          Free Trial
        </Pill>
        <button
          className="burger"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => {
            close();
            setMenuOpen(!menuOpen);
          }}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && (
        <nav
          className="mobile-nav"
          aria-label="Mobile navigation"
          onClick={() => setMenuOpen(false)}
        >
          <NavLinks />
          <button onClick={() => open("search")}>Search</button>
        </nav>
      )}
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Brand />
      </div>
      <div className="footer-pitch">
        <h2>
          We’re dedicated to <br />
          empowering baseball players <br />
          of all skill levels.
        </h2>
        <div>
          <BallIcon size={310} />
          <img src={photos.gear} alt="Glove, balls and bat" />
        </div>
      </div>
      <address>
        <span>{contact.address}</span>
        <span>{contact.phone}</span>
        <span>{contact.email}</span>
      </address>
      <div className="footer-bottom">
        <small>
          © {new Date().getFullYear()} IHB All Rights Reserved · Sample stories and contact details
        </small>
        <nav aria-label="Footer navigation">
          <NavLinks />
          <a className="top" href="#top" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </nav>
      </div>
    </footer>
  );
}

/** The frame every page shares: page shell, footer, pop-ups and scroll effects. */
export function Site({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [query, setQuery] = useState("");
  const results = [
    ...programs.map((p) => ({ title: p.name, body: p.description })),
    ...games.map((g) => ({ title: g.name, body: `${g.detail} ${g.when}.` })),
  ].filter((r) => r.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <SiteContext.Provider value={{ open: setPanel, close: () => setPanel(null) }}>
      <main className="shell" id="top">
        <Motion />
        {children}
        <SiteFooter />
        <Dialog open={panel !== null} onOpenChange={(isOpen) => !isOpen && setPanel(null)}>
          <DialogContent className="ihb-dialog">
            {panel === "search" ? (
              <>
                <DialogTitle>Search</DialogTitle>
                <DialogDescription>Find a program or event.</DialogDescription>
                <input
                  type="search"
                  aria-label="Search programs and events"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {results.map((r) => (
                  <button key={r.title} className="result" onClick={() => setPanel(r)}>
                    {r.title}
                    <ArrowRight size={18} />
                  </button>
                ))}
                {results.length === 0 && <p>No matches.</p>}
              </>
            ) : panel ? (
              <>
                <DialogTitle>{panel.title}</DialogTitle>
                <DialogDescription>{panel.body}</DialogDescription>
                {programs.some((p) => p.name === panel.title) && (
                  <Link
                    className="pill enroll-link"
                    to="/enroll"
                    search={{ program: panel.title }}
                    onClick={() => setPanel(null)}
                  >
                    Enroll
                    <span>
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                )}
              </>
            ) : null}
          </DialogContent>
        </Dialog>
      </main>
    </SiteContext.Provider>
  );
}

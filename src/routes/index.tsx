import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  Mouse,
  Plus,
  Search,
  X,
} from "lucide-react";
import { CountUp, Loader, Motion } from "@/components/motion";
import { photos } from "@/lib/photos";
import { HeroVideo } from "@/components/hero-video";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

// Set to "/videos/opening.mp4" after adding that file to public/videos.
const HERO_VIDEO = "";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IHB — Join a passionate baseball community" },
      {
        name: "description",
        content: "Baseball training for every level. Find your game and your people at IHB.",
      },
    ],
  }),
  component: Home,
});

const programs = [
  {
    name: "Rookie Ready",
    tags: ["Beginner", "Basics"],
    image: photos.rookie,
    description: "Hands-on hitting, throwing and fielding basics for ages 8–14.",
  },
  {
    name: "IHB Squad",
    tags: ["Intermediate", "Team play"],
    image: photos.squad,
    description: "Position-specific training and scrimmages for ages 12–18.",
  },
  {
    name: "MVP Grind",
    tags: ["Advanced", "Performance"],
    image: photos.mvp,
    description: "Individual feedback, strength and conditioning for ages 16+.",
  },
] as const;

const games = [
  {
    name: "Home Run Derby",
    detail:
      "This event is all about power hitting, where players aim to hit the most home runs and claim the slugger crown.",
    when: "Saturday, April 10, 2027 · 10:00 AM – 1:00 PM",
  },
  {
    name: "Diamond Showdown",
    detail: "A friendly team scrimmage with plenty of time on the field.",
    when: "Saturday, April 17, 2027 · 11:00 AM – 3:00 PM",
  },
  {
    name: "Fastpitch Frenzy",
    detail: "A morning of pitching and hitting with coach-led challenges.",
    when: "Sunday, April 25, 2027 · 9:00 AM – 12:00 PM",
  },
  {
    name: "All-Star Weekend",
    detail: "Skills challenges, community games and a full day of baseball.",
    when: "Saturday, May 1, 2027 · 10:00 AM – 4:00 PM",
  },
];

const quotes = [
  {
    name: "Kristin Watson",
    role: "IHB Squad player",
    program: "IHB Squad",
    avatar: "/images/avatar-2.svg",
    text: "The coaching here transformed my game. I’m more confident at the plate!",
  },
  {
    name: "Cody Fisher",
    role: "Baseball parent",
    program: "Rookie Ready",
    avatar: "/images/avatar-3.svg",
    text: "My kid loves the Rookie Ready sessions. It’s incredible to see them learn!",
  },
  {
    name: "Jordan Davis",
    role: "MVP Grind player",
    program: "MVP Grind",
    avatar: "/images/avatar-1.svg",
    text: "More than a place to train. It’s a team that pushes you to be better.",
  },
];

type Panel = { title: string; body: string } | "search" | null;

const joinPanel = {
  title: "Join IHB",
  body: "Enrollment is not open yet. Program and session availability will be announced at launch.",
};
const coachesPanel = {
  title: "Our coaches",
  body: "We meet each player where they are and build strong fundamentals. The coaching roster will be shared at launch.",
};

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="IHB home">
      <span>
        <img src="/images/logo-dark.png" alt="" />
      </span>
      IHB.
    </a>
  );
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="label">
      <span>{n}</span>
      <span>{children}</span>
    </div>
  );
}

function Pill({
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

function Arrows({ label, move }: { label: string; move: (step: number) => void }) {
  return (
    <div className="arrows">
      <button aria-label={`Previous ${label}`} onClick={() => move(-1)}>
        <ChevronLeft size={18} />
      </button>
      <button aria-label={`Next ${label}`} onClick={() => move(1)}>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

function BallIcon({ size = 22 }: { size?: number }) {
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

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [query, setQuery] = useState("");
  const [first, setFirst] = useState(0);
  const [game, setGame] = useState(0);
  const [quote, setQuote] = useState(0);

  const wrap = (value: number, length: number) => (value + length) % length;
  const program = (offset: number) => programs[wrap(first + offset, programs.length)]!;
  const big = program(0);
  const open = (next: Panel) => {
    setMenuOpen(false);
    setPanel(next);
  };

  const nav = (
    <>
      <a href="#home" onClick={() => setMenuOpen(false)}>
        Home
      </a>
      <a href="#programs" onClick={() => setMenuOpen(false)}>
        Programs
      </a>
      <button onClick={() => open(coachesPanel)}>Coaches</button>
      <a href="#schedule" onClick={() => setMenuOpen(false)}>
        Schedule
      </a>
    </>
  );

  const results = [
    ...programs.map((p) => ({ title: p.name, body: p.description })),
    ...games.map((g) => ({ title: g.name, body: `${g.detail} ${g.when}.` })),
  ].filter((r) => r.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <main className="shell">
      <Loader />
      <Motion />
      <section className="hero" id="home">
        <img className="cover" src={photos.hero} alt="Pitcher throwing from the mound" />
        {HERO_VIDEO && <HeroVideo src={HERO_VIDEO} poster={photos.hero} />}
        <div className="hero-shade" />
        <header>
          <Brand />
          <nav className="nav" aria-label="Main navigation">
            {nav}
            <button className="search" aria-label="Search" onClick={() => open("search")}>
              <Search size={18} />
            </button>
          </nav>
          <Pill light onClick={() => open(joinPanel)}>
            Free Trial
          </Pill>
          <button
            className="burger"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav}
            <button onClick={() => open("search")}>Search</button>
          </nav>
        )}
        <div className="community">
          <div className="faces">
            {[1, 2, 3].map((i) => (
              <img key={i} src={`/images/avatar-${i}.svg`} alt="" />
            ))}
          </div>
          <p>
            Join a growing community of <em>baseball enthusiasts</em> who’ve sharpened their skills
            and boosted their confidence with our expert-led training. Be part of the success
            stories!
          </p>
        </div>
        <div className="headline">
          <h1>
            Join a Passionate <br />
            Community of Baseball <br />
            Enthusiasts!
          </h1>
          <Pill onClick={() => open(joinPanel)}>Join us</Pill>
        </div>
        <a className="scroll" href="#about">
          Scroll Down <Mouse size={18} />
        </a>
      </section>

      <section className="about" id="about">
        <div className="row">
          <Label n="01">About</Label>
          <a className="more" href="#programs">
            Learn more <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="statement">
          <div className="balls" aria-hidden="true">
            <i />
            <i />
          </div>
          <p>
            We provide exceptional baseball{" "}
            <img className="inline-face" src={photos.aboutPlayer} alt="" /> training at <br /> over{" "}
            <span className="chip tilted">
              <b>
                <BallIcon size={17} />
              </b>
              <CountUp to={100} />
            </span>{" "}
            locations, catering to players of all skill levels. From <br /> cutting-edge facilities
            in{" "}
            <span className="chip">
              <BallIcon />
            </span>{" "}
            bustling cities to picturesque <br /> fields in serene settings to create the{" "}
            <em>perfect environment for</em> <br />{" "}
            <em>honing your skills and enjoying the game you love</em>.
          </p>
          <div className="seal" aria-hidden="true">
            <i />
            <span>
              <BallIcon size={28} />
            </span>
            <i />
          </div>
        </div>
      </section>

      <section className="programs ruled" id="programs">
        <Label n="02">Programs</Label>
        <h2>
          Courses Designed for <br />
          All Levels
        </h2>
        <button
          key={big.name}
          className="card big"
          onClick={() => open({ title: big.name, body: big.description })}
        >
          <img className="cover" src={big.image} alt="" />
          <span className="tags">
            {big.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </span>
          <strong>
            {big.name.split(" ")[0]} <br />
            {big.name.split(" ")[1]}
          </strong>
          <span className="go">
            <ArrowUpRight />
          </span>
        </button>
        {[1, 2].map((offset) => {
          const p = program(offset);
          return (
            <button
              key={p.name}
              className={offset === 1 ? "card small outline" : "card small"}
              onClick={() => open({ title: p.name, body: p.description })}
            >
              <img className={offset === 1 ? "thumb" : "cover"} src={p.image} alt="" />
              <span className="plus">
                <Plus size={18} />
              </span>
              <strong>{p.name}</strong>
            </button>
          );
        })}
        <div className="program-aside">
          <Arrows label="program" move={(s) => setFirst(wrap(first + s, programs.length))} />
          <p>
            Discover the ideal program tailored to your unique goals, skill level, and aspirations,
            ensuring the perfect fit for your baseball journey
          </p>
        </div>
      </section>

      <section className="schedule ruled" id="schedule">
        <div>
          <Label n="03">Schedule</Label>
          <h2>
            <em>Game On :</em> <br />
            Upcoming Match <br />
            Schedule
          </h2>
          <p className="muted">
            Don’t miss a single inning! Check out our upcoming matches to stay updated on game
            times, locations, and opponents.
          </p>
          <img className="match" src={photos.match} alt="Players during a match" />
        </div>
        <div>
          <ol>
            {games.map((g, i) => (
              <li key={g.name} className={game === i ? "active" : undefined}>
                <span className="num">0{i + 1}.</span>
                <div>
                  <button
                    className="game-name"
                    aria-expanded={game === i}
                    onClick={() => setGame(i)}
                  >
                    {g.name}
                  </button>
                  {game === i && (
                    <>
                      <p className="muted">{g.detail}</p>
                      <button
                        className="details"
                        onClick={() => open({ title: g.name, body: `${g.detail} ${g.when}.` })}
                      >
                        View Details
                      </button>
                    </>
                  )}
                </div>
                {game === i ? (
                  <img src={photos.derby} alt="" />
                ) : (
                  <button
                    className="chevron"
                    aria-label={`Show ${g.name}`}
                    onClick={() => setGame(i)}
                  >
                    <ChevronRight size={18} />
                  </button>
                )}
              </li>
            ))}
          </ol>
          <Pill onClick={() => open(joinPanel)}>Join us</Pill>
        </div>
      </section>

      <section className="testimonials ruled" id="community">
        <div className="intro">
          <Label n="04">Testimonial</Label>
          <img src={photos.community} alt="Player on the field" />
          <h2>
            From Our <br />
            Baseball <br />
            Community
          </h2>
          <Arrows label="testimonial" move={(s) => setQuote(wrap(quote + s, quotes.length))} />
        </div>
        {[0, 1].map((offset) => {
          const q = quotes[wrap(quote + offset, quotes.length)]!;
          return (
            <article key={`${quote}-${q.name}`}>
              <div className="row">
                <span className="program-chip">
                  <BallIcon size={26} />
                  {q.program}
                </span>
                <img src={q.avatar} alt="" />
              </div>
              <span className="mark">“</span>
              <blockquote>{q.text}</blockquote>
              <footer>
                <strong>{q.name}</strong>
                <span>{q.role}</span>
                <span>Sample testimonial</span>
              </footer>
            </article>
          );
        })}
      </section>

      <section className="join" id="join">
        <img className="cover" src={photos.join} alt="" />
        <Label n="05">Join us</Label>
        <div className="join-card">
          <h2>
            Join the team today and <br />
            start{" "}
            <span className="chip">
              <BallIcon />
            </span>{" "}
            your journey <br />
            toward excellence!
          </h2>
          <p className="muted">
            <button onClick={() => open(joinPanel)}>Join our team</button>
            <ArrowUpRight size={15} /> to grow your skills, connect with a supportive community, and
            achieve your goals. Start your journey to excellence today!
          </p>
          <img src={photos.runner} alt="Player running the bases" />
        </div>
      </section>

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
        {/* Placeholder contact details: replace before launch. */}
        <address>
          <span>123 Baseball Lane, Sports City, USA</span>
          <span>+1 (555) 123-4567</span>
          <span>info@example.com</span>
        </address>
        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} IHB All Rights Reserved · Sample stories and contact
            details
          </small>
          <nav aria-label="Footer navigation">
            {nav}
            <a className="top" href="#home" aria-label="Back to top">
              <ArrowUp size={18} />
            </a>
          </nav>
        </div>
      </footer>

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
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

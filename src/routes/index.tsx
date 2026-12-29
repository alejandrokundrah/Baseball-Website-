import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  MoveDown,
  Plus,
  Minus,
  CircleDot,
  Trophy,
  Target,
  Users,
  Check,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import pitcher from "@/assets/pitcher.asset.json";
import batter from "@/assets/batter.asset.json";
import glove from "@/assets/glove.asset.json";
import openingVideo from "@/assets/opening-video.asset.json";
import avatarJordan from "@/assets/avatar-jordan-davis.asset.json";
import avatarKristin from "@/assets/avatar-kristin-watson.asset.json";
import avatarCody from "@/assets/avatar-cody-fisher.asset.json";
import ihbLogo from "@/assets/ihb-logomark.asset.json";
import { HeroVideo } from "@/components/hero-video";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IHB — Find your game. Find your people." },
      {
        name: "description",
        content:
          "A community built around the love of baseball. Explore IHB's training programs, expert coaching, and community games for every skill level.",
      },
      { property: "og:title", content: "IHB — Find your game. Find your people." },
      {
        property: "og:description",
        content: "Baseball training for every level. Better players, stronger community.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const programs = [
  {
    name: "Rookie Ready",
    tag: "Beginner",
    age: "Ages 8–14",
    description:
      "Big dreams start with the basics. Build confidence with hands-on hitting, throwing, and fielding in a fun, supportive team environment.",
    features: [
      "Small-group coaching",
      "Fundamentals & game awareness",
      "Two 60-minute sessions each week",
    ],
  },
  {
    name: "IHB Squad",
    tag: "Intermediate",
    age: "Ages 12–18",
    description:
      "Find your rhythm and your team. Refine your technique, improve game-day decision making, and turn practice into performance.",
    features: [
      "Position-specific training",
      "Team scrimmages & strategy",
      "Two 90-minute sessions each week",
    ],
  },
  {
    name: "MVP Grind",
    tag: "Advanced",
    age: "Ages 16+",
    description:
      "For players ready to raise the bar. Focused coaching, purposeful reps, and individual feedback help you reach your next level.",
    features: [
      "Individual performance feedback",
      "Strength & conditioning",
      "Three 90-minute sessions each week",
    ],
  },
];
const games = [
  {
    name: "Home Run Derby",
    day: "SAT, APR 10",
    time: "10:00 AM – 1:00 PM",
    detail:
      "Step up to the plate for a friendly power-hitting challenge. All skill levels welcome — bring your bat, your teammates, and your best swing.",
    place: "Main diamond · All levels",
  },
  {
    name: "Diamond Showdown",
    day: "SAT, APR 17",
    time: "11:00 AM – 3:00 PM",
    detail:
      "A friendly team scrimmage with plenty of time on the field. Meet fellow players and put your training into action.",
    place: "Main diamond · Ages 12+",
  },
  {
    name: "Fastpitch Frenzy",
    day: "SUN, APR 25",
    time: "9:00 AM – 12:00 PM",
    detail:
      "A morning dedicated to pitching and hitting, with coach-led challenges and friendly competition.",
    place: "Training diamond · All levels",
  },
  {
    name: "All-Star Weekend",
    day: "SAT, MAY 1",
    time: "10:00 AM – 4:00 PM",
    detail:
      "Celebrate the game with skills challenges, community games, and a full day of baseball with the IHB family.",
    place: "Academy grounds · Everyone welcome",
  },
];
const quotes = [
  {
    quote: "The coaching here transformed my game. I’m more confident at the plate than ever.",
    name: "Kristin Watson",
    role: "IHB Squad player",
    initials: "KW",
    avatar: avatarKristin.url,
    partner: "Leach.",
  },
  {
    quote:
      "My kid loves the Rookie Ready sessions. It’s incredible to see them learn and fall in love with the game!",
    name: "Cody Fisher",
    role: "Proud baseball parent",
    initials: "CF",
    avatar: avatarCody.url,
    partner: "Oakley LLC.",
  },
  {
    quote:
      "More than a place to train. It’s a team that pushes you to be better and always has your back.",
    name: "Jordan Davis",
    role: "MVP Grind player",
    initials: "JD",
    avatar: avatarJordan.url,
    partner: "Fieldwork.",
  },
];
function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        <img src={ihbLogo.url} alt="IHB logomark" width={54} height={54} />
      </span>
      IHB<span className="brand-period">.</span>
    </span>
  );
}
function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}
function RoundArrow({ direction = "up" }: { direction?: "up" | "right" }) {
  return (
    <span className="round-arrow">
      {direction === "up" ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
    </span>
  );
}
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeGame, setActiveGame] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [dialog, setDialog] = useState<number | "join" | "coaches" | null>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const selectedProgram = typeof dialog === "number" ? programs[dialog] : undefined;
  const nav = (
    <>
      <a href="#home" onClick={() => setMenuOpen(false)}>
        Home
      </a>
      <a href="#programs" onClick={() => setMenuOpen(false)}>
        Programs
      </a>
      <button
        onClick={() => {
          setDialog("coaches");
          setMenuOpen(false);
        }}
      >
        Coaches
      </button>
      <a href="#schedule" onClick={() => setMenuOpen(false)}>
        Schedule
      </a>
    </>
  );
  return (
    <main className="site-shell">
      <section className="hero" id="home">
        <img
          className="hero-image"
          src={pitcher.url}
          alt="Baseball pitcher mid-throw on a sunlit green diamond"
          fetchPriority="high"
        />
        <HeroVideo src={openingVideo.url} poster={pitcher.url} />
        <div className="hero-shade" />
        <header className="header">
          <a href="#home" className="logo-link" aria-label="IHB home">
            <Brand />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav}
          </nav>
          <button className="pill-button trial-button" onClick={() => setDialog("join")}>
            Find your program <RoundArrow />
          </button>
          <button
            className="mobile-menu"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav}
          </nav>
        )}
        <div className="hero-community">
          <div className="avatar-stack">
            <Avatar className="hero-avatar">
              <AvatarImage src={avatarJordan.url} alt="Jordan Davis" width={37} height={37} />
              <AvatarFallback className="bg-transparent">JD</AvatarFallback>
            </Avatar>
            <Avatar className="hero-avatar">
              <AvatarImage src={avatarKristin.url} alt="Kristin Watson" width={37} height={37} />
              <AvatarFallback className="bg-transparent">KW</AvatarFallback>
            </Avatar>
            <Avatar className="hero-avatar">
              <AvatarImage src={avatarCody.url} alt="Cody Fisher" width={37} height={37} />
              <AvatarFallback className="bg-transparent">CF</AvatarFallback>
            </Avatar>
            <span className="avatar-count">+1k</span>
          </div>
          <p>
            A growing community of <strong>dedicated players</strong>
            <br />
            who share a love for the game.
            <br />
            Your next chapter starts on the diamond.
          </p>
        </div>
        <div className="hero-bottom">
          <div>
            <span className="eyebrow">BETTER TOGETHER. BETTER AT BASEBALL.</span>
            <h1>
              Join a passionate
              <br />
              community of baseball
              <br />
              enthusiasts<span className="yellow-text">.</span>
            </h1>
            <button className="pill-button dark-button hero-join" onClick={() => setDialog("join")}>
              Join us <RoundArrow />
            </button>
          </div>
          <a className="scroll-link" href="#about">
            Scroll to explore <MoveDown size={16} />
          </a>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-top">
          <SectionLabel number="01">About us</SectionLabel>
          <a className="text-link" href="#programs">
            Get to know us <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="about-copy">
          <span className="floating-ball" aria-hidden="true">
            ⚾
          </span>
          <p>
            We provide exceptional baseball{" "}
            <span className="inline-photo">
              <img src={pitcher.url} alt="" loading="lazy" />
            </span>{" "}
            training at
            <br className="desktop-break" /> over{" "}
            <span className="yellow-pill">
              <Target size={17} /> 100+
            </span>{" "}
            locations, catering to players of all skill levels.
            <br className="desktop-break" /> From cutting-edge facilities in{" "}
            <span className="yellow-pill">
              <ArrowUpRight size={17} />
            </span>{" "}
            bustling cities to
            <br className="desktop-break" /> picturesque fields in serene settings, we create the
            <br className="desktop-break" />{" "}
            <span className="highlight-text">
              perfect environment for honing your skills
              <br className="desktop-break" /> and enjoying the game you love.
            </span>
          </p>
          <div className="about-seal">
            <span />
            <div>
              <CircleDot size={26} />
            </div>
            <span />
          </div>
        </div>
      </section>

      <section className="programs section" id="programs">
        <div className="section-heading">
          <SectionLabel number="02">Programs</SectionLabel>
          <h2>
            Courses designed for
            <br />
            every level of the game.
          </h2>
        </div>
        <div className="program-grid">
          <button className="program-card rookie" onClick={() => setDialog(0)}>
            <img src={batter.url} alt="Baseball player practicing a swing" loading="lazy" />
            <div className="card-shade" />
            <div className="card-tags">
              <span>Beginner</span>
              <span>Ages 8–14</span>
            </div>
            <div className="program-card-bottom">
              <h3>
                Rookie
                <br />
                Ready
              </h3>
              <RoundArrow />
            </div>
          </button>
          <div className="program-side">
            <div className="small-programs">
              <button className="program-card squad" onClick={() => setDialog(1)}>
                <span className="little-plus">
                  <Plus size={19} />
                </span>
                <img src={pitcher.url} alt="Pitching training at IHB" loading="lazy" />
                <span className="small-card-tag">GROW YOUR GAME</span>
                <h3>IHB Squad</h3>
                <ArrowUpRight size={21} />
              </button>
              <button className="program-card mvp" onClick={() => setDialog(2)}>
                <img src={glove.url} alt="Baseball in a leather glove" loading="lazy" />
                <div className="card-shade" />
                <span className="small-card-tag">GO THE EXTRA INNING</span>
                <h3>MVP Grind</h3>
                <ArrowUpRight size={21} />
              </button>
            </div>
            <div className="program-note">
              <div className="note-line" />
              <p>
                From your very first swing to your next big win.
                <br />
                Discover a program built around you,
                <br />
                and a team that brings out your best.
              </p>
              <button
                aria-label="Explore all programs"
                className="black-circle"
                onClick={() => setDialog("join")}
              >
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="schedule section" id="schedule">
        <div className="schedule-left">
          <SectionLabel number="03">Schedule</SectionLabel>
          <h2>
            <span className="highlight-text">Game on:</span>
            <br />
            Your next great
            <br />
            day on the diamond.
          </h2>
          <p className="muted-copy">
            Good games. Great people. Check out what’s coming up
            <br className="desktop-break" /> and make your next weekend a home run.
          </p>
          <div className="schedule-photo">
            <img
              src={batter.url}
              alt="Player getting ready for a community baseball game"
              loading="lazy"
            />
            <span>
              SEE YOU ON THE FIELD <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
        <div className="game-list">
          <span className="eyebrow dark-eyebrow">THE COMMUNITY CALENDAR · SPRING 2027</span>
          {games.map((game, i) => (
            <div className={`game-row ${activeGame === i ? "active" : ""}`} key={game.name}>
              <button
                className="game-heading"
                aria-expanded={activeGame === i}
                onClick={() => setActiveGame(activeGame === i ? -1 : i)}
              >
                <span className="game-number">0{i + 1}</span>
                <h3>{game.name}</h3>
                <span className="game-toggle">
                  {activeGame === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              {activeGame === i && (
                <div className="game-content">
                  <div className="game-date">
                    {game.day} <span> / </span> {game.time}
                  </div>
                  <p>{game.detail}</p>
                  <span className="game-place">{game.place}</span>
                  <span className="sample-label">Illustrative event · dates to be confirmed</span>
                </div>
              )}
            </div>
          ))}
          <button
            className="pill-button dark-button calendar-button"
            onClick={() => setDialog("join")}
          >
            Find your team <RoundArrow />
          </button>
        </div>
      </section>

      <section className="testimonials section" id="community">
        <div className="testimonial-intro">
          <SectionLabel number="04">Our community</SectionLabel>
          <div className="mini-photo">
            <img src={pitcher.url} alt="An IHB player on the diamond" loading="lazy" />
          </div>
          <h2>
            From our
            <br />
            baseball
            <br />
            community.
          </h2>
          <div className="carousel-controls">
            <button
              aria-label="Previous testimonials"
              onClick={() => setQuoteIndex((quoteIndex + quotes.length - 1) % quotes.length)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              className="black-circle"
              aria-label="Next testimonials"
              onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div className="quote-grid">
          {[0, 1].map((offset) => {
            const q = quotes[(quoteIndex + offset) % quotes.length];
            if (!q) return null;
            return (
              <article className="quote-card" key={q.name}>
                <div className="quote-top">
                  <span className="partner">
                    <CircleDot size={18} />
                    {q.partner}
                  </span>
                  <Avatar className={`quote-avatar avatar-${offset}`}>
                    <AvatarImage
                      src={q.avatar}
                      alt={`${q.name} profile`}
                      width={44}
                      height={44}
                      loading="lazy"
                    />
                    <AvatarFallback className="bg-transparent">{q.initials}</AvatarFallback>
                  </Avatar>
                </div>
                <span className="quote-mark">“</span>
                <blockquote>{q.quote}</blockquote>
                <div className="quote-author">
                  <strong>{q.name}</strong>
                  <span>{q.role}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="join-section" id="join">
        <img
          src={glove.url}
          alt="Close-up of a baseball nestled in a leather glove"
          loading="lazy"
        />
        <div className="join-shade" />
        <SectionLabel number="05">Join us</SectionLabel>
        <div className="join-card">
          <span className="eyebrow dark-eyebrow">YOUR TEAM IS WAITING</span>
          <h2>
            Join the team today
            <br />
            and start{" "}
            <span className="yellow-pill">
              <ArrowUpRight size={24} />
            </span>{" "}
            your journey
            <br />
            toward excellence!
          </h2>
          <p>
            A little practice. A lot of possibility.
            <br />
            Find your people and your place on the diamond.
          </p>
          <button className="pill-button dark-button" onClick={() => setDialog("join")}>
            Let’s play ball <RoundArrow />
          </button>
          <div className="join-small-photo">
            <img src={batter.url} alt="A player improving their batting skills" loading="lazy" />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#home" aria-label="IHB home">
            <Brand />
          </a>
          <span className="footer-tag">FOR THE LOVE OF THE GAME.</span>
        </div>
        <div className="footer-middle">
          <h2>
            We’re dedicated to
            <br />
            empowering baseball players
            <br />
            of all skill levels.
          </h2>
          <div className="footer-ball">
            <CircleDot size={92} />
            <ArrowUpRight size={24} />
          </div>
        </div>
        <div className="footer-details">
          <span>Great players start with a great community.</span>
          <a href="#programs">
            Find your program <ArrowUpRight size={15} />
          </a>
          <a href="#schedule">
            See what’s coming up <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} IHB. All rights reserved.</span>
          <nav aria-label="Footer navigation">{nav}</nav>
          <a className="back-top" href="#home" aria-label="Back to top">
            <ArrowUpRight size={18} />
          </a>
        </div>
        <span className="demo-note">
          Academy concept · Program information and community stories are illustrative.
        </span>
      </footer>

      <Dialog
        open={dialog !== null}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
      >
        <DialogContent className="slugger-dialog">
          {selectedProgram ? (
            <>
              <span className="dialog-icon">
                <Target size={25} />
              </span>
              <DialogTitle>{selectedProgram.name}</DialogTitle>
              <DialogDescription>{selectedProgram.description}</DialogDescription>
              <div className="dialog-tags">
                <span>{selectedProgram.tag}</span>
                <span>{selectedProgram.age}</span>
              </div>
              <ul className="feature-list">
                {selectedProgram.features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="dialog-info">
                This is a preview of the IHB academy. Enrollment and session availability will be
                announced when the academy launches.
              </div>
              <button className="pill-button dark-button" onClick={() => setDialog("join")}>
                Compare programs <RoundArrow />
              </button>
            </>
          ) : dialog === "coaches" ? (
            <>
              <span className="dialog-icon">
                <Users size={25} />
              </span>
              <DialogTitle>Great coaches. Even better teammates.</DialogTitle>
              <DialogDescription>
                Our coaching philosophy is simple: meet each player where they are, build strong
                fundamentals, and keep the love of the game at the heart of every session.
              </DialogDescription>
              <div className="coach-values">
                <div>
                  <Target />
                  <h3>Purposeful practice</h3>
                  <p>Focused drills and personal feedback that make every rep count.</p>
                </div>
                <div>
                  <Trophy />
                  <h3>Progress over perfection</h3>
                  <p>A supportive space to learn, take chances, and celebrate improvement.</p>
                </div>
                <div>
                  <Users />
                  <h3>A team-first mindset</h3>
                  <p>Respect, encouragement, and a community that grows together.</p>
                </div>
              </div>
              <p className="dialog-info">
                The full coaching roster will be shared when the academy launches.
              </p>
            </>
          ) : (
            <>
              <span className="dialog-icon">
                <CircleDot size={25} />
              </span>
              <DialogTitle>Find your place on the diamond.</DialogTitle>
              <DialogDescription>
                Every player has a starting point. Explore the program that feels right for you.
              </DialogDescription>
              <div className="program-picker">
                {programs.map((p, i) => (
                  <button key={p.name} onClick={() => setDialog(i)}>
                    <span>
                      <strong>{p.name}</strong>
                      <small>
                        {p.tag} · {p.age}
                      </small>
                    </span>
                    <ArrowUpRight size={22} />
                  </button>
                ))}
              </div>
              <p className="dialog-info">
                Explore our academy concept. Enrollment is not open yet — no booking or payment is
                required.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
      {hydrated && (
        <span className="sr-only" data-testid="site-ready">
          Website ready
        </span>
      )}
    </main>
  );
}

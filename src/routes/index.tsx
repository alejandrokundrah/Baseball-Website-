import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Mouse, Plus } from "lucide-react";
import { HeroVideo } from "@/components/hero-video";
import { CountUp } from "@/components/motion";
import { BallIcon, joinPanel, Label, Pill, Site, SiteHeader, useSite } from "@/components/site";
import { games, programs } from "@/lib/data";
import { photos } from "@/lib/photos";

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
  component: HomePage,
});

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

function HomePage() {
  return (
    <Site>
      <Home />
    </Site>
  );
}

function Home() {
  const { open } = useSite();
  const [first, setFirst] = useState(0);
  const [game, setGame] = useState(0);
  const [quote, setQuote] = useState(0);

  const wrap = (value: number, length: number) => (value + length) % length;
  const program = (offset: number) => programs[wrap(first + offset, programs.length)]!;
  const big = program(0);
  return (
    <>
      <section className="hero" id="home">
        <img className="cover" src={photos.hero} alt="Pitcher throwing from the mound" />
        {HERO_VIDEO && <HeroVideo src={HERO_VIDEO} poster={photos.hero} />}
        <div className="hero-shade" />
        <SiteHeader />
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
    </>
  );
}

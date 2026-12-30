import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BallIcon, useEnroll, Label, Pill, Site, SiteHeader, useSite } from "@/components/site";
import { programs } from "@/lib/data";
import { photos } from "@/lib/photos";

export const Route = createFileRoute("/coaches")({
  head: () => ({
    meta: [
      { title: "Coaches — IHB" },
      { name: "description", content: "How IHB coaches players at every level." },
    ],
  }),
  component: CoachesPage,
});

// Sample roster: add each coach's name and biography once they are confirmed.
const coaches = [
  {
    role: "Head Coach",
    focus: "Game sense and player development",
    levels: ["Rookie Ready", "IHB Squad", "MVP Grind"],
    photo: photos.community,
    avatar: "/images/avatar-1.svg",
    about: "Sets each player’s goals and follows their progress across the season.",
  },
  {
    role: "Hitting Coach",
    focus: "Stance, timing and power",
    levels: ["Rookie Ready", "IHB Squad"],
    photo: photos.rookie,
    avatar: "/images/avatar-2.svg",
    about: "Builds a repeatable swing with drills, tee work and live batting practice.",
  },
  {
    role: "Pitching Coach",
    focus: "Mechanics, control and arm care",
    levels: ["IHB Squad", "MVP Grind"],
    photo: photos.hero,
    avatar: "/images/avatar-3.svg",
    about: "Works on delivery and command while keeping pitch workloads in check.",
  },
  {
    role: "Strength Coach",
    focus: "Speed, mobility and conditioning",
    levels: ["MVP Grind"],
    photo: photos.runner,
    avatar: "/images/avatar-4.svg",
    about: "Plans age-appropriate training that supports performance on the field.",
  },
];

const steps = [
  { name: "Assess", text: "We watch you play and agree on what to work on first." },
  { name: "Train", text: "Small-group drills and game situations with direct feedback." },
  { name: "Review", text: "We check progress together and set the next goal." },
];

function CoachesPage() {
  return (
    <Site>
      <Coaches />
    </Site>
  );
}

function Coaches() {
  const { open } = useSite();
  const enroll = useEnroll();
  const [level, setLevel] = useState("All");
  const shown = coaches.filter((c) => level === "All" || c.levels.includes(level));

  return (
    <>
      <section className="hero sub" id="home">
        <img className="cover" src={photos.match} alt="Players during a game" />
        <div className="hero-shade" />
        <SiteHeader />
        <div className="headline">
          <h1>
            Meet the Coaches <br />
            Behind Your Game
          </h1>
          <p>Patient teaching, honest feedback and a plan for every player.</p>
        </div>
      </section>

      <section className="about">
        <Label n="01">Our approach</Label>
        <div className="statement">
          <p>
            We meet every player where they are{" "}
            <span className="chip">
              <BallIcon />
            </span>{" "}
            then build <em>strong fundamentals</em>, confidence and a real love for the game.
          </p>
        </div>
      </section>

      <section className="coaches ruled">
        <Label n="02">Coaching team</Label>
        <div className="head">
          <h2>
            Coaches for <br />
            Every Level
          </h2>
          <div className="filters" role="group" aria-label="Filter by program">
            {["All", ...programs.map((p) => p.name)].map((name) => (
              <button key={name} aria-pressed={level === name} onClick={() => setLevel(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="coach-grid">
          {shown.map((c) => (
            <button
              key={c.role}
              className="card coach"
              onClick={() =>
                open({ title: c.role, body: `${c.about} Programs: ${c.levels.join(", ")}.` })
              }
            >
              <img className="cover" src={c.photo} alt="" />
              <img className="face" src={c.avatar} alt="" />
              <span className="info">
                <strong>{c.role}</strong>
                <span>{c.focus}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="note">Sample roster. Coach names and profiles will be announced at launch.</p>
      </section>

      <section className="ruled">
        <Label n="03">How we coach</Label>
        <div className="steps">
          {steps.map((s, i) => (
            <article key={s.name}>
              <span>0{i + 1}</span>
              <h3>{s.name}</h3>
              <p className="muted">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="join">
        <img className="cover" src={photos.join} alt="" />
        <Label n="04">Join us</Label>
        <div className="join-card">
          <h2>
            Train with coaches <br />
            who{" "}
            <span className="chip">
              <BallIcon />
            </span>{" "}
            help you grow
          </h2>
          <p className="muted">
            Find the program that fits your goals and be part of the team from day one.
          </p>
          <div>
            <Pill onClick={enroll}>Join us</Pill>
          </div>
          <img src={photos.runner} alt="" />
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Label, Site, SiteHeader } from "@/components/site";
import { contact } from "@/lib/contact";
import { photos } from "@/lib/photos";

// Set VITE_CONTACT_ENDPOINT to a form service or API URL to receive messages.
// Without it, nothing is sent and the page says so.
const ENDPOINT: string = import.meta.env["VITE_CONTACT_ENDPOINT"] ?? "";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — IHB" },
      { name: "description", content: "Get in touch with IHB about programs and events." },
    ],
  }),
  component: ContactPage,
});

const details = [
  { icon: MapPin, title: "Visit us", text: contact.address },
  { icon: Phone, title: "Call us", text: contact.phone },
  { icon: Mail, title: "Email us", text: contact.email },
];

const topics = ["Programs", "Coaching", "Events", "Something else"];

const questions = [
  {
    q: "Which program fits my player?",
    a: "Rookie Ready is for ages 8–14, IHB Squad for ages 12–18 and MVP Grind for ages 16+.",
  },
  {
    q: "Is enrollment open?",
    a: "Not yet. Program and session availability will be announced at launch.",
  },
  {
    q: "Who are the coaches?",
    a: "Coach names and profiles will be announced at launch.",
  },
];

type Status = "idle" | "sending" | "sent" | "failed" | "closed";

function ContactPage() {
  return (
    <Site>
      <Contact />
    </Site>
  );
}

function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ENDPOINT) return setStatus("closed");
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(event.currentTarget),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <section className="hero sub short" id="home">
        <img className="cover" src={photos.community} alt="Player on the field" />
        <div className="hero-shade" />
        <SiteHeader />
        <div className="headline">
          <h1>
            Get in Touch <br />
            With the Team
          </h1>
          <p>Questions about programs, coaching or events? Send us a message.</p>
        </div>
      </section>

      <section className="about">
        <Label n="01">Contact details</Label>
        <div className="steps">
          {details.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <span className="icon">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </article>
          ))}
        </div>
        <p className="note">Sample contact details.</p>
      </section>

      <section className="enroll">
        <Label n="02">Send a message</Label>
        {!ENDPOINT && (
          <p className="notice">
            Online messages are not switched on yet. You can preview the form, but nothing you type
            is sent or saved.
          </p>
        )}
        {status === "sent" ? (
          <p className="result-message" role="status">
            Thank you! Your message was sent.
          </p>
        ) : (
          <form onSubmit={submit} onChange={() => status !== "idle" && setStatus("idle")}>
            <fieldset>
              <legend>What is it about?</legend>
              <div className="topics">
                {topics.map((topic, i) => (
                  <label key={topic}>
                    <input type="radio" name="topic" value={topic} defaultChecked={i === 0} />
                    <span>{topic}</span>
                  </label>
                ))}
              </div>
              <div className="fields">
                <label>
                  Your name
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label className="wide">
                  Message
                  <textarea name="message" rows={6} maxLength={1000} required />
                </label>
              </div>
            </fieldset>
            <button className="pill submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
              <span aria-hidden="true">↗</span>
            </button>
            {(status === "failed" || status === "closed") && (
              <p className="result-message" role="alert">
                {status === "closed"
                  ? "Your message was not sent: online messages are not switched on yet."
                  : "Your message could not be sent. Please check your connection and try again."}
              </p>
            )}
          </form>
        )}
      </section>

      <section className="ruled faq">
        <Label n="03">Common questions</Label>
        {questions.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p className="muted">{a}</p>
          </details>
        ))}
        <p className="muted">
          Ready to join? <Link to="/enroll">Go to enrollment</Link>.
        </p>
      </section>
    </>
  );
}

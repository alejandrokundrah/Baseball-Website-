import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Label, Site, SiteHeader } from "@/components/site";
import { programs } from "@/lib/data";
import { photos } from "@/lib/photos";

// Set VITE_ENROLL_ENDPOINT to a form service or API URL to receive enrollments.
// Without it, nothing is sent and the page says so.
const ENDPOINT: string = import.meta.env["VITE_ENROLL_ENDPOINT"] ?? "";

const ages: Record<string, [number, number]> = {
  "Rookie Ready": [8, 14],
  "IHB Squad": [12, 18],
  "MVP Grind": [16, 99],
};

export const Route = createFileRoute("/enroll")({
  validateSearch: (search: Record<string, unknown>): { program?: string | undefined } =>
    typeof search["program"] === "string" ? { program: search["program"] } : {},
  head: () => ({
    meta: [
      { title: "Enroll — IHB" },
      { name: "description", content: "Enroll a player in an IHB baseball program." },
    ],
  }),
  component: EnrollPage,
});

function ageOn(birthday: string, today = new Date()) {
  const born = new Date(`${birthday}T00:00:00`);
  const hadBirthday =
    today.getMonth() > born.getMonth() ||
    (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate());
  return today.getFullYear() - born.getFullYear() - (hadBirthday ? 0 : 1);
}

type Status = "idle" | "sending" | "sent" | "failed" | "closed";

const messages: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Thank you! Your enrollment request was sent. We will contact you soon.",
  failed: "Your request could not be sent. Please check your connection and try again.",
  closed: "Your details were not sent: online enrollment is not open yet.",
};

function EnrollPage() {
  return (
    <Site>
      <Enroll />
    </Site>
  );
}

function Enroll() {
  const search = Route.useSearch();
  const [program, setProgram] = useState(
    programs.find((p) => p.name === search["program"])?.name ?? programs[0].name,
  );
  const [birthday, setBirthday] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const age = birthday ? ageOn(birthday) : null;
  const adult = age !== null && age >= 18;
  const [min, max] = ages[program]!;
  const outOfRange = age !== null && (age < min || age > max);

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
        <img className="cover" src={photos.match} alt="Players during a game" />
        <div className="hero-shade" />
        <SiteHeader />
        <div className="headline">
          <h1>
            Join the Team <br />
            Enroll Today
          </h1>
          <p>Pick a program and tell us about the player.</p>
        </div>
      </section>

      <section className="enroll">
        {!ENDPOINT && (
          <p className="notice">
            Online enrollment is not open yet. You can preview the form, but nothing you type is
            sent or saved.
          </p>
        )}
        {status === "sent" ? (
          <p className="result-message" role="status">
            {messages.sent}
          </p>
        ) : (
          <form onSubmit={submit} onChange={() => status !== "idle" && setStatus("idle")}>
            <fieldset>
              <legend>
                <Label n="01">Choose a program</Label>
              </legend>
              <div className="choices">
                {programs.map((p) => (
                  <label key={p.name}>
                    <input
                      type="radio"
                      name="program"
                      value={p.name}
                      checked={program === p.name}
                      onChange={() => setProgram(p.name)}
                    />
                    <strong>{p.name}</strong>
                    <span>{p.description}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>
                <Label n="02">Player</Label>
              </legend>
              <div className="fields">
                <label>
                  First name
                  <input name="playerFirstName" autoComplete="off" required />
                </label>
                <label>
                  Last name
                  <input name="playerLastName" autoComplete="off" required />
                </label>
                <label>
                  Date of birth
                  <input
                    type="date"
                    name="birthday"
                    min="1930-01-01"
                    max={new Date().toISOString().slice(0, 10)}
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Experience
                  <select name="experience" defaultValue="New to baseball">
                    <option>New to baseball</option>
                    <option>1–2 seasons</option>
                    <option>3 or more seasons</option>
                  </select>
                </label>
              </div>
              {outOfRange && (
                <p className="hint" role="status">
                  {program} is for ages {max === 99 ? `${min}+` : `${min}–${max}`}. You can choose
                  another program above.
                </p>
              )}
            </fieldset>

            <fieldset>
              <legend>
                <Label n="03">{adult ? "Contact" : "Parent or guardian"}</Label>
              </legend>
              <div className="fields">
                <label>
                  Full name
                  <input name="contactName" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label className="wide">
                  Questions or notes (optional)
                  <textarea name="notes" rows={4} maxLength={500} />
                </label>
              </div>
              <label className="consent">
                <input type="checkbox" name="consent" required />
                {adult
                  ? "I agree to be contacted about this enrollment."
                  : "I am the player’s parent or guardian and agree to be contacted."}
              </label>
            </fieldset>

            <button className="pill submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send enrollment"}
              <span aria-hidden="true">↗</span>
            </button>
            {(status === "failed" || status === "closed") && (
              <p className="result-message" role="alert">
                {messages[status]}
              </p>
            )}
          </form>
        )}
      </section>
    </>
  );
}

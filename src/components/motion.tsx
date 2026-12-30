import { useEffect, useRef, useState } from "react";

const REVEAL = [
  ".label",
  ".more",
  ".statement p",
  ".seal",
  ".balls",
  ".programs h2",
  ".card",
  ".program-aside",
  ".schedule h2",
  ".schedule .muted",
  ".match",
  ".schedule li",
  ".intro > img",
  ".intro h2",
  "article",
  ".join-card",
  ".coaches h2",
  ".filters",
  ".enroll fieldset",
  ".faq details",
  ".footer-brand",
  ".footer-pitch h2",
  ".footer-pitch > div",
  "address span",
].join(",");

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Loading screen. It leaves by CSS alone, so it can never get stuck. */
export function Loader() {
  // Pages opened later from a link skip the wait for the loading screen.
  useEffect(() => {
    const timer = window.setTimeout(
      () => document.documentElement.style.setProperty("--intro", "0s"),
      3200,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-ball">
        <img src="/images/logo-dark.png" alt="" />
      </div>
      <span className="loader-name">IHB.</span>
      <span className="loader-bar" />
    </div>
  );
}

/** Scroll reveals, the scroll progress bar and the click ripple. */
export function Motion() {
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const element = entry.target as HTMLElement;
            const delay = order * 110;
            element.style.transitionDelay = `${delay}ms`;
            element.classList.add("in");
            observer.unobserve(element);
            // Hand the element back to its own hover transitions afterwards.
            window.setTimeout(() => {
              element.classList.remove("reveal", "in");
              element.style.transitionDelay = "";
            }, delay + 900);
          });
      },
      { threshold: 0.05 },
    );
    document.querySelectorAll(REVEAL).forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", String(window.scrollY / max || 0));
    };
    const onPress = (event: PointerEvent) => {
      if (!(event.target as Element).closest("button, a")) return;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
      document.body.append(ripple);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPress);
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPress);
    };
  }, []);

  return <span className="progress" aria-hidden="true" />;
}

/** Counts up to `to` the first time it is seen. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion() || !("IntersectionObserver" in window)) return;
    let frame = 0;
    setValue(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        setValue(Math.round(to * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <span ref={ref}>{value}+</span>;
}

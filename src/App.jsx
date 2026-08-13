import { useState } from "react";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/ibm-plex-mono/400.css";

const contactEmail = "lanthonypennywell@gmail.com";

const testimonials = [
  {
    quote:
      "Training finally feels like something I can keep doing. The plan is clear, the sessions are focused, and I leave stronger every week.",
    name: "Jordan M.",
    detail: "1:1 strength coaching",
    image: "/images/potato-client-1.webp",
  },
  {
    quote:
      "Lanthony took the confusion out of the gym. I know what to do, why I’m doing it, and how to make progress without living there.",
    name: "Riley K.",
    detail: "Strength + consistency",
    image: "/images/potato-client-2.webp",
  },
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Training inquiry from ${form.get("name") || "a prospective client"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.get("name")}`,
        `Email: ${form.get("email")}`,
        `Primary goal: ${form.get("goal")}`,
        "",
        form.get("message"),
      ].join("\n"),
    );

    setSubmitted(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="floating-header">
        <a className="brand-mark" href="#top" aria-label="Lanthony Pennywell home" onClick={closeMenu}>
          LP
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#approach">Approach</a>
          <a href="#stories">Client stories</a>
          <a className="nav-cta" href="#contact">Contact</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <a href="#approach" onClick={closeMenu}>Approach</a>
        <a href="#stories" onClick={closeMenu}>Client stories</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="/images/potato-hero.webp"
            alt="Mr. Potato Head holding a kettlebell in a dark gym"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">Personal training. Made personal.</p>
            <h1 id="hero-title">Build strength.<br />Keep it.</h1>
            <p className="hero-copy">
              Practical coaching for real life—built around your body, your schedule, and the goals that matter to you.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#contact">Start a conversation</a>
              <a className="text-link light-link" href="#stories">See client stories</a>
            </div>
          </div>
          <p className="image-note">Temporary trainer photo, pending Lanthony’s shoot.</p>
        </section>

        <section className="signal-strip" aria-label="Coaching highlights">
          <p>One-to-one plans</p>
          <p>Simple nutrition</p>
          <p>Weekly accountability</p>
        </section>

        <section className="approach section-pad" id="approach" aria-labelledby="approach-title">
          <div className="section-heading">
            <p className="eyebrow">The approach</p>
            <h2 id="approach-title">No gimmicks.<br />Just a plan you can follow.</h2>
          </div>
          <p className="section-intro">
            We’ll turn your goal into a clear weekly rhythm—then adjust it as your strength, confidence, and life change.
          </p>
          <div className="principles">
            <article>
              <span>01</span>
              <h3>Start where you are</h3>
              <p>Your experience, schedule, and injury history shape the plan from day one.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Train with purpose</h3>
              <p>Every session has a reason. You’ll learn the movements, not just follow a list.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Build for the long run</h3>
              <p>Simple habits and steady progress beat heroic two-week sprints every time.</p>
            </article>
          </div>
        </section>

        <section className="stories section-pad" id="stories" aria-labelledby="stories-title">
          <div className="section-heading story-heading">
            <p className="eyebrow light">Client stories</p>
            <h2 id="stories-title">Progress you can feel.</h2>
          </div>
          <p className="sample-note">Sample stories for layout—replace with verified client feedback before promotion.</p>
          <div className="story-grid">
            {testimonials.map((testimonial) => (
              <figure className="story-card" key={testimonial.name}>
                <img src={testimonial.image} alt="Temporary Mr. Potato Head client portrait" />
                <figcaption>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <p><strong>{testimonial.name}</strong><span>{testimonial.detail}</span></p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <p className="eyebrow">Let’s get to work</p>
            <h2 id="contact-title">Tell me where you want to go.</h2>
            <p>
              Share a little about your goals and what’s been getting in the way. I’ll follow up to talk through a simple first step.
            </p>
            <p className="response-note">Free consultation · No pressure · Usually replies within two business days</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Primary goal</span>
              <select name="goal" defaultValue="" required>
                <option value="" disabled>Choose one</option>
                <option>Get stronger</option>
                <option>Build muscle</option>
                <option>Lose body fat</option>
                <option>Move and feel better</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              <span>What should I know?</span>
              <textarea name="message" rows="5" required />
            </label>
            <button className="button button-dark" type="submit">Send inquiry</button>
            <p className="form-note" aria-live="polite">
              {submitted
                ? "Your email app should open with the details ready to send."
                : "Submitting opens a pre-filled email draft. Nothing is sent automatically."}
            </p>
          </form>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#top">Lanthony Pennywell</a>
        <p>Personal training built for real life.</p>
        <p>© {new Date().getFullYear()} Lanthony Pennywell</p>
      </footer>
    </div>
  );
}

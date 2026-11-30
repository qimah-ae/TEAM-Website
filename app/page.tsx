"use client";

import Image from "next/image";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { email, heroImage, partners, portfolioLink, projects, services, talent, whatsappLink } from "./content";

const media = (name: string) => `/media/${name}.webp`;
const nav = [["About", "about"], ["Our Work", "work"], ["Services", "services"], ["Talent", "talent"], ["Contact", "contact"]];
const reveal = { "data-reveal": true, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: 0.5 } };

function Photo({ name, alt = "", priority = false, sizes = "(max-width: 760px) 100vw, 50vw" }: { name: string; alt?: string; priority?: boolean; sizes?: string }) {
  return <Image src={media(name)} alt={alt} fill sizes={sizes} preload={priority} />;
}

function Heading({ label, children }: { label: string; children: ReactNode }) {
  return <motion.div {...reveal}><p className="eyebrow">{label}</p><h2>{children}</h2></motion.div>;
}

function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d={down ? "M3 3l10 10M6 13h7V6" : "M3 13 13 3M6 3h7v7"} stroke="currentColor" strokeWidth="1.5" /></svg>;
}

function PortfolioButton({ className = "" }: { className?: string }) {
  return <a className={`button ${className}`} href={portfolioLink}>Request Our Portfolio <Arrow /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
    <a href="#top" aria-label="TEAM Communications home" className="brand"><Image src={media("team")} width={98} height={40} alt="" /></a>
    <button className="menu-toggle" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "☰"}</span></button>
    <nav id="site-nav" aria-label="Main navigation" className={open ? "is-open" : ""}>
      {nav.map(([label, hash]) => <a key={hash} href={`#${hash}`} onClick={() => setOpen(false)}>{label}</a>)}
      <PortfolioButton className="nav-portfolio" />
    </nav>
  </header>;
}

function Hero() {
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 800], [0, 160]);
  const reduced = useReducedMotion();
  return <section className="hero" aria-labelledby="hero-title">
    <motion.div className="hero-photo photo" style={{ y: reduced ? 0 : parallax }}><Photo name={heroImage.name} priority sizes="100vw" /></motion.div>
    <div className="hero-content shell">
      <motion.div data-reveal initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="eyebrow"><span className="signal" /> 360 Creative Agency</p>
        <h1 id="hero-title">MOMENTS<br />PEOPLE <em>KEEP.</em></h1>
        <p className="tagline">Every angle tells a story.</p>
        <div className="actions"><a className="button gold" href="#work">Explore Our Work <Arrow down /></a><PortfolioButton /></div>
      </motion.div>
      <a className="scroll-link" href="#about"><span aria-hidden="true">↓</span> Scroll to explore</a>
    </div>
  </section>;
}

function Work() {
  return <section className="work section" id="work"><div className="shell">
    <Heading label="Selected work">Rooms We<br /><em>Light Up.</em></Heading>
    <div className="project-grid">
      {projects.map(({ name, category, date, detail, image }) =>
        <article key={name} className="project">
          {image && <div className="photo project-photo"><Photo {...image} sizes="(max-width: 900px) 45vw, 30vw" /></div>}
          <div className="project-info">
            <p className="eyebrow">{category}</p>
            <h3>{name}</h3>
            <p className="project-date">{date}</p>
            {detail && <p>{detail}</p>}
          </div>
        </article>
      )}
    </div>
  </div></section>;
}

function Services() {
  const [active, setActive] = useState<number | null>(0);
  const [preview, setPreview] = useState<number | null>(null);
  const image = services[preview ?? active ?? 0];
  return <section className="services section" id="services"><div className="shell">
    <Heading label="Our services">How We <em>Get There.</em></Heading>
    <div className="services-layout">
      <div className="service-list">{services.map((service, index) => <div className="service" key={service.name} onMouseEnter={() => setPreview(index)} onMouseLeave={() => setPreview(null)}>
        <h3><button aria-expanded={active === index} aria-controls={`service-${index}`} onClick={() => setActive(active === index ? null : index)}><span>{String(index + 1).padStart(2, "0")}</span>{service.name}<span aria-hidden="true">{active === index ? "−" : "+"}</span></button></h3>
        <p id={`service-${index}`} hidden={active !== index}>{service.detail}</p>
      </div>)}</div>
      {image.image && <div className="photo service-photo" data-image={image.image}><Photo name={image.image} /><span>{image.name}</span></div>}
    </div>
  </div></section>;
}

function Partners() {
  const [paused, setPaused] = useState(false);
  return <section className="partners section"><div className="shell">
    <div className="partners-header">
      <Heading label="The company we keep">In Good <em>company.</em></Heading>
      <button className="button partner-toggle" aria-controls="partner-strip" onClick={() => setPaused(!paused)}>
        {paused ? "Resume logos" : "Pause logos"}
      </button>
    </div>
    <div className="partner-strip" id="partner-strip">
      <div className={`partner-track${paused ? " is-paused" : ""}`}>
        {[false, true].map((duplicate) => <ul key={String(duplicate)} className="partner-row" aria-label={duplicate ? undefined : "Clients and partners"} aria-hidden={duplicate || undefined}>
          {partners.map(([key, name]) => <li className="partner" key={key}>
            <Image src={media(key)} width={140} height={80} alt={duplicate ? "" : name} />
          </li>)}
        </ul>)}
      </div>
    </div>
  </div></section>;
}

function Talent() {
  return <section className="talent section" id="talent"><div className="shell split">
    <div>
      <h2 className="eyebrow">The People We Bring</h2>
      <p className="talent-stat"><strong>200+</strong><span>Talents</span><em>across the globe.</em></p>
      <ul className="talent-categories" aria-label="Talent categories">{talent.map((name) => <li key={name}>{name}</li>)}</ul>
    </div>
    <div className="talent-booking">
      <p className="talent-tagline">Diverse by design. Global by default.</p>
      <p className="intro-copy">Artist &amp; Talent Booker for Film, Commercial, Brands, Marketing Campaigns.</p>
      <a className="button gold" href="#contact" onClick={() => window.dispatchEvent(new Event("talent-enquiry"))}>Enquire About Talent <Arrow /></a>
      <div className="photo talent-photo"><Photo name="talent-dj" alt="DJ at a mixing desk under string lights" /></div>
    </div>
  </div></section>;
}

function Contact() {
  const [service, setService] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "success" | "error"; message: string }>({ type: "idle", message: "" });
  useEffect(() => {
    const selectTalent = () => setService(services[2].name);
    window.addEventListener("talent-enquiry", selectTalent);
    return () => window.removeEventListener("talent-enquiry", selectTalent);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ type: "sending", message: "Sending your enquiry…" });
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const result = await response.json();
      if (!response.ok) {
        setStatus({ type: "error", message: result.message });
        return;
      }
      form.reset();
      setService("");
      setStatus({ type: "success", message: "Your enquiry was sent. Thank you for getting in touch." });
    } catch {
      setStatus({ type: "error", message: "Your enquiry could not be sent. Please try again or contact us by email." });
    }
  }
  return <section className="contact section" id="contact"><div className="shell split">
    <div><Heading label="Contact">Tell Us<br />The <em>idea.</em></Heading>
      <address><a href={`mailto:${email}`}>{email}</a><span>SHAMS, Sharjah Media City<br />Sharjah, UAE</span><a href="https://www.elevenangles.com">www.elevenangles.com ↗</a></address>
    </div>
    <form onSubmit={submit} className="contact-form">
      <div className="form-grid">
        <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Mobile number<input name="phone" type="tel" autoComplete="tel" required maxLength={24} pattern="[+0-9 .\(\)\-]{7,24}" /></label>
        <label>Service of interest<select name="service" required value={service} onChange={(event) => setService(event.target.value)}><option value="">Select a service</option>{services.map(({ name }) => <option key={name}>{name}</option>)}<option>Other enquiry</option></select></label>
      </div>
      <label>Message<textarea name="message" rows={4} required minLength={10} maxLength={3000} /></label>
      <div className="honeypot" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="button gold" type="submit" disabled={status.type === "sending"}>Send Enquiry <Arrow /></button>
      <p className="form-status" role="status">{status.message}</p>
    </form>
  </div></section>;
}

export default function Home() {
  return <MotionConfig reducedMotion="user">
    <div id="top"><a href="#main" className="skip">Skip to content</a><Header />
    <main id="main">
      <Hero />
      <section className="about section" id="about"><div className="shell split">
        <div><Heading label="About TEAM">Creativity<br />Without <em>Boundaries.</em></Heading><motion.div {...reveal} className="intro-copy"><p>TEAM Communications is a strategic multimedia and creative agency founded in 2024 by Filipino creatives who call the UAE home.</p><p>We bring a Filipino perspective and an international outlook to campaigns, concerts, branded content and experiences shaped by the cultures they speak to.</p><a className="text-link" href="#services">Get to know our services ↗</a></motion.div></div>
        <motion.div {...reveal} className="photo about-photo"><Photo name="about-media" alt="Cameras, audio gear and a tablet displaying AI Marketing &amp; Media" /></motion.div>
      </div></section>
      <Work /><Services /><Partners /><Talent />
      <section className="impact section"><div className="shell split"><div><Heading label="Community">Angles of <em>Impact.</em></Heading><p className="intro-copy">Our community initiative supports creative empowerment through mentorship, cultural collaboration, community engagement and grassroots initiatives. We aim to make room for underrepresented voices in the creative industry.</p></div><div className="photo impact-photo"><Photo name="impact" /></div></div></section>
      <Contact />
    </main>
    <footer className="footer"><div className="shell footer-inner"><div className="footer-brands"><Image src={media("team")} width={100} height={42} alt="TEAM Communications" /><Image src={media("eleven")} width={100} height={60} alt="The Eleven Angles Multimedia" /></div><a href={`mailto:${email}`}>{email}</a><a href="https://www.facebook.com/p/The-Eleven-Angles-Multimedia-61563722456214/">Facebook ↗</a><a href="#top">Back to top ↑</a><small>© {new Date().getFullYear()} TEAM Communications</small></div></footer>
    <a className="whatsapp" href={whatsappLink} aria-label="Contact TEAM on WhatsApp"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.3-4.1A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 8c-1 0-1.2 1.3-.7 2.4.8 1.8 2.4 3.3 4.1 4.1 1.5.7 2.8.5 3.2-.5.2-.5-.7-1-1.8-1.4-.3-.1-.7.6-1 .6-.7 0-2.4-1.6-2.6-2.3-.1-.4.6-.6.5-1C10.3 8.7 9.5 8 9 8Z" fill="currentColor"/></svg></a>
    </div>
  </MotionConfig>;
}

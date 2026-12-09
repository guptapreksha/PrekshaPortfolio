import { ArrowUpRight, Download, Sparkles, Smartphone, Mail, MapPin, Code2, Phone, Globe, Bot, Server, Check, ExternalLink, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { Nav, Reveal, Spot } from "@/components/Ui";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import StepSlider from "@/components/StepSlider";
import ContactForm from "@/components/ContactForm";
import {
  profile, /* stats, */ marquee, about, projects, skills, experience,
  process, aiWorkflow, certificates, contact,
} from "@/data/content";

const domainIcons = { web: Globe, server: Server, mobile: Smartphone, ai: Bot };

// "2025-08" → months since; end null = today. Returns e.g. "1 yr 5 mos" (both months counted).
function duration(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(total / 12), m = total % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

// Turns **text** into <b>text</b> for the experience bullet points.
function rich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

export default function Home() {
  return (
    <main id="top">
      <div className="bg-grid" />
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="orb a" /><div className="orb b" />
        <div className="container hero-grid">
          <Reveal y={36} className="hero-card">
            <Reveal delay={0.05}><div className="status">{profile.status}</div></Reveal>
            <Reveal delay={0.12}>
              <h1 className="display">
                I'm <em>{profile.firstName}</em>, a Full&nbsp;Stack developer building apps people <em>enjoy</em>.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="lead">{profile.intro}</p>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="cta-row">
                <a href="#work" className="btn primary">View my work <ArrowUpRight size={18} /></a>
                {/* Resume — hidden until the PDF exists in /public (see data/content.js)
                <a href={profile.resume} className="btn ghost">Resume <Download size={17} /></a> */}
                <a href="#contact" className="btn ghost">Get in touch <Mail size={16} /></a>
              </div>
            </Reveal>
            <Reveal delay={0.34}>
              <div className="hero-foot">
                <div className="sq-row">
                  <a className="sq-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
                  <a className="sq-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
                  <a className="sq-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
                </div>
              </div>
            </Reveal>
            {/* Stats — hidden. To show again: un-comment `stats` in data/content.js, add it back to the import above, and restore this block.
            <Reveal delay={0.4}>
              <div className="stats">
                {stats.map((s) => (<div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>))}
              </div>
            </Reveal> */}
          </Reveal>

          <Reveal delay={0.2} y={40} className="hero-visual">
            <div className="window">
              <div className="window-bar"><i /><i /><i /><small>preksha.config.js</small></div>
              <pre className="code">{`const `}<span className="k">preksha</span>{` = {
  `}<span className="t">role</span>{`:     `}<span className="s">"Full Stack · React · App Dev"</span>{`,
  `}<span className="t">web</span>{`:      [`}<span className="s">"React"</span>{`, `}<span className="s">"TypeScript"</span>{`],
  `}<span className="t">mobile</span>{`:   [`}<span className="s">"React Native"</span>{`, `}<span className="s">"Expo"</span>{`],
  `}<span className="t">backend</span>{`:  [`}<span className="s">"Node"</span>{`, `}<span className="s">"FastAPI"</span>{`],
  `}<span className="t">ai</span>{`:       [`}<span className="s">"Claude Code"</span>{`, `}<span className="s">"Cursor"</span>{`],
  `}<span className="t">coffee</span>{`:   `}<span className="k">true</span>{`,
};`}</pre>
            </div>
            <div className="float-card one"><div className="ic"><Smartphone size={17} /></div><div>Cross-platform<small>iOS · Android · Web</small></div></div>
            <div className="float-card two"><div className="ic"><Sparkles size={17} /></div><div>AI-integrated<small>Prompt workflows</small></div></div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="container">
          <div className="about-top">
            <Reveal y={36} className="about-photo">
              <figure>
                <Image src="/profilePhoto.png" alt={`Portrait of ${profile.name}`} width={1122} height={1402} sizes="(max-width: 760px) 70vw, 340px" />
                <figcaption><b>{profile.name}</b></figcaption>
              </figure>
            </Reveal>
            <div>
              <div className="sec-head"><Reveal><span className="eyebrow">About</span></Reveal><Reveal delay={0.08}><h2 className="display">{about.heading}</h2></Reveal></div>
              <Reveal className="about-intro">{about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</Reveal>
            </div>
          </div>
          <div className="domains">
            {about.domains.map((d, i) => {
              const Icon = domainIcons[d.icon];
              return (
                <Reveal key={d.title} delay={i * 0.08}>
                  <div className="domain">
                    <div className="domain-head">
                      <div className="ic"><Icon size={19} /></div>
                      <div><h3>{d.title}</h3><small>{d.subtitle}</small></div>
                    </div>
                    <ul>{d.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">Featured work</span></Reveal><Reveal delay={0.08}><h2 className="display">Production builds across mobile &amp; web.</h2></Reveal></div>
          <div className="projects">
            {projects.map((p, i) => {
              const links = [
                p.liveUrl && { label: "Website", href: p.liveUrl },
                p.appStoreUrl && { label: "App Store", href: p.appStoreUrl },
                p.playStoreUrl && { label: "Google Play", href: p.playStoreUrl },
              ].filter(Boolean);
              const mobile = p.platform === "mobile";
              return (
                <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                  <Spot className="project">
                    <div className="p-banner">
                      <span className="p-type">{mobile ? "Mobile app" : "Web"}</span>
                      {mobile ? <Smartphone size={54} strokeWidth={1.6} /> : <Globe size={54} strokeWidth={1.6} />}
                      {links[0] && <a className="p-ext" href={links[0].href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><ExternalLink size={18} /></a>}
                    </div>
                    <div className="p-body">
                      <div className="p-head">
                        <div><h3>{p.title}</h3><span className="p-kind">{p.kind}</span></div>
                        {p.inDevelopment
                          ? <span className="p-live dev">IN DEVELOPMENT</span>
                          : (p.live || links.length > 0) && <span className="p-live">LIVE</span>}
                      </div>
                      <p>{p.blurb}</p>
                      <h4 className="p-label">Key features</h4>
                      <ul className="p-features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                      <div className="p-foot">
                        {links.length > 0 && (
                          <div className="p-links">{links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer"><ExternalLink size={14} />{l.label}</a>)}</div>
                        )}
                        <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                      </div>
                    </div>
                  </Spot>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">Skills</span></Reveal><Reveal delay={0.08}><h2 className="display">Skills &amp; domain expertise.</h2></Reveal></div>
          <div className="skills-grid">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={(i % 4) * 0.07}>
                <div className="skill-card">
                  <h3>{g.group}</h3>
                  <p>{g.description}</p>
                  <div className="skill-tags">
                    {g.items.map((it) => <span key={it.name}>{it.name}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">Experience</span></Reveal><Reveal delay={0.08}><h2 className="display">Where I've been building.</h2></Reveal></div>
          <div className="timeline">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.08}>
                <div className={`t-item ${e.end ? "" : "current"}`}>
                  <article className="xp-card">
                    <header className="xp-head">
                      <div className="xp-logo" aria-hidden="true">{e.company.charAt(0)}</div>
                      <div className="xp-title">
                        <h3>{e.role}</h3>
                        <span className="co">{e.company}</span>
                      </div>
                      <div className="xp-meta">
                        {!e.end && <span className="xp-now">Current</span>}
                        <span><Calendar size={14} />{e.period}</span>
                        <span><Clock size={14} />{duration(e.start, e.end)}</span>
                        <span><MapPin size={14} />{e.place}</span>
                      </div>
                    </header>
                    <p className="xp-summary">{e.summary}</p>
                    <ul className="xp-points">{e.points.map((p) => <li key={p}>{rich(p)}</li>)}</ul>
                    <h4 className="xp-label">Tech stack</h4>
                    <div className="chips">{e.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process">
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">Process</span></Reveal><Reveal delay={0.08}><h2 className="display">{process.heading}</h2></Reveal><Reveal delay={0.12}><p className="lead">{process.lead}</p></Reveal></div>
          <Reveal delay={0.1}><StepSlider steps={process.steps} /></Reveal>
        </div>
      </section>

      {/* AI WORKFLOW */}
      <section id="ai-workflow" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">AI workflow</span></Reveal><Reveal delay={0.08}><h2 className="display">{aiWorkflow.heading}</h2></Reveal><Reveal delay={0.12}><p className="lead">{aiWorkflow.lead}</p></Reveal></div>
          <div className="ai-grid">
            {aiWorkflow.items.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="ai-card">
                  <div className="ai-top"><span className="chip">{a.tool}</span><small>{a.category}</small></div>
                  <b className="ai-gain">{a.gain}</b>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <p className="ai-example">{a.example}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates">
        <div className="container">
          <div className="sec-head"><Reveal><span className="eyebrow">Certificates</span></Reveal><Reveal delay={0.08}><h2 className="display">Certifications &amp; credentials.</h2></Reveal></div>
          <div className="cert-grid">
            {certificates.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.08}>
                <article className="cert-card">
                  <a className="cert-photo" href={c.image} target="_blank" rel="noreferrer" aria-label={`Open ${c.title} certificate image`}>
                    <Image src={c.image} alt={`${c.title} certificate, ${c.issuer}`} fill sizes="(max-width: 640px) 100vw, 240px" />
                    <span className="cert-zoom"><ExternalLink size={22} /></span>
                  </a>
                  <div className="cert-body">
                    <span className="cert-issuer">{c.issuer} · {c.date}</span>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <ul className="cert-tags">{c.tags.map((t) => <li key={t}><Check size={12} />{t}</li>)}</ul>
                    <a className="cert-btn" href={c.url || c.image} target="_blank" rel="noreferrer">View Certificate <ExternalLink size={15} /></a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="contact-box">
              <h2 className="contact-title">Get In Touch</h2>
              <div className="contact-grid">
                <div className="contact-info">
                  <p className="contact-lead">{contact.lead}</p>
                  <a className="contact-card" href={`mailto:${profile.email}`}>
                    <span className="contact-ic"><Mail size={20} /></span>
                    <span><small>Email</small>{profile.email}</span>
                  </a>
                  <a className="contact-card" href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>
                    <span className="contact-ic"><Phone size={20} /></span>
                    <span><small>Phone</small>{profile.phone}</span>
                  </a>
                  <a className="contact-card" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                    <span className="contact-ic"><LinkedinIcon width={19} height={19} /></span>
                    <span><small>LinkedIn</small>{profile.links.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
                  </a>
                  <a className="contact-card" href={profile.links.github} target="_blank" rel="noreferrer">
                    <span className="contact-ic"><GithubIcon width={19} height={19} /></span>
                    <span><small>GitHub</small>{profile.links.github.replace(/^https?:\/\//, "")}</span>
                  </a>
                </div>
                <ContactForm to={profile.email} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <div className="container">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>{profile.role}</span>
        </div>
      </footer>
    </main>
  );
}

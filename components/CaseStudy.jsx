"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";

// "Case study" link on a project card that opens a full write-up in a modal.
export default function CaseStudy({ project }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const cs = project.caseStudy;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className="p-link" onClick={() => setOpen(true)}>
        Case study <ArrowUpRight size={16} />
      </button>

      {open && (
        <div className="cs-backdrop" onClick={() => setOpen(false)}>
          <div
            className="cs-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`cs-${project.slug}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} className="icon-btn cs-close" onClick={() => setOpen(false)} aria-label="Close case study">
              <X size={17} />
            </button>

            <span className="eyebrow">{project.kind}</span>
            <h2 id={`cs-${project.slug}`} className="display">{project.title}</h2>
            <p className="cs-overview">{cs.overview}</p>

            <div className="cs-two">
              <div><h3>The problem</h3><p>{cs.problem}</p></div>
              <div><h3>The solution</h3><p>{cs.solution}</p></div>
            </div>

            <h3>Key features</h3>
            <ul className="cs-list">{cs.keyFeatures.map((f) => <li key={f}>{f}</li>)}</ul>

            {/* every section below is optional: leave it out of data/content.js and it isn't shown */}
            {(cs.challenges?.length || cs.architecture?.length) ? (
              <div className="cs-two">
                {cs.challenges?.length > 0 && <div><h3>Challenges solved</h3><ul className="cs-list">{cs.challenges.map((c) => <li key={c}>{c}</li>)}</ul></div>}
                {cs.architecture?.length > 0 && <div><h3>Architecture</h3><ul className="cs-list">{cs.architecture.map((a) => <li key={a}>{a}</li>)}</ul></div>}
              </div>
            ) : null}

            {cs.results?.length > 0 && (
              <>
                <h3>Results</h3>
                <ul className="cs-list results">{cs.results.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}

            {cs.contribution && <div className="cs-note"><h3>My role & contribution</h3><p>{cs.contribution}</p></div>}
            {cs.lessons && <div className="cs-note"><h3>Lessons learned</h3><p>{cs.lessons}</p></div>}

            <div className="chips">{project.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>

            {(project.githubUrl || project.liveUrl || project.appStoreUrl || project.playStoreUrl) && (
              <div className="cs-links">
                {project.githubUrl && <a className="btn ghost" href={project.githubUrl} target="_blank" rel="noreferrer">Code <GithubIcon width={16} height={16} /></a>}
                {project.liveUrl && <a className="btn primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} /></a>}
                {project.appStoreUrl && <a className="btn primary" href={project.appStoreUrl} target="_blank" rel="noreferrer">App Store <ArrowUpRight size={16} /></a>}
                {project.playStoreUrl && <a className="btn ghost" href={project.playStoreUrl} target="_blank" rel="noreferrer">Google Play <ArrowUpRight size={16} /></a>}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { /* Sun, Moon, */ Menu, X } from "lucide-react"; // Sun/Moon: dark mode disabled
import { navLinks, profile } from "@/data/content";

export function Reveal({ children, delay = 0, y = 28, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Nav() {
  // DARK MODE DISABLED — see app/layout.jsx
  // const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // setTheme(document.documentElement.getAttribute("data-theme") || "dark");
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => { const el = document.querySelector(l.href); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  // const toggle = () => {
  //   const next = theme === "dark" ? "light" : "dark";
  //   setTheme(next);
  //   document.documentElement.setAttribute("data-theme", next);
  //   try { localStorage.setItem("theme", next); } catch (e) {}
  // };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#top" className="logo" aria-label="Home">{profile.firstName}<span>.</span></a>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? "active" : ""}>{l.label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8 }}>
          {/* Theme toggle — dark mode disabled
          <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button> */}
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </>
  );
}

// Card that follows the cursor with a soft spotlight
export function Spot({ children, className }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", e.clientX - r.left + "px");
    ref.current.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return <article ref={ref} onMouseMove={move} className={className}>{children}</article>;
}

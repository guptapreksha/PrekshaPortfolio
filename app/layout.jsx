import "@fontsource-variable/inter";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/content";

export const metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.intro,
  openGraph: { title: `${profile.name} · ${profile.role}`, description: profile.intro, type: "website" },
};
export const viewport = { themeColor: "#e8d8c4" };

// DARK MODE DISABLED — the site always runs in light mode.
// To bring the theme toggle back: restore the script below, set data-theme="dark" on <html>,
// add the <head> script back, and un-comment the toggle in components/Ui.jsx.
// const themeScript = `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      {/* <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head> */}
      <body>{children}</body>
    </html>
  );
}

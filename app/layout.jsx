import "@fontsource-variable/inter";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/content";

// Link previews (WhatsApp, LinkedIn, Slack, X…): title + description below, image = app/opengraph-image.png
// (a 1200×630 screenshot of the hero). metadataBase turns that image path into a full URL.
const shareTitle = `${profile.name} — ${profile.status}`;
const shareText = "Full Stack & Mobile Engineer building React.js/Next.js web apps, Node.js & FastAPI backends and React Native apps for iOS and Android.";

export const metadata = {
  metadataBase: new URL("https://prekshagupta1510.vercel.app"),
  title: shareTitle,
  description: shareText,
  openGraph: { title: shareTitle, description: shareText, url: "/", siteName: profile.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareText },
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

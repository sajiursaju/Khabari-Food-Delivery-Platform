"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Header() {
  const { language, setLanguage } = useLanguage();

  const bn = language === "bn";

  return (
    <header className="bg-[#fffefa]">
      <div className="khabari-container khabari-nav">
        <Link href="/" className="flex items-center gap-3">
          <div className="brand-mark">খা</div>

          <div>
            <div className="brand-name">Khabari</div>
            <div className="text-xs font-semibold tracking-wider text-[#788276]">
              খাবারী · DAILY MEAL, DAILY CARE
            </div>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/">{bn ? "হোম" : "Home"}</Link>
          <Link href="/#meals">{bn ? "আমাদের খাবার" : "Our Meals"}</Link>
          <Link href="/#packages">{bn ? "প্যাকেজ" : "Packages"}</Link>
          <Link href="/#how-it-works">
            {bn ? "যেভাবে কাজ করে" : "How It Works"}
          </Link>
          <Link href="/#contact">{bn ? "যোগাযোগ" : "Contact"}</Link>
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Select language">
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              English
            </button>

            <button
              type="button"
              className={language === "bn" ? "active" : ""}
              onClick={() => setLanguage("bn")}
              aria-pressed={language === "bn"}
            >
              বাংলা
            </button>
          </div>

          <Link href="/login" className="primary-button">
            {bn ? "লগইন" : "Login"} <span>↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
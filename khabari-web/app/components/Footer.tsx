"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { language } = useLanguage();
  const bn = language === "bn";

  return (
    <footer className="footer" id="contact">
      <div className="khabari-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="flex items-center gap-3">
              <div className="brand-mark bg-[#e99a52]">খা</div>

              <div className="text-2xl font-extrabold tracking-tight">
                Khabari
              </div>
            </Link>

            <p>
              {bn
                ? "খাবারী — প্রতিদিনের খাবারকে সহজ, সাশ্রয়ী এবং সুবিধাজনক করে তোলা। যত্নের সাথে ভালো খাবার।"
                : "Khabari — making everyday meals simpler, more affordable and more convenient. Good food, with care."}
            </p>
          </div>

          <div>
            <div className="footer-heading">
              {bn ? "অন্যান্য" : "Explore"}
            </div>

            <div className="footer-links">
              <Link href="/">{bn ? "হোম" : "Home"}</Link>
              <Link href="/#meals">
                {bn ? "আমাদের খাবার" : "Our Meals"}
              </Link>
              <Link href="/#packages">
                {bn ? "খাবারের প্যাকেজ" : "Meal Packages"}
              </Link>
              <Link href="/#how-it-works">
                {bn ? "যেভাবে কাজ করে" : "How It Works"}
              </Link>
            </div>
          </div>

          <div>
            <div className="footer-heading">
              {bn ? "অ্যাকাউন্ট" : "Account"}
            </div>

            <div className="footer-links">
              <Link href="/login">
                {bn ? "কাস্টমার লগইন" : "Customer Login"}
              </Link>
              <Link href="/admin/login">
                {bn ? "অ্যাডমিন লগইন" : "Admin Login"}
              </Link>
            </div>
          </div>

          <div>
            <div className="footer-heading">
              {bn ? "যোগাযোগ" : "Contact"}
            </div>

            <div className="footer-links">
              <span>{bn ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}</span>
              <span>Daily Meal · Daily Care</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Khabari (খাবারী).{" "}
            {bn ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}
          </span>

          <span>Developed by Sajiur Rahman</span>
        </div>
      </div>
    </footer>
  );
}
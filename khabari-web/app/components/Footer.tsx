
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

type IconName =
  | "facebook"
  | "phone"
  | "mail"
  | "map"
  | "mobile"
  | "play"
  | "send";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1Z" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.9L7.7 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.9-.6l2.8.5a2 2 0 0 1 1.7 2Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    case "map":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "mobile":
      return (
        <svg {...common}>
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M10 5h4M11 18h2" />
        </svg>
      );

    case "play":
      return (
        <svg {...common}>
          <path d="m7 4 13 8-13 8V4Z" />
        </svg>
      );

    case "send":
      return (
        <svg {...common}>
          <path d="m22 2-7 20-4-9-9-4 20-7Z" />
          <path d="M22 2 11 13" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Footer() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Email: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:aahar9985@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  }

  return (
    <footer className="footer" id="contact">
      <div className="khabari-container">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="brand-mark bg-[#e99a52]">à¦–à¦¾</div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight">
                  Khabari
                </div>
                <p className="text-xs text-white/60">
                  {isBn
                    ? "à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦°, à¦†à¦ªà¦¨à¦¾à¦° à¦¦à§‹à¦°à¦—à§‹à¦¡à¦¼à¦¾à¦¯à¦¼"
                    : "Fresh meals, delivered to you"}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              {isBn
                ? "à¦–à¦¾à¦¬à¦¾à¦°à¦¿ â€” à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦°à¦•à§‡ à¦¸à¦¹à¦œ, à¦¸à¦¾à¦¶à§à¦°à¦¯à¦¼à§€ à¦à¦¬à¦‚ à¦¸à§à¦¬à¦¿à¦§à¦¾à¦œà¦¨à¦• à¦•à¦°à§‡ à¦¤à§‹à¦²à¦¾à¥¤ à¦¯à¦¤à§à¦¨à§‡à¦° à¦¸à¦¾à¦¥à§‡ à¦­à¦¾à¦²à§‹ à¦–à¦¾à¦¬à¦¾à¦°à¥¤"
                : "Khabari â€” making everyday meals simpler, more affordable and more convenient. Good food, with care."}
            </p>

            <a
              href="https://www.facebook.com/share/1DM1nx9Kwe/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-[#e99a52] hover:bg-[#e99a52] hover:text-[#10251a]"
            >
              <Icon name="facebook" />
            </a>
          </div>

          {/* Explore and Account */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:justify-items-end">
            <div className="w-full lg:max-w-[180px]">
              <h3 className="mb-5 text-base font-bold">
                {isBn ? "à¦à¦•à§à¦¸à¦ªà§à¦²à§‹à¦°" : "Explore"}
              </h3>

              <ul className="space-y-3 text-sm text-white/60">
                <li>
                  <Link href="/" className="hover:text-[#e99a52]">
                    {isBn ? "à¦¹à§‹à¦®" : "Home"}
                  </Link>
                </li>
                <li>
                  <Link href="/#meals" className="hover:text-[#e99a52]">
                    {isBn ? "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦°" : "Our Meals"}
                  </Link>
                </li>
                <li>
                  <Link href="/#packages" className="hover:text-[#e99a52]">
                    {isBn ? "à¦–à¦¾à¦¬à¦¾à¦°à§‡à¦° à¦ªà§à¦¯à¦¾à¦•à§‡à¦œ" : "Meal Packages"}
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-[#e99a52]">
                    {isBn ? "à¦¯à§‡à¦­à¦¾à¦¬à§‡ à¦•à¦¾à¦œ à¦•à¦°à§‡" : "How It Works"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="w-full lg:max-w-[180px]">
              <h3 className="mb-5 text-base font-bold">
                {isBn ? "à¦…à§à¦¯à¦¾à¦•à¦¾à¦‰à¦¨à§à¦Ÿ" : "Account"}
              </h3>

              <ul className="space-y-3 text-sm text-white/60">
                <li>
                  <Link href="/login" className="hover:text-[#e99a52]">
                    {isBn ? "à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦° à¦²à¦—à¦‡à¦¨" : "Customer Login"}
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-[#e99a52]">
                    {isBn ? "à¦°à§‡à¦œà¦¿à¦¸à§à¦Ÿà¦¾à¦°" : "Register"}
                  </Link>
                </li>
                <li>
                  <Link href="/admin/login" className="hover:text-[#e99a52]">
                    {isBn ? "à¦…à§à¦¯à¦¾à¦¡à¦®à¦¿à¦¨ à¦²à¦—à¦‡à¦¨" : "Admin Login"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: 3 + 6 + 3 Columns */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Khabari App - 3 Columns */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-xl lg:col-span-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e99a52] text-[#10251a]">
                  <Icon name="mobile" className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    {isBn ? "à¦–à¦¾à¦¬à¦¾à¦°à¦¿ à¦…à§à¦¯à¦¾à¦ª" : "Khabari App"}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/55">
                    {isBn
                      ? "à¦†à¦ªà¦¨à¦¾à¦° à¦–à¦¾à¦¬à¦¾à¦°, à¦à¦• à¦Ÿà§à¦¯à¦¾à¦ªà§‡à¦‡"
                      : "Your meals, one tap away"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-white/65">
                {isBn
                  ? "à¦®à§‹à¦¬à¦¾à¦‡à¦² à¦¥à§‡à¦•à§‡à¦‡ à¦¸à¦¹à¦œà§‡ à¦†à¦ªà¦¨à¦¾à¦° à¦ªà¦›à¦¨à§à¦¦à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦° à¦…à¦°à§à¦¡à¦¾à¦° à¦•à¦°à§à¦¨à¥¤"
                  : "Order your favorite meals easily from your mobile phone."}
              </p>
            </div>

            <div className="mt-6 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3.5 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                <Icon name="play" className="h-6 w-6 text-[#e99a52]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">Google Play</p>
                <p className="text-xs text-white/50">
                  {isBn ? "à¦¶à§€à¦˜à§à¦°à¦‡ à¦†à¦¸à¦›à§‡" : "Coming Soon"}
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[#e99a52]/15 px-2.5 py-1 text-xs font-semibold text-[#e99a52]">
                {isBn ? "à¦¶à§€à¦˜à§à¦°à¦‡" : "Soon"}
              </span>
            </div>
          </div>

          {/* Contact Form - 6 Columns */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-xl lg:col-span-6">
            <h3 className="text-lg font-bold">
              {isBn ? "à¦¯à§‹à¦—à¦¾à¦¯à§‹à¦— à¦•à¦°à§à¦¨" : "Contact Us"}
            </h3>

            <p className="mt-1 text-sm text-white/55">
              {isBn
                ? "à¦†à¦ªà¦¨à¦¾à¦° à¦®à¦¤à¦¾à¦®à¦¤ à¦¬à¦¾ à¦ªà§à¦°à¦¶à§à¦¨ à¦†à¦®à¦¾à¦¦à§‡à¦° à¦ªà¦¾à¦ à¦¾à¦¨à¥¤"
                : "Have a question or feedback? Send us a message."}
            </p>

            <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={isBn ? "à¦¬à¦¿à¦·à¦¯à¦¼" : "Subject"}
                  className="w-full rounded-lg border border-white/10 bg-[#10251a] px-3.5 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#e99a52]"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isBn ? "à¦†à¦ªà¦¨à¦¾à¦° à¦‡à¦®à§‡à¦‡à¦²" : "Your Email"}
                  className="w-full rounded-lg border border-white/10 bg-[#10251a] px-3.5 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#e99a52]"
                />
              </div>

              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isBn ? "à¦†à¦ªà¦¨à¦¾à¦° à¦¬à¦¾à¦°à§à¦¤à¦¾ à¦²à¦¿à¦–à§à¦¨..." : "Write your message..."}
                className="w-full resize-none rounded-lg border border-white/10 bg-[#10251a] px-3.5 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#e99a52]"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#e99a52] px-7 py-3 text-sm font-bold text-[#10251a] transition hover:bg-[#f3ae70]"
                >
                  {isBn ? "à¦ªà¦¾à¦ à¦¾à¦¨" : "Submit"}
                  <Icon name="send" className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Contact Details - 3 Columns */}
          <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-3">
            <h3 className="mb-5 text-base font-bold">
              {isBn ? "à¦¯à§‹à¦—à¦¾à¦¯à§‹à¦—à§‡à¦° à¦¤à¦¥à§à¦¯" : "Contact Details"}
            </h3>

            <ul className="space-y-4 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-[#e99a52]" />
                <a href="tel:+8801736009985" className="hover:text-[#e99a52]">
                  +880 1736-009985
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-[#e99a52]" />
                <a
                  href="mailto:aahar9985@gmail.com"
                  className="break-all hover:text-[#e99a52]"
                >
                  aahar9985@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-[#e99a52]" />
                <span className="leading-6">
                  {isBn
                    ? "à¦°à§‹à¦¡ à§¨, à¦¨à¦¬à§€à¦¨à¦—à¦° à¦¹à¦¾à¦‰à¦œà¦¿à¦‚, à¦¢à¦¾à¦•à¦¾ à¦‰à¦¦à§à¦¯à¦¾à¦¨, à¦¢à¦¾à¦•à¦¾-à§§à§¨à§¦à§­, à¦¬à¦¾à¦‚à¦²à¦¾à¦¦à§‡à¦¶"
                    : "Road 2, Nabinagar Housing, Dhaka Uddan, Dhaka-1207, Bangladesh"}
                </span>
              </li>
            </ul>

            <a
              href="https://www.facebook.com/share/1DM1nx9Kwe/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 text-sm text-[#e99a52] hover:underline"
            >
              {isBn ? "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦«à§‡à¦¸à¦¬à§à¦• à¦ªà§‡à¦œ" : "Visit Our Facebook Page"} â†—
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/45">
            Â© {2026} Khabari (à¦–à¦¾à¦¬à¦¾à¦°à§€).{" "}
            {isBn ? "à¦¸à¦°à§à¦¬à¦¸à§à¦¬à¦¤à§à¦¬ à¦¸à¦‚à¦°à¦•à§à¦·à¦¿à¦¤à¥¤" : "All rights reserved."}
          </p>

          <p className="text-xs text-white/45">
            {isBn ? "à¦¤à§ˆà¦°à¦¿ à¦•à¦°à§‡à¦›à§‡à¦¨" : "Developed by"}{" "}
            <span className="font-semibold text-[#e99a52]">
              Sajiur Rahman
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}


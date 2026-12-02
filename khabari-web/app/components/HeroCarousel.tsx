"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

type Slide = {
  id: number;
  title: string;
  title_bn?: string;
  description?: string;
  description_bn?: string;
  image_url: string;
  button_text?: string;
  button_text_bn?: string;
  button_url?: string;
};

export default function HeroCarousel() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  const API = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
  ).replace(/\/$/, "");

  useEffect(() => {
    const loadSlides = async () => {
      try {
        const response = await fetch(`${API}/carousel/active`);
        if (!response.ok) throw new Error("Failed to load slides");

        const data = await response.json();
        setSlides(Array.isArray(data) ? data : data.slides || []);
      } catch (error) {
        console.error("Carousel loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSlides();
  }, [API]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const imageUrl = (url: string) =>
    url.startsWith("http")
      ? url
      : `${API.replace(/\/api$/, "")}${url}`;

  if (loading) {
    return (
      <section className="hero-section">
        <div className="khabari-container">
          <div className="full-hero loading-hero">
            <h1>{bn ? "à¦²à§‹à¦¡ à¦¹à¦šà§à¦›à§‡..." : "Loading delicious meals..."}</h1>
          </div>
        </div>
      </section>
    );
  }

  const fallback = !slides.length;
  const slide = fallback ? null : slides[currentSlide];

  const title = fallback
    ? bn
      ? "à¦­à¦¾à¦²à§‹ à¦–à¦¾à¦¬à¦¾à¦°à¥¤ à¦¸à§à¦¨à§à¦¦à¦° à¦¦à¦¿à¦¨à¥¤ à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à¥¤"
      : "Good food. Better days. Every day."
    : bn
      ? slide!.title_bn || slide!.title
      : slide!.title;

  const description = fallback
    ? bn
      ? "à¦†à¦ªà¦¨à¦¾à¦° à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à§‡à¦° à¦¦à§à¦ªà§à¦°à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦° à¦à¦–à¦¨ à¦†à¦°à¦“ à¦¸à¦¹à¦œà¥¤"
      : "Your everyday lunch, made simple. Enjoy delicious, affordable meals."
    : bn
      ? slide!.description_bn || slide!.description
      : slide!.description;

  const buttonText = fallback
    ? bn
      ? "à¦–à¦¾à¦¬à¦¾à¦°à§‡à¦° à¦ªà§à¦¯à¦¾à¦•à§‡à¦œ à¦¦à§‡à¦–à§à¦¨"
      : "Explore Meal Packages"
    : bn
      ? slide!.button_text_bn || slide!.button_text || "à¦†à¦°à¦“ à¦œà¦¾à¦¨à§à¦¨"
      : slide!.button_text || "Explore Now";

  const buttonUrl = fallback ? "/#packages" : slide!.button_url;

  const backgroundImage = fallback
    ? ""
    : imageUrl(slide!.image_url);

  return (
    <section className="hero-section">
      <div className="khabari-container">

        <div
          className="full-hero"
          key={fallback ? "fallback" : slide!.id}
          style={
            backgroundImage
              ? { backgroundImage: `url("${backgroundImage}")` }
              : undefined
          }
        >
          <div className="hero-overlay" />

          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {bn
                ? "à¦†à¦ªà¦¨à¦¾à¦° à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à§‡à¦° à¦œà¦¨à§à¦¯ à¦¤à¦¾à¦œà¦¾ à¦–à¦¾à¦¬à¦¾à¦°"
                : "FRESH MEALS, MADE FOR YOUR DAY"}
            </div>

            <h1 className="hero-title">
              {title}
            </h1>

            {description && (
              <p className="hero-description">
                {description}
              </p>
            )}

            <div className="hero-actions">
              <Link href={buttonUrl || "/#packages"} className="primary-button">
                {buttonText} â†’
              </Link>

              <Link href="/#meals" className="secondary-button">
                {bn ? "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦° à¦¦à§‡à¦–à§à¦¨" : "Discover Our Meals"}
              </Link>
            </div>

            <div className="hero-note">
              âœ“{" "}
              {bn
                ? "à¦¸à¦¾à¦¶à§à¦°à¦¯à¦¼à§€ à¦–à¦¾à¦¬à¦¾à¦° Â· à¦¸à¦¹à¦œ à¦…à¦°à§à¦¡à¦¾à¦° Â· à¦¯à¦¤à§à¦¨à§‡à¦° à¦¸à¦¾à¦¥à§‡ à¦¤à§ˆà¦°à¦¿"
                : "Affordable daily meals Â· Convenient ordering Â· Made with care"}
            </div>
          </div>

          <div className="floating-note">
            <strong>{bn ? "à¦–à¦¾à¦¬à¦¾à¦°à§€" : "Khabari"}</strong>
            <span>
              {bn ? "à¦†à¦ªà¦¨à¦¾à¦° à¦ªà§à¦°à¦¤à¦¿à¦¦à¦¿à¦¨à§‡à¦° à¦–à¦¾à¦¬à¦¾à¦°" : "Your everyday meals"}
            </span>
          </div>
        </div>

        {!fallback && slides.length > 1 && (
          <div className="carousel-controls">
            <button
              type="button"
              onClick={() =>
                setCurrentSlide(
                  (currentSlide - 1 + slides.length) % slides.length
                )
              }
              aria-label="Previous slide"
            >
              â†
            </button>

            <div className="carousel-dots">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={currentSlide === index ? "active" : ""}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setCurrentSlide((currentSlide + 1) % slides.length)
              }
              aria-label="Next slide"
            >
              â†’
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .full-hero {
          position: relative;
          width: 100%;
          min-height: 560px;
          display: flex;
          align-items: center;
          overflow: hidden;
          border-radius: 24px;
          background-color: #263b27;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          animation: fadeIn 0.7s ease;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.78) 0%,
            rgba(0, 0, 0, 0.62) 42%,
            rgba(0, 0, 0, 0.20) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: 62%;
          max-width: 700px;
          padding: 65px 55px;
          color: white;
          animation: fadeIn 0.7s ease;
        }

        .hero-content .eyebrow {
          color: #fff;
        }

        .hero-content .hero-title {
          color: white;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.12;
          margin: 20px 0;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .hero-content .hero-description {
          color: rgba(255, 255, 255, 0.92);
          font-size: 17px;
          line-height: 1.8;
          max-width: 540px;
        }

        .hero-content .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 28px;
        }

        .hero-content .secondary-button {
          color: white;
          border-color: rgba(255, 255, 255, 0.8);
        }

        .hero-content .hero-note {
          color: white;
          margin-top: 28px;
          font-size: 13px;
        }

        .floating-note {
          position: absolute;
          right: 24px;
          bottom: 24px;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 12px 18px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.94);
          color: #176b3a;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          backdrop-filter: blur(8px);
        }

        .floating-note span {
          font-size: 11px;
        }

        .loading-hero {
          justify-content: center;
          padding: 30px;
          color: white;
        }

        .carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 22px 0 10px;
        }

        .carousel-controls > button {
          width: 42px;
          height: 42px;
          border: 1px solid #dce5dc;
          border-radius: 50%;
          background: white;
          color: #176b3a;
          font-size: 20px;
          cursor: pointer;
          transition: 0.2s;
        }

        .carousel-controls > button:hover {
          background: #176b3a;
          color: white;
        }

        .carousel-dots {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .carousel-dots button {
          width: 9px;
          height: 9px;
          border: 0;
          border-radius: 20px;
          background: #cbd5cb;
          cursor: pointer;
          transition: 0.3s;
        }

        .carousel-dots button.active {
          width: 28px;
          background: #176b3a;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @media (max-width: 640px) {
          .full-hero {
            min-height: 470px;
            border-radius: 15px;
            background-position: center;
          }

          .hero-overlay {
            background: linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.76) 0%,
              rgba(0, 0, 0, 0.56) 65%,
              rgba(0, 0, 0, 0.30) 100%
            );
          }

          .hero-content {
            width: 100%;
            max-width: 100%;
            padding: 35px 22px;
          }

          .hero-content .eyebrow {
            font-size: 10px;
          }

          .hero-content .hero-title {
            font-size: clamp(29px, 8vw, 42px);
            line-height: 1.18;
            margin: 15px 0;
          }

          .hero-content .hero-description {
            font-size: 13px;
            line-height: 1.65;
          }

          .hero-content .hero-actions {
            gap: 10px;
            margin-top: 20px;
          }

          .hero-content .hero-actions a {
            font-size: 12px;
            padding: 10px 13px;
          }

          .hero-content .hero-note {
            font-size: 10px;
            line-height: 1.6;
            margin-top: 18px;
          }

          .floating-note {
            right: 10px;
            bottom: 10px;
            padding: 8px 11px;
          }

          .floating-note strong {
            font-size: 12px;
          }

          .floating-note span {
            font-size: 9px;
          }

          .carousel-controls {
            padding-top: 16px;
          }
        }

        @media (max-width: 380px) {
          .full-hero {
            min-height: 430px;
          }

          .hero-content {
            padding: 28px 16px;
          }

          .hero-content .hero-title {
            font-size: 28px;
          }

          .hero-content .hero-description {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}

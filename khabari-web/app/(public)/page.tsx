"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../components/LanguageProvider";

const meals = [
  {
    name: "Economy Meal",
    bnName: "ইকোনমি মিল",
    category: "Affordable Everyday Meal",
    bnCategory: "সাশ্রয়ী প্রতিদিনের খাবার",
    description: "Rice, dal, seasonal bhorta and your choice of egg or fish.",
    bnDescription: "ভাত, ডাল, মৌসুমি ভর্তা এবং আপনার পছন্দের ডিম অথবা মাছ।",
    price: "৳80",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=85",
  },
  {
    name: "Standard Meal",
    bnName: "স্ট্যান্ডার্ড মিল",
    category: "Balanced Daily Lunch",
    bnCategory: "পরিপূর্ণ প্রতিদিনের দুপুরের খাবার",
    description: "Rice, fresh vegetables, dal and your choice of fish or chicken.",
    bnDescription: "ভাত, তাজা সবজি, ডাল এবং আপনার পছন্দের মাছ অথবা মুরগি।",
    price: "৳120",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=85",
  },
  {
    name: "Friday Special",
    bnName: "শুক্রবার স্পেশাল",
    category: "Special Friday Menu",
    bnCategory: "বিশেষ শুক্রবারের মেনু",
    description: "Choose chicken egg fried rice with salad or a full khasir biryani package.",
    bnDescription: "চিকেন এগ ফ্রাইড রাইস ও সালাদ অথবা সম্পূর্ণ খাসির বিরিয়ানি প্যাকেজ বেছে নিন।",
    price: "৳180",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=85",
  },
];

const packages = [
  {
    name: "Economy",
    bnName: "ইকোনমি",
    subtitle: "Everyday Budget Meal",
    bnSubtitle: "প্রতিদিনের সাশ্রয়ী খাবার",
    price: "৳80",
    description: "A simple, delicious and affordable meal for every day.",
    bnDescription: "প্রতিদিনের জন্য সহজ, সুস্বাদু ও সাশ্রয়ী খাবার।",
    features: ["Fresh steamed rice", "Dal", "Seasonal bhorta", "Choice of egg or fish"],
    bnFeatures: ["গরম ভাত", "ডাল", "মৌসুমি ভর্তা", "ডিম অথবা মাছ"],
  },
  {
    name: "Standard",
    bnName: "স্ট্যান্ডার্ড",
    subtitle: "Complete Daily Lunch",
    bnSubtitle: "সম্পূর্ণ প্রতিদিনের দুপুরের খাবার",
    price: "৳120",
    description: "A balanced lunch with protein and fresh vegetables.",
    bnDescription: "প্রোটিন ও তাজা সবজিসহ একটি পরিপূর্ণ দুপুরের খাবার।",
    features: ["Fresh steamed rice", "Seasonal vegetables", "Dal", "Choice of fish or chicken"],
    bnFeatures: ["গরম ভাত", "মৌসুমি সবজি", "ডাল", "মাছ অথবা মুরগি"],
    featured: true,
  },
  {
    name: "Friday Special",
    bnName: "শুক্রবার স্পেশাল",
    subtitle: "Special Friday Food",
    bnSubtitle: "শুক্রবারের বিশেষ খাবার",
    price: "৳180",
    description: "Enjoy a special Friday meal with two delicious options.",
    bnDescription: "দুটি সুস্বাদু বিকল্পের মধ্যে আপনার পছন্দের শুক্রবারের খাবার বেছে নিন।",
    features: ["Chicken egg fried rice", "Fresh salad with fried rice option", "OR full khasir biryani package", "Special Friday menu"],
    bnFeatures: ["চিকেন এগ ফ্রাইড রাইস", "ফ্রাইড রাইসের সাথে তাজা সালাদ", "অথবা সম্পূর্ণ খাসির বিরিয়ানি প্যাকেজ", "বিশেষ শুক্রবারের মেনু"],
  },
];

type CarouselSlide = {
  id: number;
  title: string;
  title_bn?: string | null;
  description?: string | null;
  description_bn?: string | null;
  image_url: string;
  button_text?: string | null;
  button_text_bn?: string | null;
  button_url?: string | null;
};

export default function Home() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const API = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
  ).replace(/\/+$/, "");

  const IMAGE_BASE = API.replace(/\/api$/, "");

  useEffect(() => {
    const loadSlides = async () => {
      try {
        const response = await fetch(`${API}/carousel/active`);

        if (!response.ok) {
          throw new Error(`Carousel API error: ${response.status}`);
        }

        const data = await response.json();

        const activeSlides = Array.isArray(data)
          ? data
          : Array.isArray(data.slides)
            ? data.slides
            : [];

        setSlides(activeSlides);
        setCurrentSlide(0);
      } catch (error) {
        console.error("Homepage carousel loading error:", error);
      }
    };

    loadSlides();
  }, [API]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    if (currentSlide >= slides.length && slides.length > 0) {
      setCurrentSlide(0);
    }
  }, [currentSlide, slides.length]);

  const activeSlide = slides[currentSlide];

  const slideImage = activeSlide?.image_url
    ? activeSlide.image_url.startsWith("http")
      ? activeSlide.image_url
      : `${IMAGE_BASE}/${activeSlide.image_url.replace(/^\/+/, "")}`
    : "";

  const title = activeSlide
    ? bn
      ? activeSlide.title_bn || activeSlide.title
      : activeSlide.title
    : bn
      ? "ভালো খাবার। সুন্দর দিন। প্রতিদিন।"
      : "Good food. Better days. Every day.";

  const description = activeSlide
    ? bn
      ? activeSlide.description_bn || activeSlide.description
      : activeSlide.description
    : bn
      ? "আপনার প্রতিদিনের দুপুরের খাবার এখন আরও সহজ। ঘরোয়া খাবারের স্বাদ ও সহজ অর্ডারের সুবিধায় উপভোগ করুন সুস্বাদু এবং সাশ্রয়ী খাবার।"
      : "Your everyday lunch, made simple. Enjoy delicious, affordable meals with the comfort of homemade food and the convenience of easy ordering.";

  const buttonText = activeSlide
    ? bn
      ? activeSlide.button_text_bn || activeSlide.button_text || "আরও জানুন"
      : activeSlide.button_text || "Explore Now"
    : bn
      ? "খাবারের প্যাকেজ দেখুন"
      : "Explore Meal Packages";

  const buttonUrl = activeSlide?.button_url || "/#packages";

  return (
    <main>
      {/* Dynamic Full-Cover Hero Carousel */}
      <section className="hero-section">
        <div className="khabari-container">

          <div
            className="full-cover-hero"
            key={activeSlide?.id || "fallback"}
            style={
              slideImage
                ? { backgroundImage: `url("${slideImage}")` }
                : undefined
            }
          >
            <div className="cover-overlay" />

            <div className="cover-content">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {bn
                  ? "আপনার প্রতিদিনের জন্য তাজা খাবার"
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
                <Link href={buttonUrl} className="primary-button">
                  {buttonText} <span>→</span>
                </Link>

                <Link href="/#meals" className="secondary-button">
                  {bn ? "আমাদের খাবার দেখুন" : "Discover Our Meals"}
                </Link>
              </div>

              <div className="hero-note">
                <span>✓</span>
                {bn
                  ? "সাশ্রয়ী খাবার · সহজ অর্ডার · যত্নের সাথে তৈরি"
                  : "Affordable daily meals · Convenient ordering · Made with care"}
              </div>
            </div>

            <div className="cover-floating-note">
              <strong>{bn ? "খাবারী" : "Khabari"}</strong>
              <span>
                {bn ? "আপনার প্রতিদিনের খাবার" : "Your everyday meals"}
              </span>
            </div>
          </div>

          {/* Carousel Controls */}
          {slides.length > 1 && (
            <div className="carousel-controls">
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide(
                    (currentSlide - 1 + slides.length) % slides.length
                  )
                }
                className="carousel-arrow"
                aria-label="Previous slide"
              >
                ←
              </button>

              <div className="carousel-dots">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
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
                className="carousel-arrow"
                aria-label="Next slide"
              >
                →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-strip">
        <div className="khabari-container trust-grid">
          <div className="trust-item">
            <span className="trust-icon">🍱</span>
            {bn ? "প্রতিদিনের খাবার" : "Everyday Meals"}
          </div>
          <div className="trust-item">
            <span className="trust-icon">৳</span>
            {bn ? "সাশ্রয়ী দাম" : "Affordable Prices"}
          </div>
          <div className="trust-item">
            <span className="trust-icon">🕒</span>
            {bn ? "সহজ অর্ডার" : "Convenient Ordering"}
          </div>
          <div className="trust-item">
            <span className="trust-icon">💚</span>
            {bn ? "যত্নের সাথে তৈরি" : "Made with Care"}
          </div>
        </div>
      </section>

      {/* Meals Section */}
      <section className="section" id="meals">
        <div className="khabari-container">
          <div className="section-heading">
            <div className="eyebrow justify-center">
              <span className="eyebrow-dot" />
              {bn ? "সুস্বাদু খাবারের আয়োজন" : "SOMETHING DELICIOUS"}
            </div>

            <h2>
              {bn
                ? "প্রতিদিন উপভোগ করার মতো খাবার।"
                : "Meals you'll look forward to."}
            </h2>

            <p>
              {bn
                ? "সাশ্রয়ী প্রতিদিনের দুপুরের খাবার থেকে বিশেষ শুক্রবারের খাবার—আপনার পছন্দের খাবার বেছে নিন।"
                : "From affordable everyday lunch to special Friday meals, choose the food you love."}
            </p>
          </div>

          <div className="meal-grid">
            {meals.map((meal) => (
              <article className="meal-card" key={meal.name}>
                <div
                  className="meal-image"
                  role="img"
                  aria-label={bn ? meal.bnName : meal.name}
                  style={{ backgroundImage: `url("${meal.image}")` }}
                />

                <div className="meal-content">
                  <span className="meal-tag">
                    {bn ? meal.bnCategory : meal.category}
                  </span>

                  <h3>{bn ? meal.bnName : meal.name}</h3>

                  <p>{bn ? meal.bnDescription : meal.description}</p>

                  <div className="meal-bottom">
                    <div className="meal-price">
                      {meal.price} <small>{bn ? "/ খাবার" : "/ meal"}</small>
                    </div>

                    <Link href="/login" className="meal-order">
                      {bn ? "অর্ডার করুন" : "Order now"} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="section packages-section" id="packages">
        <div className="khabari-container">
          <div className="section-heading">
            <div className="eyebrow justify-center">
              <span className="eyebrow-dot" />
              {bn ? "সহজ ও স্বচ্ছ মূল্য" : "SIMPLE, HONEST PRICING"}
            </div>

            <h2>
              {bn
                ? "আপনার পছন্দের খাবার বেছে নিন।"
                : "Find your everyday favourite."}
            </h2>

            <p>
              {bn
                ? "ইকোনমি, স্ট্যান্ডার্ড এবং শুক্রবার স্পেশাল প্যাকেজ থেকে বেছে নিন।"
                : "Choose from our Economy, Standard and Friday Special meal packages."}
            </p>
          </div>

          <div className="package-grid">
            {packages.map((item) => (
              <article
                className={`package-card ${item.featured ? "featured" : ""}`}
                key={item.name}
              >
                {item.featured && (
                  <span className="popular-label">
                    {bn ? "জনপ্রিয় পছন্দ" : "POPULAR CHOICE"}
                  </span>
                )}

                <div className="package-label">
                  {bn ? item.bnName : item.name} {bn ? "মিল" : "Meal"}
                </div>

                <p className="text-sm font-semibold text-[#788276]">
                  {bn ? item.bnSubtitle : item.subtitle}
                </p>

                <div className="package-price">
                  {item.price} <span>{bn ? "/ খাবার" : "/ meal"}</span>
                </div>

                <p>{bn ? item.bnDescription : item.description}</p>

                <ul className="package-list">
                  {(bn ? item.bnFeatures : item.features).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={item.featured ? "primary-button" : "secondary-button"}
                >
                  {bn ? "বেছে নিন" : "Choose"}{" "}
                  {bn ? item.bnName : item.name}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="khabari-container">
          <div className="section-heading">
            <div className="eyebrow justify-center">
              <span className="eyebrow-dot" />
              {bn ? "সহজ তিনটি ধাপ" : "EASY AS ONE, TWO, THREE"}
            </div>

            <h2>
              {bn
                ? "আপনার দুপুরের খাবার আরও সহজ।"
                : "Your lunch, made easier."}
            </h2>

            <p>
              {bn
                ? "প্রতিদিনের খাবার পাওয়া হওয়া উচিত সহজ। শুরু করুন এই তিনটি ধাপে।"
                : "Getting your everyday meal should be simple. Start with these three easy steps."}
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <div className="step-number">01</div>
              <h3>{bn ? "অ্যাকাউন্ট তৈরি করুন" : "Create your account"}</h3>
              <p>
                {bn
                  ? "আপনার ফোন নম্বর দিয়ে নিবন্ধন করুন এবং খাবারী কাস্টমার অ্যাকাউন্ট তৈরি করুন।"
                  : "Register with your phone number and set up your Khabari customer account."}
              </p>
            </article>

            <article className="step-card">
              <div className="step-number">02</div>
              <h3>{bn ? "খাবার বেছে নিন" : "Choose your meal"}</h3>
              <p>
                {bn
                  ? "উপলব্ধ খাবারগুলো দেখুন এবং আপনার পছন্দের খাবার নির্বাচন করুন।"
                  : "Explore the available meals and select an option that suits your needs."}
              </p>
            </article>

            <article className="step-card">
              <div className="step-number">03</div>
              <h3>{bn ? "খাবার উপভোগ করুন" : "Enjoy your food"}</h3>
              <p>
                {bn
                  ? "আপনার অর্ডার অনুসরণ করুন এবং প্রতিদিনের সুবিধাজনক খাবার সেবা উপভোগ করুন।"
                  : "Follow your order and enjoy convenient everyday meal service."}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section">
        <div className="khabari-container cta-content">
          <div>
            <h2>
              {bn
                ? "প্রতিদিনের দুপুরের খাবার নিয়ে আর চিন্তা নয়।"
                : "Make your everyday lunch one less thing to worry about."}
            </h2>

            <p>
              {bn
                ? "খাবারীর সাথে যুক্ত হোন এবং প্রতিদিনের খাবার উপভোগ করুন আরও সহজভাবে।"
                : "Join Khabari and discover a simpler way to enjoy daily meals."}
            </p>
          </div>

          <Link href="/login" className="cta-button">
            {bn ? "আজই শুরু করুন" : "Get Started Today"} →
          </Link>
        </div>
      </section>

      {/* Full-Cover Carousel Styling */}
      <style jsx>{`
        .full-cover-hero {
          position: relative;
          width: 100%;
          min-height: 560px;
          display: flex;
          align-items: center;
          overflow: hidden;
          isolation: isolate;
          border-radius: 28px;
          background-color: #304b35;
          background-image: url("https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&auto=format&fit=crop&q=85");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          animation: carouselFade 0.7s ease;
        }

        .cover-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.78) 0%,
            rgba(0, 0, 0, 0.62) 45%,
            rgba(0, 0, 0, 0.20) 100%
          );
        }

        .cover-content {
          width: 68%;
          max-width: 760px;
          padding: 65px 55px;
          color: white;
        }

        .cover-content .eyebrow {
          color: white;
        }

        .cover-content .hero-title {
          color: white;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.12;
          margin: 20px 0;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .cover-content .hero-description {
          color: rgba(255, 255, 255, 0.94);
          font-size: 17px;
          line-height: 1.8;
          max-width: 570px;
        }

        .cover-content .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 28px;
        }

        .cover-content .secondary-button {
          color: white;
          border-color: rgba(255, 255, 255, 0.8);
        }

        .cover-content .hero-note {
          color: white;
          margin-top: 28px;
          font-size: 13px;
        }

        .cover-floating-note {
          position: absolute;
          right: 22px;
          bottom: 22px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 12px 17px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.94);
          color: #176b3a;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          backdrop-filter: blur(8px);
        }

        .cover-floating-note span {
          font-size: 11px;
        }

        .carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 24px 0 10px;
        }

        .carousel-arrow {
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

        .carousel-arrow:hover {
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

        @keyframes carouselFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .full-cover-hero {
            min-height: 480px;
          }

          .cover-content {
            width: 78%;
            padding: 40px 30px;
          }

          .cover-content .hero-title {
            font-size: clamp(34px, 6vw, 48px);
          }
        }

        @media (max-width: 640px) {
          .full-cover-hero {
            min-height: 480px;
            border-radius: 16px;
            background-position: center center;
          }

          .cover-overlay {
            background: linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.78) 0%,
              rgba(0, 0, 0, 0.62) 65%,
              rgba(0, 0, 0, 0.38) 100%
            );
          }

          .cover-content {
            width: 100%;
            max-width: 100%;
            padding: 35px 20px 65px;
          }

          .cover-content .eyebrow {
            font-size: 10px;
            line-height: 1.5;
          }

          .cover-content .hero-title {
            font-size: clamp(30px, 8vw, 43px);
            line-height: 1.18;
            margin: 16px 0;
          }

          .cover-content .hero-description {
            font-size: 13px;
            line-height: 1.65;
          }

          .cover-content .hero-actions {
            gap: 10px;
            margin-top: 20px;
          }

          .cover-content .hero-actions a {
            font-size: 12px;
            padding: 10px 13px;
          }

          .cover-content .hero-note {
            font-size: 10px;
            line-height: 1.6;
            margin-top: 18px;
          }

          .cover-floating-note {
            right: 10px;
            bottom: 10px;
            padding: 7px 10px;
          }

          .cover-floating-note strong {
            font-size: 11px;
          }

          .cover-floating-note span {
            font-size: 9px;
          }

          .carousel-controls {
            gap: 15px;
            padding: 18px 0 10px;
          }

          .carousel-arrow {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 380px) {
          .full-cover-hero {
            min-height: 440px;
          }

          .cover-content {
            padding: 28px 16px 65px;
          }

          .cover-content .hero-title {
            font-size: 29px;
          }

          .cover-content .hero-description {
            font-size: 12px;
          }
        }
      `}</style>
    </main>
  );
}

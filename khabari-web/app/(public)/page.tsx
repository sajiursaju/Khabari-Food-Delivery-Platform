"use client";

import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";

const meals = [
  {
    name: "Economy Meal",
    bnName: "ইকোনমি মিল",
    category: "Affordable Everyday Meal",
    bnCategory: "সাশ্রয়ী প্রতিদিনের খাবার",
    description:
      "Rice, dal, seasonal bhorta and your choice of egg or fish.",
    bnDescription:
      "ভাত, ডাল, মৌসুমি ভর্তা এবং আপনার পছন্দের ডিম অথবা মাছ।",
    price: "৳80",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=85",
  },
  {
    name: "Standard Meal",
    bnName: "স্ট্যান্ডার্ড মিল",
    category: "Balanced Daily Lunch",
    bnCategory: "পরিপূর্ণ প্রতিদিনের দুপুরের খাবার",
    description:
      "Rice, fresh vegetables, dal and your choice of fish or chicken.",
    bnDescription:
      "ভাত, তাজা সবজি, ডাল এবং আপনার পছন্দের মাছ অথবা মুরগি।",
    price: "৳120",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=85",
  },
  {
    name: "Friday Special",
    bnName: "শুক্রবার স্পেশাল",
    category: "Special Friday Menu",
    bnCategory: "বিশেষ শুক্রবারের মেনু",
    description:
      "Choose chicken egg fried rice with salad or a full khasir biryani package.",
    bnDescription:
      "চিকেন এগ ফ্রাইড রাইস ও সালাদ অথবা সম্পূর্ণ খাসির বিরিয়ানি প্যাকেজ বেছে নিন।",
    price: "৳180",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=85",
  },
];

const packages = [
  {
    name: "Economy",
    bnName: "ইকোনমি",
    subtitle: "Everyday Budget Meal",
    bnSubtitle: "প্রতিদিনের সাশ্রয়ী খাবার",
    price: "৳80",
    description:
      "A simple, delicious and affordable meal for every day.",
    bnDescription:
      "প্রতিদিনের জন্য সহজ, সুস্বাদু ও সাশ্রয়ী খাবার।",
    features: [
      "Fresh steamed rice",
      "Dal",
      "Seasonal bhorta",
      "Choice of egg or fish",
    ],
    bnFeatures: ["গরম ভাত", "ডাল", "মৌসুমি ভর্তা", "ডিম অথবা মাছ"],
  },
  {
    name: "Standard",
    bnName: "স্ট্যান্ডার্ড",
    subtitle: "Complete Daily Lunch",
    bnSubtitle: "সম্পূর্ণ প্রতিদিনের দুপুরের খাবার",
    price: "৳120",
    description:
      "A balanced lunch with protein and fresh vegetables.",
    bnDescription:
      "প্রোটিন ও তাজা সবজিসহ একটি পরিপূর্ণ দুপুরের খাবার।",
    features: [
      "Fresh steamed rice",
      "Seasonal vegetables",
      "Dal",
      "Choice of fish or chicken",
    ],
    bnFeatures: [
      "গরম ভাত",
      "মৌসুমি সবজি",
      "ডাল",
      "মাছ অথবা মুরগি",
    ],
    featured: true,
  },
  {
    name: "Friday Special",
    bnName: "শুক্রবার স্পেশাল",
    subtitle: "Special Friday Food",
    bnSubtitle: "শুক্রবারের বিশেষ খাবার",
    price: "৳180",
    description:
      "Enjoy a special Friday meal with two delicious options.",
    bnDescription:
      "দুটি সুস্বাদু বিকল্পের মধ্যে আপনার পছন্দের শুক্রবারের খাবার বেছে নিন।",
    features: [
      "Chicken egg fried rice",
      "Fresh salad with fried rice option",
      "OR full khasir biryani package",
      "Special Friday menu",
    ],
    bnFeatures: [
      "চিকেন এগ ফ্রাইড রাইস",
      "ফ্রাইড রাইসের সাথে তাজা সালাদ",
      "অথবা সম্পূর্ণ খাসির বিরিয়ানি প্যাকেজ",
      "বিশেষ শুক্রবারের মেনু",
    ],
  },
];

export default function Home() {
  const { language } = useLanguage();
  const bn = language === "bn";

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="khabari-container hero-grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {bn
                ? "আপনার প্রতিদিনের জন্য তাজা খাবার"
                : "FRESH MEALS, MADE FOR YOUR DAY"}
            </div>

            <h1 className="hero-title">
              {bn ? (
                <>
                  ভালো খাবার।
                  <br />
                  সুন্দর দিন।
                  <br />
                  <span>প্রতিদিন।</span>
                </>
              ) : (
                <>
                  Good food.
                  <br />
                  Better days.
                  <br />
                  <span>Every day.</span>
                </>
              )}
            </h1>

            <p className="hero-description">
              {bn
                ? "আপনার প্রতিদিনের দুপুরের খাবার এখন আরও সহজ। ঘরোয়া খাবারের স্বাদ ও সহজ অর্ডারের সুবিধায় উপভোগ করুন সুস্বাদু এবং সাশ্রয়ী খাবার।"
                : "Your everyday lunch, made simple. Enjoy delicious, affordable meals with the comfort of homemade food and the convenience of easy ordering."}
            </p>

            <div className="hero-actions">
              <Link href="/#packages" className="primary-button">
                {bn ? "খাবারের প্যাকেজ দেখুন" : "Explore Meal Packages"}{" "}
                <span>→</span>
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

          <div className="hero-image-wrap">
            <div
              className="hero-image"
              role="img"
              aria-label={bn ? "তাজা ও রঙিন খাবার" : "A fresh and colourful meal"}
            />

            <div className="floating-note">
              <strong>{bn ? "৳80 থেকে" : "From ৳80"}</strong>
              <span>
                {bn ? "প্রতিদিনের খাবারের বিকল্প" : "Everyday meal options"}
              </span>
            </div>
          </div>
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
                  style={{
                    backgroundImage: `url("${meal.image}")`,
                  }}
                />

                <div className="meal-content">
                  <span className="meal-tag">
                    {bn ? meal.bnCategory : meal.category}
                  </span>

                  <h3>{bn ? meal.bnName : meal.name}</h3>

                  <p>{bn ? meal.bnDescription : meal.description}</p>

                  <div className="meal-bottom">
                    <div className="meal-price">
                      {meal.price}{" "}
                      <small>{bn ? "/ খাবার" : "/ meal"}</small>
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
                  {bn ? item.bnName : item.name}{" "}
                  {bn ? "মিল" : "Meal"}
                </div>

                <p className="text-sm font-semibold text-[#788276]">
                  {bn ? item.bnSubtitle : item.subtitle}
                </p>

                <div className="package-price">
                  {item.price}{" "}
                  <span>{bn ? "/ খাবার" : "/ meal"}</span>
                </div>

                <p>{bn ? item.bnDescription : item.description}</p>

                <ul className="package-list">
                  {(bn ? item.bnFeatures : item.features).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={
                    item.featured ? "primary-button" : "secondary-button"
                  }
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
              {bn ? "আপনার দুপুরের খাবার আরও সহজ।" : "Your lunch, made easier."}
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
    </main>
  );
}
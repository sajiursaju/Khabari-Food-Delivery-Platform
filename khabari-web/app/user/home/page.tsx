
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Link from "next/link";
import { useLanguage } from "../../components/LanguageProvider";

type Customer = {
  id?: string | number;
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  role?: string;
};

type Tab = "dashboard" | "orders" | "profile";

const translations = {
  en: {
    dashboard: "Dashboard",
    orders: "My Orders",
    profile: "My Profile",
    logout: "Log out",
    welcome: "Welcome back",
    subtitle: "Your everyday meals, made simple.",
    account: "CUSTOMER ACCOUNT",
    quickAccess: "Quick access",
    chooseMeal: "Choose your meal",
    chooseDescription: "Explore our affordable daily meal packages.",
    browseMeals: "Browse meal packages",
    economy: "Economy Meal",
    standard: "Standard Meal",
    friday: "Friday Special",
    perMeal: "per meal",
    economyDescription: "Rice, dal, bhorta and your choice of egg or fish.",
    standardDescription: "Rice, vegetables, dal and your choice of fish or chicken.",
    fridayDescription: "Chicken egg fried rice with salad or khasir biryani.",
    orderHistory: "Order history",
    noOrders: "No orders yet",
    noOrdersDescription: "Your orders will appear here when you place your first order.",
    startOrdering: "Start exploring meals",
    personalInfo: "Personal information",
    name: "Full name",
    phone: "Phone number",
    email: "Email address",
    notProvided: "Not provided",
    customer: "Customer",
    home: "Home",
    support: "Need help?",
    supportText: "Contact our team if you need assistance with your meals or account.",
    footer: "Made with care for your everyday meals.",
    loading: "Loading your dashboard...",
    accountDetails: "Your account details",
    secureNote: "Your account information is shown from your current login session.",
  },
  bn: {
    dashboard: "ড্যাশবোর্ড",
    orders: "আমার অর্ডার",
    profile: "আমার প্রোফাইল",
    logout: "লগ আউট",
    welcome: "স্বাগতম",
    subtitle: "আপনার প্রতিদিনের খাবার, আরও সহজভাবে।",
    account: "গ্রাহক অ্যাকাউন্ট",
    quickAccess: "দ্রুত প্রবেশ",
    chooseMeal: "আপনার খাবার বেছে নিন",
    chooseDescription: "আমাদের সাশ্রয়ী দৈনিক খাবারের প্যাকেজ দেখুন।",
    browseMeals: "খাবারের প্যাকেজ দেখুন",
    economy: "ইকোনমি মিল",
    standard: "স্ট্যান্ডার্ড মিল",
    friday: "শুক্রবারের বিশেষ",
    perMeal: "প্রতি মিল",
    economyDescription: "ভাত, ডাল, ভর্তা এবং ডিম অথবা মাছ।",
    standardDescription: "ভাত, সবজি, ডাল এবং মাছ অথবা মুরগি।",
    fridayDescription: "চিকেন এগ ফ্রাইড রাইস ও সালাদ অথবা খাসির বিরিয়ানি।",
    orderHistory: "অর্ডারের ইতিহাস",
    noOrders: "এখনো কোনো অর্ডার নেই",
    noOrdersDescription: "আপনার প্রথম অর্ডার করার পর এখানে অর্ডারগুলো দেখা যাবে।",
    startOrdering: "খাবার দেখুন",
    personalInfo: "ব্যক্তিগত তথ্য",
    name: "সম্পূর্ণ নাম",
    phone: "মোবাইল নম্বর",
    email: "ইমেইল ঠিকানা",
    notProvided: "দেওয়া হয়নি",
    customer: "গ্রাহক",
    home: "হোম",
    support: "সাহায্য প্রয়োজন?",
    supportText: "খাবার বা অ্যাকাউন্ট সংক্রান্ত সহায়তার জন্য আমাদের সঙ্গে যোগাযোগ করুন।",
    footer: "আপনার প্রতিদিনের খাবার, যত্নের সঙ্গে।",
    loading: "ড্যাশবোর্ড লোড হচ্ছে...",
    accountDetails: "আপনার অ্যাকাউন্টের তথ্য",
    secureNote: "আপনার বর্তমান লগইন সেশনে সংরক্ষিত তথ্য এখানে দেখানো হচ্ছে।",
  },
};

const mealPackages = [
  {
    id: "economy",
    price: "৳80",
    icon: "🍚",
    color: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    id: "standard",
    price: "৳120",
    icon: "🍱",
    color: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    id: "friday",
    price: "৳180",
    icon: "🍛",
    color: "bg-orange-50",
    border: "border-orange-100",
  },
];

export default function CustomerHomePage() {
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language];

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userCookie = Cookies.get("khabari_user");

    if (!userCookie) {
      router.replace("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(userCookie) as Customer;

      if (parsedUser.role && parsedUser.role.toLowerCase() !== "user") {
        router.replace("/login");
        return;
      }

      setCustomer(parsedUser);
    } catch {
      Cookies.remove("khabari_token");
      Cookies.remove("khabari_user");
      router.replace("/login");
      return;
    }

    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    Cookies.remove("khabari_token");
    Cookies.remove("khabari_user");
    router.replace("/login");
  };

  const customerName =
    customer?.name || customer?.fullName || t.customer;

  if (loading || !customer) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-5">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#dce9dc] border-t-[#26734d]" />
          <p className="text-sm font-medium text-gray-500">{t.loading}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-[#24352a]">
      <header className="sticky top-0 z-30 border-b border-[#e8ece5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#26734d] text-xl font-bold text-white">
              খা
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-tight text-[#26734d]">
                খাবারী
              </span>
              <span className="block text-[9px] font-bold tracking-[0.16em] text-gray-400">
                DAILY MEALS, DAILY CARE
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{customerName}</p>
              <p className="text-xs text-gray-400">{t.account}</p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-red-100 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 sm:px-4 sm:text-sm"
            >
              {t.logout}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_1fr] lg:px-8 lg:py-9">
        <aside className="h-fit rounded-2xl border border-[#e9ede6] bg-white p-3 shadow-sm">
          <div className="mb-4 rounded-xl bg-[#eff6ef] p-4">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#26734d] text-lg font-bold text-white">
              {customerName.charAt(0).toUpperCase()}
            </div>
            <p className="break-words font-bold">{customerName}</p>
            <p className="mt-1 text-xs text-gray-500">{customer.phone || t.customer}</p>
          </div>

          <nav className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            <button
              type="button"
              onClick={() => setActiveTab("dashboard")}
              className={`rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                activeTab === "dashboard"
                  ? "bg-[#26734d] text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="mr-2">⌂</span>
              {t.dashboard}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                activeTab === "orders"
                  ? "bg-[#26734d] text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="mr-2">▤</span>
              {t.orders}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("profile")}
              className={`rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                activeTab === "profile"
                  ? "bg-[#26734d] text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="mr-2">◎</span>
              {t.profile}
            </button>
          </nav>
        </aside>

        <section className="min-w-0">
          {activeTab === "dashboard" && (
            <>
              <div className="mb-6 overflow-hidden rounded-2xl bg-[#26734d] p-6 text-white sm:p-8">
                <p className="mb-2 text-sm font-semibold text-emerald-100">
                  {t.welcome},
                </p>
                <h1 className="text-2xl font-extrabold sm:text-3xl">
                  {customerName}!
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50">
                  {t.subtitle}
                </p>
                <span className="mt-5 inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold tracking-wide text-white">
                  {t.account}
                </span>
              </div>

              <div className="mb-4">
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#7b8a7d]">
                  {t.quickAccess}
                </p>
                <h2 className="text-xl font-extrabold">{t.chooseMeal}</h2>
                <p className="mt-1 text-sm text-gray-500">
                  {t.chooseDescription}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {mealPackages.map((meal) => {
                  const name =
                    meal.id === "economy"
                      ? t.economy
                      : meal.id === "standard"
                        ? t.standard
                        : t.friday;

                  const description =
                    meal.id === "economy"
                      ? t.economyDescription
                      : meal.id === "standard"
                        ? t.standardDescription
                        : t.fridayDescription;

                  return (
                    <article
                      key={meal.id}
                      className={`rounded-2xl border ${meal.border} bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
                    >
                      <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${meal.color}`}>
                        {meal.icon}
                      </div>
                      <h3 className="font-extrabold">{name}</h3>
                      <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                        {description}
                      </p>
                      <div className="mt-5 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-2xl font-extrabold text-[#26734d]">
                            {meal.price}
                          </p>
                          <p className="text-xs text-gray-400">{t.perMeal}</p>
                        </div>
                        <Link
                          href="/#packages"
                          className="rounded-lg bg-[#26734d] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#1d5c3d]"
                        >
                          {t.browseMeals}
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-7 rounded-2xl border border-[#e9ede6] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold">{t.orderHistory}</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="text-sm font-bold text-[#26734d] hover:underline"
                  >
                    {t.orders} →
                  </button>
                </div>
                <div className="py-9 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#eff6ef] text-2xl">
                    🥡
                  </div>
                  <h3 className="font-bold">{t.noOrders}</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    {t.noOrdersDescription}
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === "orders" && (
            <div className="rounded-2xl border border-[#e9ede6] bg-white p-6 shadow-sm sm:p-8">
              <h1 className="text-2xl font-extrabold">{t.orderHistory}</h1>
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#eff6ef] text-3xl">
                  🥡
                </div>
                <h2 className="text-lg font-bold">{t.noOrders}</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  {t.noOrdersDescription}
                </p>
                <Link
                  href="/#packages"
                  className="mt-5 inline-flex rounded-xl bg-[#26734d] px-5 py-3 text-sm font-bold text-white hover:bg-[#1d5c3d]"
                >
                  {t.startOrdering}
                </Link>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="rounded-2xl border border-[#e9ede6] bg-white p-6 shadow-sm sm:p-8">
              <h1 className="text-2xl font-extrabold">{t.personalInfo}</h1>
              <p className="mt-2 text-sm text-gray-500">{t.secureNote}</p>

              <div className="mt-7 space-y-5">
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-xs font-semibold text-gray-400">{t.name}</p>
                  <p className="mt-1 font-bold">{customerName}</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-xs font-semibold text-gray-400">{t.phone}</p>
                  <p className="mt-1 font-bold">{customer.phone || t.notProvided}</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-xs font-semibold text-gray-400">{t.email}</p>
                  <p className="mt-1 font-bold">{customer.email || t.notProvided}</p>
                </div>
              </div>

              <p className="mt-5 text-xs leading-5 text-gray-400">
                {t.accountDetails}
              </p>
            </div>
          )}

          <div className="mt-6 rounded-2xl border border-[#e9ede6] bg-white p-5">
            <h3 className="font-bold">{t.support}</h3>
            <p className="mt-1 text-sm leading-6 text-gray-500">
              {t.supportText}
            </p>
          </div>

          <footer className="py-6 text-center text-xs text-gray-400">
            © 2026 খাবারী. {t.footer}
          </footer>
        </section>
      </div>
    </main>
  );
}

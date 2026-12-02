
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useLanguage } from "../../components/LanguageProvider";

type AdminUser = {
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  role?: string;
};

type Section =
  | "overview"
  | "customers"
  | "meals"
  | "orders"
  | "payments"
  | "carousel"
  | "preorders"
  | "packageUpdate"
  | "profile";

type TranslationKey =
  | "overview"
  | "customers"
  | "meals"
  | "orders"
  | "payments"
  | "carousel"
  | "preorders"
  | "packageUpdate"
  | "profile";

const translations = {
  en: {
    panel: "Admin Control Panel",
    overview: "Dashboard Overview",
    customers: "Customers",
    meals: "Meal Management",
    orders: "Orders",
    payments: "Payments",
    carousel: "Homepage Carousel",
    preorders: "Pre-orders",
    packageUpdate: "Package Update",
    profile: "Admin Profile",
    logout: "Logout",
    welcome: "Welcome back,",
    subtitle: "Manage your Khabari meal service from one place.",
    totalCustomers: "Total Customers",
    totalOrders: "Total Orders",
    totalMeals: "Meal Packages",
    totalPayments: "Payments",
    quickActions: "Quick Management",
    quickDescription: "Choose a section to manage your business.",
    manageCustomers: "Manage Customers",
    manageMeals: "Manage Meals",
    manageOrders: "Manage Orders",
    managePayments: "Manage Payments",
    recentActivity: "Recent Activity",
    noActivity: "No activity to display yet.",
    integrationNote:
      "Connect your backend to display live business information here.",
    comingSoon: "Backend integration pending",
    sectionDescription:
      "This management section is ready for backend integration.",
    backDashboard: "Back to Dashboard",
    accountDetails: "Administrator Information",
    name: "Name",
    phone: "Phone Number",
    email: "Email Address",
    role: "Account Role",
    notAvailable: "Not available",
    administrator: "Administrator",
    security: "Account Security",
    securityDescription:
      "Your admin session is stored in your browser cookies.",
    logoutConfirm: "Sign out of your admin account?",
    brandSubtitle: "DAILY MEALS, DAILY CARE",
    footer: "Khabari Admin Panel",
    loading: "Checking administrator access...",
    language: "Language",
    account: "Account",
    revenue: "Total Revenue",
    revenueDescription: "Revenue from completed customer spending",
  },
  bn: {
    panel: "অ্যাডমিন কন্ট্রোল প্যানেল",
    overview: "ড্যাশবোর্ড ওভারভিউ",
    customers: "গ্রাহক",
    meals: "খাবার ব্যবস্থাপনা",
    orders: "অর্ডার",
    payments: "পেমেন্ট",
    carousel: "হোমপেজ ক্যারোসেল",
    preorders: "প্রি-অর্ডার",
    packageUpdate: "প্যাকেজ আপডেট",
    profile: "অ্যাডমিন প্রোফাইল",
    logout: "লগ আউট",
    welcome: "স্বাগতম,",
    subtitle: "এক জায়গা থেকে খাবারী পরিচালনা করুন।",
    totalCustomers: "মোট গ্রাহক",
    totalOrders: "মোট অর্ডার",
    totalMeals: "খাবারের প্যাকেজ",
    totalPayments: "পেমেন্ট",
    quickActions: "দ্রুত ব্যবস্থাপনা",
    quickDescription:
      "আপনার ব্যবসা পরিচালনার জন্য একটি বিভাগ নির্বাচন করুন।",
    manageCustomers: "গ্রাহক পরিচালনা",
    manageMeals: "খাবার পরিচালনা",
    manageOrders: "অর্ডার পরিচালনা",
    managePayments: "পেমেন্ট পরিচালনা",
    recentActivity: "সাম্প্রতিক কার্যক্রম",
    noActivity: "এখনো কোনো কার্যক্রম নেই।",
    integrationNote:
      "এখানে প্রকৃত তথ্য দেখানোর জন্য ব্যাকএন্ড সংযুক্ত করতে হবে।",
    comingSoon: "ব্যাকএন্ড সংযোগ বাকি",
    sectionDescription:
      "এই বিভাগটি ব্যাকএন্ড সংযোগের জন্য প্রস্তুত।",
    backDashboard: "ড্যাশবোর্ডে ফিরুন",
    accountDetails: "অ্যাডমিনের তথ্য",
    name: "নাম",
    phone: "মোবাইল নম্বর",
    email: "ইমেইল ঠিকানা",
    role: "অ্যাকাউন্টের ধরন",
    notAvailable: "পাওয়া যায়নি",
    administrator: "অ্যাডমিনিস্ট্রেটর",
    security: "অ্যাকাউন্ট নিরাপত্তা",
    securityDescription:
      "আপনার অ্যাডমিন সেশন ব্রাউজারের কুকিতে সংরক্ষিত আছে।",
    logoutConfirm: "আপনি কি অ্যাডমিন অ্যাকাউন্ট থেকে লগ আউট করতে চান?",
    brandSubtitle: "প্রতিদিনের খাবার, যত্নের সাথে",
    footer: "খাবারী অ্যাডমিন প্যানেল",
    loading: "অ্যাডমিন অ্যাক্সেস যাচাই হচ্ছে...",
    language: "ভাষা",
    account: "অ্যাকাউন্ট",
    revenue: "মোট আয়",
    revenueDescription: "গ্রাহকের সম্পন্ন অর্ডার থেকে আয়",
  },
};

const navigation: {
  id: Section;
  icon: string;
  label: TranslationKey;
}[] = [
  { id: "overview", icon: "▦", label: "overview" },
  { id: "customers", icon: "♙", label: "customers" },
  { id: "meals", icon: "▤", label: "meals" },
  { id: "orders", icon: "▣", label: "orders" },
  { id: "payments", icon: "৳", label: "payments" },
  { id: "carousel", icon: "▧", label: "carousel" },
  { id: "preorders", icon: "◷", label: "preorders" },
  { id: "packageUpdate", icon: "▤", label: "packageUpdate" },
  { id: "profile", icon: "⚙", label: "profile" },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [activeSection, setActiveSection] =
    useState<Section>("overview");
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = Cookies.get("khabari_token");
    const userCookie = Cookies.get("khabari_user");

    if (!token || !userCookie) {
      router.replace("/admin/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(userCookie) as AdminUser;

      if (parsedUser.role?.toLowerCase() !== "admin") {
        Cookies.remove("khabari_token");
        Cookies.remove("khabari_user");
        router.replace("/admin/login");
        return;
      }

      setAdmin(parsedUser);
      setLoading(false);
    } catch {
      Cookies.remove("khabari_token");
      Cookies.remove("khabari_user");
      router.replace("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    if (!window.confirm(t.logoutConfirm)) return;

    Cookies.remove("khabari_token");
    Cookies.remove("khabari_user");
    router.replace("/admin/login");
  };

  const adminName = admin?.name || admin?.fullName || "Admin";

  const sectionTitles: Record<Section, string> = {
    overview: t.overview,
    customers: t.customers,
    meals: t.meals,
    orders: t.orders,
    payments: t.payments,
    carousel: t.carousel,
    preorders: t.preorders,
    packageUpdate: t.packageUpdate,
    profile: t.profile,
  };

  const openSection = (section: Section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  if (loading || !admin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-900 px-5">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-700 border-t-orange-500" />
          <p className="text-sm text-gray-400">{t.loading}</p>
        </div>
      </main>
    );
  }

  const statCards = [
    {
      label: t.totalCustomers,
      value: "—",
      icon: "♙",
      color: "text-orange-400",
      description: t.comingSoon,
    },
    {
      label: t.totalOrders,
      value: "—",
      icon: "▣",
      color: "text-blue-400",
      description: t.comingSoon,
    },
    {
      label: t.totalMeals,
      value: "3",
      icon: "▤",
      color: "text-green-400",
      description: "Economy · Standard · Friday",
    },
    {
      label: t.revenue,
      value: "—",
      icon: "৳",
      color: "text-purple-400",
      description: t.revenueDescription,
    },
  ];

  const quickActions: {
    id: Section;
    title: string;
    icon: string;
    description: string;
  }[] = [
    {
      id: "customers",
      title: t.manageCustomers,
      icon: "♙",
      description: t.customers,
    },
    {
      id: "meals",
      title: t.manageMeals,
      icon: "▤",
      description: t.meals,
    },
    {
      id: "orders",
      title: t.manageOrders,
      icon: "▣",
      description: t.orders,
    },
    {
      id: "payments",
      title: t.managePayments,
      icon: "৳",
      description: t.payments,
    },
    {
      id: "carousel",
      title: t.carousel,
      icon: "▧",
      description: t.carousel,
    },
    {
      id: "preorders",
      title: t.preorders,
      icon: "◷",
      description: t.preorders,
    },
    {
      id: "packageUpdate",
      title: t.packageUpdate,
      icon: "▤",
      description: t.packageUpdate,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-gray-700 bg-gray-900/95 backdrop-blur">
        <div className="flex h-[76px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg border border-gray-700 px-3 py-2 text-xl text-gray-300 hover:bg-gray-800 lg:hidden"
              aria-label="Toggle navigation"
            >
              ☰
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white shadow-lg shadow-orange-500/20">
                খা
              </div>
              <div>
                <h1 className="text-lg font-extrabold tracking-widest sm:text-xl">
                  KHABARI
                </h1>
                <p className="text-[9px] font-semibold tracking-wider text-gray-400 sm:text-[10px]">
                  {t.panel}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center rounded-lg border border-gray-700 bg-gray-800 p-1">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-md px-2 py-1.5 text-xs font-bold transition ${
                  language === "en"
                    ? "bg-orange-500 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`rounded-md px-2 py-1.5 text-xs font-bold transition ${
                  language === "bn"
                    ? "bg-orange-500 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                বাংলা
              </button>
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{adminName}</p>
              <p className="text-xs text-gray-400">{t.administrator}</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/40 bg-orange-500/10 font-bold text-orange-400">
              {adminName.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="relative mx-auto flex max-w-[1600px]">
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed bottom-0 left-0 top-[76px] z-30 w-[265px] border-r border-gray-700 bg-gray-900 p-5 transition-transform duration-200 lg:sticky lg:top-[76px] lg:block lg:h-[calc(100vh-76px)] lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-7 rounded-xl border border-gray-700 bg-gray-800 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-400">
              {t.account}
            </p>
            <p className="mt-2 truncate font-bold text-white">
              {adminName}
            </p>
            <p className="mt-1 truncate text-xs text-gray-400">
              {admin.phone || t.notAvailable}
            </p>
          </div>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
            MENU
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  activeSection === item.id
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/10"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center text-lg">
                  {item.icon}
                </span>
                {t[item.label]}
                {activeSection === item.id && (
                  <span className="ml-auto text-xs">●</span>
                )}
              </button>
            ))}
          </nav>

          <div className="absolute bottom-5 left-5 right-5">
            <div className="mb-4 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
              <p className="text-sm font-bold text-orange-400">
                খাবারী
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                {t.brandSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl border border-red-500/20 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
            >
              <span>↪</span>
              {t.logout}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
          {/* Page heading */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
                KHABARI ADMIN
              </p>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {sectionTitles[activeSection]}
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                {activeSection === "overview"
                  ? t.subtitle
                  : t.sectionDescription}
              </p>
            </div>

            <div className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                {t.account}
              </p>
              <p className="mt-1 text-sm font-bold text-orange-400">
                {t.administrator}
              </p>
            </div>
          </div>

          {/* Dashboard Overview */}
          {activeSection === "overview" && (
            <>
              <div className="relative mb-7 overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-r from-gray-800 to-gray-800/70 p-6 sm:p-8">
                <div className="relative z-10">
                  <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-400">
                    ADMINISTRATOR
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                    {t.welcome}{" "}
                    <span className="text-orange-400">
                      {adminName}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                    {t.subtitle}
                  </p>
                </div>
                <div className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border-[35px] border-orange-500/5" />
                <div className="pointer-events-none absolute -right-1 top-8 h-28 w-28 rounded-full border border-orange-500/10" />
              </div>

              {/* Statistics */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((stat) => (
                  <article
                    key={stat.label}
                    className="rounded-2xl border border-gray-700 bg-gray-800 p-5 shadow-lg shadow-black/10"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-400">
                        {stat.label}
                      </p>
                      <span className={`text-2xl ${stat.color}`}>
                        {stat.icon}
                      </span>
                    </div>
                    <p className="mt-4 text-3xl font-extrabold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[11px] leading-5 text-gray-500">
                      {stat.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="mb-8">
                <div className="mb-4">
                  <h3 className="text-lg font-bold">
                    {t.quickActions}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {t.quickDescription}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => openSection(action.id)}
                      className="group rounded-2xl border border-gray-700 bg-gray-800 p-5 text-left transition hover:-translate-y-1 hover:border-orange-500/50 hover:bg-gray-800/80"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-2xl text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                        {action.icon}
                      </span>
                      <h4 className="mt-4 font-bold text-white">
                        {action.title}
                      </h4>
                      <p className="mt-1 text-xs text-gray-500">
                        {action.description}
                      </p>
                      <span className="mt-4 inline-block text-sm font-bold text-orange-400">
                        Open section →
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-2xl border border-gray-700 bg-gray-800 p-5 sm:p-6">
                <h3 className="font-bold">{t.recentActivity}</h3>
                <div className="py-9 text-center">
                  <span className="text-3xl text-gray-600">◷</span>
                  <p className="mt-3 text-sm font-semibold text-gray-300">
                    {t.noActivity}
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-gray-500">
                    {t.integrationNote}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Homepage Carousel */}
          {activeSection === "carousel" && (
            <div className="overflow-hidden rounded-2xl border border-gray-700 bg-white">
              <iframe
                src="/admin/carousel"
                title="Homepage Carousel Management"
                className="h-[1100px] w-full border-0"
              />
            </div>
          )}

          {/* Pre-orders */}
          {activeSection === "preorders" && (
            <div className="rounded-2xl border border-gray-700 bg-gray-800 p-6 sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-3xl text-orange-400">
                ◷
              </div>
              <h3 className="mt-5 text-xl font-bold">
                {t.preorders}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                Manage customer pre-orders and scheduled meal requests.
              </p>
              <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                <p className="text-sm font-semibold text-orange-400">
                  {t.comingSoon}
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-400">
                  {t.sectionDescription}
                </p>
              </div>
            </div>
          )}

          {/* Package Update */}
          {activeSection === "packageUpdate" && (
            <div className="rounded-2xl border border-gray-700 bg-gray-800 p-6 sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-3xl text-orange-400">
                ▤
              </div>
              <h3 className="mt-5 text-xl font-bold">
                {t.packageUpdate}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                Update meal package names, prices, descriptions, and availability.
              </p>
              <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                <p className="text-sm font-semibold text-orange-400">
                  {t.comingSoon}
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-400">
                  {t.sectionDescription}
                </p>
              </div>
            </div>
          )}

          {/* Other Management Sections */}
          {activeSection !== "overview" &&
            activeSection !== "profile" &&
            activeSection !== "carousel" &&
            activeSection !== "preorders" &&
            activeSection !== "packageUpdate" && (
              <div className="rounded-2xl border border-gray-700 bg-gray-800 p-6 sm:p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-3xl text-orange-400">
                  {
                    navigation.find(
                      (item) => item.id === activeSection
                    )?.icon
                  }
                </div>
                <h3 className="mt-5 text-xl font-bold">
                  {sectionTitles[activeSection]}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                  {t.sectionDescription}
                </p>
                <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                  <p className="text-sm font-semibold text-orange-400">
                    {t.comingSoon}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    {t.integrationNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openSection("overview")}
                  className="mt-6 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  ← {t.backDashboard}
                </button>
              </div>
            )}

          {/* Admin Profile */}
          {activeSection === "profile" && (
            <div className="rounded-2xl border border-gray-700 bg-gray-800 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 border-b border-gray-700 pb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl font-extrabold text-white">
                  {adminName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-bold">
                    {adminName}
                  </h3>
                  <p className="mt-1 text-sm text-orange-400">
                    {t.administrator}
                  </p>
                </div>
              </div>

              <h4 className="mb-5 mt-7 font-bold">
                {t.accountDetails}
              </h4>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  { label: t.name, value: adminName },
                  { label: t.phone, value: admin.phone },
                  { label: t.email, value: admin.email },
                  { label: t.role, value: t.administrator },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-gray-700 bg-gray-900 p-4"
                  >
                    <p className="text-xs font-medium text-gray-500">
                      {item.label}
                    </p>
                    <p className="mt-2 break-words text-sm font-semibold text-white">
                      {item.value || t.notAvailable}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-gray-700 bg-gray-900 p-4">
                <h4 className="font-bold">{t.security}</h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {t.securityDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-7 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                {t.logout}
              </button>
            </div>
          )}

          <footer className="mt-8 border-t border-gray-800 pt-5 text-center text-xs text-gray-500">
            © 2026 খাবারী. {t.footer}
          </footer>
        </section>
      </div>
    </main>
  );
}

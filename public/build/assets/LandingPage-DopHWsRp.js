import { c as createLucideIcon, d as defineComponent, r as ref, o as onMounted, u as useSettings, a as onUnmounted, b as computed, e as createElementBlock, f as createBaseVNode, g as createVNode, n as normalizeClass, w as withCtx, h as resolveComponent, F as Fragment, i as renderList, j as unref, k as createBlock, T as Transition, l as createStaticVNode, C as Clock, m as createTextVNode, t as toDisplayString, p as withModifiers, q as createCommentVNode, s as withDirectives, v as vModelText, x as openBlock, y as resolveDynamicComponent, z as normalizeStyle, A as vShow, _ as _export_sfc } from "./main-Na8h-JdK.js";
import { s as smartlibLogo } from "./smartlib-logo-Db3dee7o.js";
import { G as GraduationCap } from "./graduation-cap-BwQe4Pc8.js";
import { M as MapPin } from "./map-pin-DIVpqBJ4.js";
import { Q as QrCode } from "./qr-code-F53_fw0u.js";
import { B as BookOpen } from "./book-open-CX-Drw-O.js";
import { B as Bell } from "./bell-DEmA2OZv.js";
import { T as TrendingUp } from "./trending-up-D1LJddDV.js";
import { A as Award } from "./award-B-LYSBvm.js";
import { S as Smartphone } from "./smartphone-B1cJX97O.js";
import { M as Menu } from "./menu-t_ud5okA.js";
import { X } from "./x-CfsxJ13j.js";
import { D as Download } from "./download-otvpTUi6.js";
import { T as TriangleAlert } from "./triangle-alert-Dd3zZ8iU.js";
import { S as Sparkles } from "./sparkles-jO693JZF.js";
import { Z as Zap } from "./zap-sfcHH8v7.js";
import { L as Lock } from "./lock-CjJT47fu.js";
import { C as CircleCheck } from "./circle-check-CSAOPtwZ.js";
import { C as Check } from "./check-BGcJGvky.js";
import { M as MessageSquare } from "./message-square-BCcdLB8P.js";
import { M as Mail } from "./mail-jT3vJ0uF.js";
import { P as Phone } from "./phone-DSxXeeXy.js";
import { B as Building2 } from "./building-2-D40R3Dkq.js";
import { S as Send } from "./send-B2JDqUFT.js";
import { S as ShieldCheck } from "./shield-check-KfQZQM7D.js";
import { C as ChevronRight } from "./chevron-right-AtCBieZY.js";
import { A as ArrowRight } from "./arrow-right-BKAV6ArA.js";
import { S as Search } from "./search-BslIEHkw.js";
import { C as ChevronDown } from "./chevron-down-BFeKBG1x.js";
const Briefcase = createLucideIcon("briefcase", [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
]);
const CircleQuestionMark = createLucideIcon("circle-question-mark", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const heroMobileImg = "/build/assets/smartlib-hero-mobile-CpwxqHbo.jpg";
const mobileHomeImg = "/build/assets/mobile-home-BdcQsoLj.jpg";
const mobileBooksImg = "/build/assets/mobile-books-DqX2oKGb.jpg";
const mobileAnalyticsImg = "/build/assets/mobile-analytics-DWTgeprM.jpg";
const mobileEventsImg = "/build/assets/mobile-events-DKg_qaLK.jpg";
const studentProblemSolutions = [
  {
    id: "s1",
    issueCode: "01",
    issueTitle: "No free seat when you arrive",
    issueDescription: "You travel to the library only to find every study chair and cabin is already full.",
    solutionTitle: "See free seats & book ahead",
    solutionDescription: "Check live empty seats on your phone and book your desk before leaving home.",
    impactBadge: "Saves 25+ min daily"
  },
  {
    id: "s2",
    issueCode: "02",
    issueTitle: "Long lines at the entry desk",
    issueDescription: "Waiting in line to write your name in a paper register wastes your study time.",
    solutionTitle: "3-second QR check-in at your seat",
    solutionDescription: "Walk straight to your booked desk and scan its QR sticker with the SmartLib app.",
    impactBadge: "No paper, no line"
  },
  {
    id: "s3",
    issueCode: "03",
    issueTitle: "Hard to know if a book is free",
    issueDescription: "You search shelf after shelf without knowing if someone else already took the book.",
    solutionTitle: "Search & reserve books on your phone",
    solutionDescription: "Check how many copies are free, reserve a book in one tap, or open digital PDFs.",
    impactBadge: "Instant book status"
  },
  {
    id: "s4",
    issueCode: "04",
    issueTitle: "No record of your study hours",
    issueDescription: "You cannot see how many hours you studied this week or track your daily study goals.",
    solutionTitle: "Automatic study timer & goal tracker",
    solutionDescription: "Every check-in logs your study hours, fills weekly goal rings, and earns reward points.",
    impactBadge: "Track daily progress"
  }
];
const librarianProblemSolutions = [
  {
    id: "l1",
    issueCode: "01",
    issueTitle: "Fake bookings block empty seats",
    issueDescription: "Students book a seat and never show up, so empty chairs stay locked while others wait.",
    solutionTitle: "Unchecked seats open automatically",
    solutionDescription: "If a student does not scan the desk QR within 15 minutes, the seat opens for the next student.",
    impactBadge: "Zero wasted seats"
  },
  {
    id: "l2",
    issueCode: "02",
    issueTitle: "No live view of who is inside",
    issueDescription: "Staff have to walk through every floor just to count empty seats and spot crowded zones.",
    solutionTitle: "Live floor map on one screen",
    solutionDescription: "See every floor, cabin, and desk live from your counter — free, booked, or occupied.",
    impactBadge: "100% live visibility"
  },
  {
    id: "l3",
    issueCode: "03",
    issueTitle: "Messy paper logs & slow reports",
    issueDescription: "Writing daily attendance by hand and making weekly reports takes hours of extra work.",
    solutionTitle: "1-click attendance & PDF/CSV reports",
    solutionDescription: "Every check-in saves automatically so you can export daily or weekly reports in seconds.",
    impactBadge: "Saves hours weekly"
  },
  {
    id: "l4",
    issueCode: "04",
    issueTitle: "Hard to track books & events",
    issueDescription: "Keeping track of borrowed books, late returns, and seminar attendees in separate files causes errors.",
    solutionTitle: "All-in-one book & event desk",
    solutionDescription: "Approve pickups and returns, send late alerts, and scan digital event passes in one place.",
    impactBadge: "Everything in one place"
  }
];
const mobileAppScreens = [
  {
    id: "dashboard",
    label: "Home & SmartLib AI",
    badge: "Live Home",
    headline: "Book seats, launch Focus Shield & ask SmartLib AI",
    description: "See open libraries nearby, book your seat in one tap, chat with SmartLib AI, start Focus Timer or Focus Shield, and track your weekly study goal ring.",
    image: mobileHomeImg
  },
  {
    id: "books",
    label: "Books & E-Library",
    badge: "Smart Catalog",
    headline: "Recommended textbooks & live copy availability",
    description: "Filter across all partner libraries, explore curated CA & academic recommendations, see exact remaining copies, and reserve books from your phone.",
    image: mobileBooksImg
  },
  {
    id: "analytics",
    label: "Study Analytics",
    badge: "94% Focus",
    headline: "Turn every library visit into measurable progress",
    description: "Review weekly study hour trends, focus consistency scores, peak productivity windows, and your most visited library locations.",
    image: mobileAnalyticsImg
  },
  {
    id: "events",
    label: "Events & Digital Pass",
    badge: "QR Pass",
    headline: "Seminars, workshops & instant digital tickets",
    description: "Browse upcoming awareness sessions and workshops, register effortlessly, and open your verified Digital Pass Ticket at the venue door.",
    image: mobileEventsImg
  }
];
const howItWorksSteps = [
  {
    step: "01",
    title: "Discover a Library",
    description: "Browse nearby partner libraries on web or mobile and compare live seat availability, zones, and opening hours.",
    previewLabel: "15 Libraries Open",
    previewStatus: "42 seats free now"
  },
  {
    step: "02",
    title: "Pick Your Desk on Live Map",
    description: "Choose a silent desk, group study table, or private soundproof cabin directly from the 2D floor layout.",
    previewLabel: "Cabin #C-1 • Zone A",
    previewStatus: "Instant reservation"
  },
  {
    step: "03",
    title: "Scan Desk QR to Check In",
    description: "Arrive at your seat and scan the desk QR code with the SmartLib app to verify your occupancy instantly.",
    previewLabel: "Desk QR Verified",
    previewStatus: "Session started"
  },
  {
    step: "04",
    title: "Track Study & Earn Rewards",
    description: "Log focused study hours, extend sessions when needed, reserve books, and climb loyalty milestones.",
    previewLabel: "21.3 hrs Studied",
    previewStatus: "+120 pts earned"
  }
];
const defaultFaqList = [
  {
    question: "How does interactive seat booking prevent overcrowding?",
    answer: "SmartLib displays live floor plans with real-time seat states (Available, Reserved, Occupied). Once you reserve a desk, it is locked exclusively for your slot so you never commute to a full room.",
    open: true
  },
  {
    question: "What happens if someone books a seat and does not show up?",
    answer: "SmartLib enforces an automatic check-in grace window. If the student does not scan the desk QR code within the configured window, the reservation auto-releases and notifies the next student in the queue.",
    open: false
  },
  {
    question: "How do I install the SmartLib Android Mobile App (APK)?",
    answer: 'Click the "Download Android APK" button in the Mobile App section below to download SmartLib v1.0.3 directly. Open the downloaded file on your Android 8.0+ phone, allow installation from your browser if prompted, and sign in with your existing student credentials.',
    open: false
  },
  {
    question: "Can iPhone or desktop users access SmartLib without the APK?",
    answer: "Yes! The full SmartLib Web Portal works smoothly on iOS Safari, Android browsers, tablets, and desktops with the same live seat maps, QR check-in, book catalog, and analytics.",
    open: false
  },
  {
    question: "How can libraries or institutions onboard their campus?",
    answer: "Use the Contact Details or Campus Inquiry form at the bottom of this page. Our team helps configure your multi-floor layouts, seat QR codes, book inventory, and librarian accounts.",
    open: false
  }
];
const _hoisted_1 = { class: "min-h-screen bg-white text-slate-800 antialiased selection:bg-blue-600 selection:text-white" };
const _hoisted_2 = ["src", "alt"];
const _hoisted_3 = {
  "aria-label": "Primary navigation",
  class: "hidden lg:flex items-center gap-7"
};
const _hoisted_4 = ["href"];
const _hoisted_5 = { class: "flex items-center gap-2.5 sm:gap-3" };
const _hoisted_6 = {
  href: "#download-app",
  class: "hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/70 transition-all"
};
const _hoisted_7 = ["aria-expanded"];
const _hoisted_8 = {
  key: 0,
  class: "absolute top-16 sm:top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl p-5 lg:hidden flex flex-col gap-1"
};
const _hoisted_9 = ["href"];
const _hoisted_10 = { class: "pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5" };
const _hoisted_11 = { class: "relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/25 to-white" };
const _hoisted_12 = { class: "max-w-7xl mx-auto px-5 sm:px-6 relative z-10" };
const _hoisted_13 = { class: "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center" };
const _hoisted_14 = { class: "lg:col-span-6 flex flex-col items-start text-left" };
const _hoisted_15 = { class: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-9" };
const _hoisted_16 = {
  href: "#download-app",
  class: "px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs hover:border-slate-300 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
};
const _hoisted_17 = { class: "lg:col-span-6 relative flex justify-center items-center" };
const _hoisted_18 = { class: "relative w-full max-w-lg lg:max-w-xl" };
const _hoisted_19 = { class: "bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 rounded-3xl p-3 sm:p-4 overflow-hidden group" };
const _hoisted_20 = ["src"];
const _hoisted_21 = {
  id: "problem-solution",
  class: "py-16 sm:py-24 bg-slate-50/70 border-y border-slate-200/80"
};
const _hoisted_22 = { class: "max-w-7xl mx-auto px-5 sm:px-6" };
const _hoisted_23 = { class: "max-w-3xl mx-auto text-center mb-10" };
const _hoisted_24 = { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-50 border border-rose-200/80 text-rose-600 mb-3" };
const _hoisted_25 = { class: "flex justify-center mb-10" };
const _hoisted_26 = {
  role: "tablist",
  "aria-label": "Select role to view problems and solutions",
  class: "inline-flex bg-white border border-slate-200 p-1.5 rounded-2xl shadow-xs gap-1.5"
};
const _hoisted_27 = ["aria-selected"];
const _hoisted_28 = ["aria-selected"];
const _hoisted_29 = { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-100 text-left" };
const _hoisted_30 = { class: "flex items-center gap-3" };
const _hoisted_31 = { class: "text-[10px] font-bold uppercase tracking-wider text-slate-400 block" };
const _hoisted_32 = { class: "text-lg sm:text-xl font-bold text-slate-900" };
const _hoisted_33 = { class: "text-xs text-slate-500 max-w-md" };
const _hoisted_34 = { class: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch" };
const _hoisted_35 = { class: "bg-rose-50/45 border border-rose-200/70 rounded-2xl p-5 sm:p-6 text-left flex flex-col" };
const _hoisted_36 = { class: "flex items-center justify-between gap-2 pb-4 mb-4 border-b border-rose-200/60" };
const _hoisted_37 = { class: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700" };
const _hoisted_38 = { class: "space-y-3.5 flex-1" };
const _hoisted_39 = { class: "h-7 w-7 rounded-lg bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5" };
const _hoisted_40 = { class: "min-w-0" };
const _hoisted_41 = { class: "text-sm font-bold text-slate-900 leading-snug" };
const _hoisted_42 = { class: "text-xs text-slate-600 leading-relaxed mt-1" };
const _hoisted_43 = { class: "bg-emerald-50/40 border border-emerald-200/70 rounded-2xl p-5 sm:p-6 text-left flex flex-col" };
const _hoisted_44 = { class: "flex items-center justify-between gap-2 pb-4 mb-4 border-b border-emerald-200/60" };
const _hoisted_45 = { class: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700" };
const _hoisted_46 = { class: "space-y-3.5 flex-1" };
const _hoisted_47 = { class: "h-7 w-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5" };
const _hoisted_48 = { class: "min-w-0 flex-1" };
const _hoisted_49 = { class: "flex flex-wrap items-center justify-between gap-2" };
const _hoisted_50 = { class: "text-sm font-bold text-slate-900 leading-snug" };
const _hoisted_51 = { class: "text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full" };
const _hoisted_52 = { class: "text-xs text-slate-600 leading-relaxed mt-1" };
const _hoisted_53 = {
  id: "features",
  class: "py-16 sm:py-24 bg-white"
};
const _hoisted_54 = { class: "max-w-7xl mx-auto px-5 sm:px-6" };
const _hoisted_55 = { class: "text-center max-w-3xl mx-auto mb-14" };
const _hoisted_56 = { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3" };
const _hoisted_57 = { class: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" };
const _hoisted_58 = { class: "lg:col-span-4 flex flex-col gap-2.5" };
const _hoisted_59 = ["onClick"];
const _hoisted_60 = { class: "min-w-0 flex-1" };
const _hoisted_61 = { class: "text-[11px] text-slate-500 block truncate mt-0.5" };
const _hoisted_62 = { class: "lg:col-span-8 flex" };
const _hoisted_63 = { class: "w-full bg-white border border-slate-200 shadow-xl shadow-slate-900/5 rounded-3xl overflow-hidden flex flex-col justify-between" };
const _hoisted_64 = { class: "md:col-span-7 p-7 sm:p-9 flex flex-col justify-center text-left" };
const _hoisted_65 = { class: "inline-flex items-center gap-2 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mb-4" };
const _hoisted_66 = { class: "text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug" };
const _hoisted_67 = { class: "text-xs sm:text-sm text-slate-600 leading-relaxed mb-6" };
const _hoisted_68 = { class: "space-y-3" };
const _hoisted_69 = { class: "h-5 w-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5" };
const _hoisted_70 = { class: "md:col-span-5 bg-gradient-to-br from-slate-50 to-blue-50/40 border-t md:border-t-0 md:border-l border-slate-200 flex items-center justify-center p-6 min-h-[300px]" };
const _hoisted_71 = {
  key: 0,
  class: "w-full max-w-[270px]"
};
const _hoisted_72 = { class: "grid grid-cols-4 gap-2" };
const _hoisted_73 = ["onClick", "disabled"];
const _hoisted_74 = { class: "text-[8px] font-medium opacity-80" };
const _hoisted_75 = { class: "bg-white border border-slate-200 rounded-xl p-2.5 text-center mt-4 shadow-2xs" };
const _hoisted_76 = { class: "text-xs font-semibold text-slate-700" };
const _hoisted_77 = {
  key: 1,
  class: "w-full max-w-[240px] bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center"
};
const _hoisted_78 = { class: "h-32 w-32 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center p-2 relative overflow-hidden" };
const _hoisted_79 = { class: "mt-3 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full" };
const _hoisted_80 = {
  key: 2,
  class: "w-full max-w-[270px] bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm text-left"
};
const _hoisted_81 = { class: "relative mb-3" };
const _hoisted_82 = { class: "space-y-2 max-h-[175px] overflow-y-auto pr-1" };
const _hoisted_83 = { class: "min-w-0" };
const _hoisted_84 = { class: "text-xs font-semibold text-slate-800 truncate" };
const _hoisted_85 = { class: "text-[10px] text-slate-500 mt-0.5" };
const _hoisted_86 = { class: "text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md shrink-0" };
const _hoisted_87 = {
  key: 3,
  class: "w-full max-w-[260px] bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-left space-y-3"
};
const _hoisted_88 = { class: "flex items-center justify-between" };
const _hoisted_89 = { class: "p-3 rounded-xl bg-emerald-50 border border-emerald-200" };
const _hoisted_90 = { class: "text-[10px] text-emerald-700 mt-0.5" };
const _hoisted_91 = {
  key: 4,
  class: "w-full max-w-[265px] bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-left"
};
const _hoisted_92 = { class: "flex items-end justify-between h-24 pt-3 border-b border-slate-100 px-1.5" };
const _hoisted_93 = {
  key: 5,
  class: "w-full max-w-[270px] space-y-2.5 text-left"
};
const _hoisted_94 = { class: "min-w-0" };
const _hoisted_95 = { class: "text-[9px] font-bold text-blue-700 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100" };
const _hoisted_96 = { class: "text-xs font-bold text-slate-900 mt-1.5 truncate" };
const _hoisted_97 = { class: "text-[10px] text-slate-500 mt-0.5" };
const _hoisted_98 = ["onClick"];
const _hoisted_99 = { class: "bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between" };
const _hoisted_100 = { class: "flex items-center gap-2.5" };
const _hoisted_101 = {
  id: "how-it-works",
  class: "py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden"
};
const _hoisted_102 = { class: "max-w-7xl mx-auto px-5 sm:px-6 relative z-10" };
const _hoisted_103 = { class: "text-center max-w-2xl mx-auto mb-14" };
const _hoisted_104 = { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3" };
const _hoisted_105 = { class: "relative" };
const _hoisted_106 = { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10" };
const _hoisted_107 = { class: "flex items-center justify-between gap-2 mb-5" };
const _hoisted_108 = { class: "h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-600/25 group-hover:scale-105 transition-transform" };
const _hoisted_109 = { class: "text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full" };
const _hoisted_110 = { class: "text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug" };
const _hoisted_111 = { class: "text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5" };
const _hoisted_112 = { class: "pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2" };
const _hoisted_113 = { class: "min-w-0" };
const _hoisted_114 = { class: "text-[11px] font-bold text-slate-800 truncate" };
const _hoisted_115 = { class: "text-[10px] font-medium text-emerald-600 flex items-center gap-1 mt-0.5" };
const _hoisted_116 = { class: "truncate" };
const _hoisted_117 = {
  key: 0,
  "aria-hidden": "true",
  class: "h-7 w-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:border-blue-200 transition-colors shrink-0"
};
const _hoisted_118 = {
  key: 1,
  "aria-hidden": "true",
  class: "h-7 w-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0"
};
const _hoisted_119 = {
  id: "mobile-app",
  class: "py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden"
};
const _hoisted_120 = { class: "max-w-7xl mx-auto px-5 sm:px-6 relative z-10" };
const _hoisted_121 = { class: "grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" };
const _hoisted_122 = { class: "lg:col-span-6 text-left" };
const _hoisted_123 = { class: "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-500/15 border border-blue-400/30 text-blue-300 mb-4" };
const _hoisted_124 = ["onClick"];
const _hoisted_125 = { class: "flex items-center justify-between gap-2 mb-1.5" };
const _hoisted_126 = { class: "text-xs font-bold text-white" };
const _hoisted_127 = { class: "text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/25 text-blue-200" };
const _hoisted_128 = { class: "text-[11px] text-slate-300 leading-relaxed line-clamp-2" };
const _hoisted_129 = { class: "grid grid-cols-2 gap-3 text-xs text-slate-300" };
const _hoisted_130 = { class: "flex items-center gap-2" };
const _hoisted_131 = { class: "flex items-center gap-2" };
const _hoisted_132 = { class: "flex items-center gap-2" };
const _hoisted_133 = { class: "flex items-center gap-2" };
const _hoisted_134 = { class: "w-[260px] sm:w-[278px] bg-slate-900 border-[5px] border-slate-700/90 rounded-[38px] p-1.5 shadow-2xl shadow-black/60 relative" };
const _hoisted_135 = { class: "rounded-[28px] overflow-hidden bg-slate-900 relative w-full aspect-[474/1024]" };
const _hoisted_136 = ["src", "alt"];
const _hoisted_137 = { class: "mt-5 flex flex-col items-center gap-2.5 max-w-[300px] text-center" };
const _hoisted_138 = {
  class: "flex items-center gap-2",
  role: "tablist",
  "aria-label": "Mobile app screen preview"
};
const _hoisted_139 = ["aria-selected", "aria-label", "onClick"];
const _hoisted_140 = { class: "text-xs font-semibold text-slate-200" };
const _hoisted_141 = { class: "text-slate-400 font-normal" };
const _hoisted_142 = {
  id: "download-app",
  class: "mt-16 pt-12 border-t border-white/10"
};
const _hoisted_143 = { class: "bg-gradient-to-br from-blue-600/20 via-slate-900 to-indigo-900/30 border border-white/15 rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6" };
const _hoisted_144 = { class: "text-left" };
const _hoisted_145 = { class: "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 mb-3" };
const _hoisted_146 = { class: "shrink-0 flex items-center" };
const _hoisted_147 = {
  href: "/downloads/smartlib.apk",
  download: "SmartLib-v1.0.3.apk",
  class: "px-7 py-4 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-blue-50 shadow-lg shadow-black/25 active:scale-[0.98] transition-all inline-flex items-center gap-2.5"
};
const _hoisted_148 = {
  id: "pricing",
  class: "py-16 sm:py-24 bg-white"
};
const _hoisted_149 = { class: "max-w-7xl mx-auto px-5 sm:px-6 text-center" };
const _hoisted_150 = { class: "flex justify-center items-center gap-3 mb-12" };
const _hoisted_151 = ["aria-pressed"];
const _hoisted_152 = { class: "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch" };
const _hoisted_153 = { class: "bg-white border border-slate-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between text-left hover:border-slate-300 transition-all" };
const _hoisted_154 = { class: "space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600" };
const _hoisted_155 = { class: "flex items-center gap-2" };
const _hoisted_156 = { class: "flex items-center gap-2" };
const _hoisted_157 = { class: "flex items-center gap-2" };
const _hoisted_158 = { class: "bg-white border-2 border-blue-600 rounded-2xl p-7 shadow-xl shadow-blue-600/10 flex flex-col justify-between text-left relative" };
const _hoisted_159 = { class: "my-6 flex items-baseline" };
const _hoisted_160 = { class: "text-3xl font-extrabold text-slate-900" };
const _hoisted_161 = { class: "space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600" };
const _hoisted_162 = { class: "flex items-center gap-2" };
const _hoisted_163 = { class: "flex items-center gap-2" };
const _hoisted_164 = { class: "flex items-center gap-2" };
const _hoisted_165 = { class: "flex items-center gap-2" };
const _hoisted_166 = { class: "bg-white border border-slate-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between text-left hover:border-slate-300 transition-all" };
const _hoisted_167 = { class: "space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600" };
const _hoisted_168 = { class: "flex items-center gap-2" };
const _hoisted_169 = { class: "flex items-center gap-2" };
const _hoisted_170 = { class: "flex items-center gap-2" };
const _hoisted_171 = { class: "flex items-center gap-2" };
const _hoisted_172 = {
  id: "faq",
  class: "py-16 sm:py-24 bg-slate-50/70 border-y border-slate-200/80"
};
const _hoisted_173 = { class: "max-w-4xl mx-auto px-5 sm:px-6" };
const _hoisted_174 = { class: "text-center max-w-2xl mx-auto mb-12" };
const _hoisted_175 = { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-700 mb-3" };
const _hoisted_176 = { class: "space-y-3" };
const _hoisted_177 = ["onClick", "aria-expanded", "aria-controls"];
const _hoisted_178 = { class: "text-xs sm:text-sm font-bold text-slate-900" };
const _hoisted_179 = ["id"];
const _hoisted_180 = {
  id: "contact",
  class: "py-16 sm:py-24 bg-white"
};
const _hoisted_181 = { class: "max-w-7xl mx-auto px-5 sm:px-6" };
const _hoisted_182 = { class: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" };
const _hoisted_183 = { class: "lg:col-span-5 text-left" };
const _hoisted_184 = { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3" };
const _hoisted_185 = { class: "text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3" };
const _hoisted_186 = { class: "space-y-4" };
const _hoisted_187 = { class: "p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3" };
const _hoisted_188 = { class: "flex items-center gap-3.5 min-w-0" };
const _hoisted_189 = { class: "h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0" };
const _hoisted_190 = { class: "min-w-0" };
const _hoisted_191 = ["href"];
const _hoisted_192 = { class: "p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3" };
const _hoisted_193 = { class: "flex items-center gap-3.5 min-w-0" };
const _hoisted_194 = { class: "h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0" };
const _hoisted_195 = { class: "min-w-0" };
const _hoisted_196 = ["href"];
const _hoisted_197 = { class: "p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5" };
const _hoisted_198 = { class: "h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0" };
const _hoisted_199 = { class: "lg:col-span-7" };
const _hoisted_200 = { class: "bg-slate-50/70 border border-slate-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs" };
const _hoisted_201 = {
  key: 0,
  class: "p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-3"
};
const _hoisted_202 = { class: "flex items-center gap-2.5 text-emerald-800 font-bold text-sm" };
const _hoisted_203 = { class: "text-xs text-emerald-700 leading-relaxed" };
const _hoisted_204 = { class: "flex flex-wrap gap-2.5 pt-1" };
const _hoisted_205 = ["href"];
const _hoisted_206 = { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" };
const _hoisted_207 = {
  key: 0,
  class: "text-xs font-semibold text-rose-600"
};
const _hoisted_208 = {
  type: "submit",
  class: "w-full sm:w-auto px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
};
const _hoisted_209 = { class: "bg-slate-950 text-slate-300 border-t border-slate-800 py-14" };
const _hoisted_210 = { class: "max-w-7xl mx-auto px-5 sm:px-6" };
const _hoisted_211 = { class: "grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90" };
const _hoisted_212 = { class: "md:col-span-4 text-left" };
const _hoisted_213 = ["src", "alt"];
const _hoisted_214 = { class: "text-xs text-slate-400 leading-relaxed max-w-sm" };
const _hoisted_215 = { class: "md:col-span-4 text-left" };
const _hoisted_216 = { class: "bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5 text-xs" };
const _hoisted_217 = { class: "flex items-center gap-2 text-slate-200" };
const _hoisted_218 = ["href"];
const _hoisted_219 = { class: "flex items-center gap-2 text-slate-200" };
const _hoisted_220 = ["href"];
const _hoisted_221 = { class: "pt-2 border-t border-slate-800 flex items-start gap-2 text-[11px] text-slate-400" };
const _hoisted_222 = { class: "pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-500" };
const _hoisted_223 = { class: "flex items-center gap-5" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LandingPage",
  setup(__props) {
    const {
      appName,
      appLogo,
      siteDescription,
      contactEmail,
      contactPhone,
      allowUserRegistration,
      maxCheckinTimeMinutes,
      queueHoldMinutes,
      maxBooksPerStudent,
      fetchPublicSettings
    } = useSettings();
    const navLinks = [
      { label: "Problem & Solution", href: "#problem-solution" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Mobile App", href: "#mobile-app" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" }
    ];
    const hasScrolled = ref(false);
    const mobileMenuOpen = ref(false);
    const onScroll = () => {
      hasScrolled.value = window.scrollY > 20;
    };
    onMounted(() => {
      fetchPublicSettings();
      window.addEventListener("scroll", onScroll, { passive: true });
    });
    onUnmounted(() => {
      window.removeEventListener("scroll", onScroll);
    });
    const activePersona = ref("students");
    const problemSolutionGroups = [
      {
        key: "students",
        icon: GraduationCap,
        eyebrow: "Student Experience",
        title: "For Students",
        subtitle: "Problems students face every day, and how SmartLib solves each one.",
        problemHeading: "Student Problems",
        solutionHeading: "How SmartLib Solves Them",
        items: studentProblemSolutions
      },
      {
        key: "librarians",
        icon: Briefcase,
        eyebrow: "Library Operations",
        title: "For Librarians",
        subtitle: "Daily management headaches for library staff, and how SmartLib fixes them.",
        problemHeading: "Librarian Problems",
        solutionHeading: "How SmartLib Solves Them",
        items: librarianProblemSolutions
      }
    ];
    const activeProblemGroup = computed(
      () => problemSolutionGroups.find((g) => g.key === activePersona.value) ?? problemSolutionGroups[0]
    );
    const activeFeature = ref(0);
    const featuresList = computed(() => [
      {
        tabTitle: "Interactive Seat Booking",
        tabIcon: MapPin,
        summary: "2D floor zoning, cabins & live desk availability",
        title: "Interactive Floor Maps & Real-Time Seat Booking",
        description: "Pick your exact desk from color-coded Silent Study Halls, Group Tables, or Soundproof Cabins with live collision prevention.",
        bullets: [
          "2D floor zoning across multiple library branches",
          "Instant availability & active session countdowns",
          "Seamless seat extensions without losing your spot"
        ]
      },
      {
        tabTitle: "QR Desk Check-In",
        tabIcon: QrCode,
        summary: `${maxCheckinTimeMinutes.value}-minute auto-release & verification`,
        title: "Instant Desk QR Check-In & Ghost-Seat Protection",
        description: `Students scan the unique desk QR sticker upon arrival. Reservations unchecked after ${maxCheckinTimeMinutes.value} minutes auto-release so no seat sits idle.`,
        bullets: [
          "Built-in mobile camera QR scanner",
          `Automated ${maxCheckinTimeMinutes.value}-minute check-in grace guard`,
          "Real-time occupancy sync on librarian consoles"
        ]
      },
      {
        tabTitle: "Unified Book Catalog",
        tabIcon: BookOpen,
        summary: `Physical holds & up to ${maxBooksPerStudent.value} books per student`,
        title: "Physical & Digital E-Book Catalog Management",
        description: "Search curated CA and university textbooks, verify live shelf copy counts, place digital reservations, or access approved PDF downloads.",
        bullets: [
          "Branch-filtered catalog & smart recommendations",
          `Track up to ${maxBooksPerStudent.value} concurrent book borrows`,
          "Automated pickup, return & overdue notifications"
        ]
      },
      {
        tabTitle: "Smart Queue & Waitlist",
        tabIcon: Bell,
        summary: `${queueHoldMinutes.value}-minute priority hold alerts`,
        title: "Automated Waitlist Queue & Instant Turn Alerts",
        description: `When a room hits full capacity, students join the digital queue. As soon as a desk frees up, it is held for ${queueHoldMinutes.value} minutes with a push notification.`,
        bullets: [
          "Live queue position tracking on Web & Mobile",
          `Dedicated ${queueHoldMinutes.value}-minute turn hold window`,
          "Fair first-in, first-served seat allocation"
        ]
      },
      {
        tabTitle: "Study Goal Analytics",
        tabIcon: TrendingUp,
        summary: "Weekly trends, focus consistency & peak hours",
        title: "Personal Study Analytics & Institutional Reports",
        description: "Students monitor weekly study targets and focus streaks, while librarians export scheduled PDF and CSV attendance reports.",
        bullets: [
          "Weekly & monthly target progress rings",
          "Focus consistency & peak study window metrics",
          "Automated librarian PDF/CSV scheduled reports"
        ]
      },
      {
        tabTitle: "Events, Loyalty & AI Tutor",
        tabIcon: Award,
        summary: "Digital pass tickets, points & ICAP study assistant",
        title: "Workshops, Loyalty Rewards & ICAP AI Assistant",
        description: "Register for seminars with instant QR pass tickets, earn loyalty points per checked-in hour, and consult the integrated AI study tutor.",
        bullets: [
          "One-tap event registration & Digital Pass Tickets",
          "Points milestones for consistent library attendance",
          "Built-in ICAP CA study assistant & Q&A support"
        ]
      }
    ]);
    const mockSeats = ref([
      { id: "1", label: "A1", status: "available" },
      { id: "2", label: "A2", status: "booked" },
      { id: "3", label: "A3", status: "available" },
      { id: "4", label: "A4", status: "available" },
      { id: "5", label: "C1", status: "selected" },
      { id: "6", label: "C2", status: "available" },
      { id: "7", label: "C3", status: "booked" },
      { id: "8", label: "C4", status: "available" }
    ]);
    const toggleMockSeat = (id) => {
      mockSeats.value.forEach((seat) => {
        if (seat.id === id && seat.status !== "booked") {
          seat.status = seat.status === "selected" ? "available" : "selected";
        } else if (seat.status === "selected") {
          seat.status = "available";
        }
      });
    };
    const selectedSeatLabel = computed(() => {
      const found = mockSeats.value.find((s) => s.status === "selected");
      return found ? found.label : null;
    });
    const mockSearchQuery = ref("");
    const mockBooks = [
      { title: "Introduction to Business (PRC-05)", author: "CA Pakistan Edition", copies: 4 },
      { title: "Foundation Accounting (Paper-1)", author: "CA Nitin Goel", copies: 1 },
      { title: "Corporate & Economic Laws", author: "Legal Press", copies: 3 },
      { title: "Audit & Assurance Standards", author: "ICAP Study Text", copies: 2 }
    ];
    const filteredMockBooks = computed(() => {
      const q = mockSearchQuery.value.trim().toLowerCase();
      if (!q) return mockBooks;
      return mockBooks.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      );
    });
    const weeklyStudyBars = [
      { day: "M", height: "42%", highlight: false },
      { day: "T", height: "65%", highlight: false },
      { day: "W", height: "55%", highlight: false },
      { day: "T", height: "88%", highlight: true },
      { day: "F", height: "48%", highlight: false },
      { day: "S", height: "92%", highlight: true }
    ];
    const mockEvents = ref([
      { title: "CA Awareness Seminar", category: "Workshop", time: "Aug 26 • Main Hall", registered: true },
      { title: "CAF Audit Case Study Circle", category: "Study Group", time: "Tomorrow • 2:00 PM", registered: false }
    ]);
    const stepIcons = [Search, MapPin, QrCode, TrendingUp];
    const activeMobileScreen = ref(0);
    const isMobileAutoPaused = ref(false);
    let mobileAutoTimer = null;
    const startMobileAutoCycle = () => {
      if (mobileAutoTimer) clearInterval(mobileAutoTimer);
      if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      mobileAutoTimer = setInterval(() => {
        if (!isMobileAutoPaused.value) {
          activeMobileScreen.value = (activeMobileScreen.value + 1) % mobileAppScreens.length;
        }
      }, 3500);
    };
    const selectMobileScreen = (idx) => {
      activeMobileScreen.value = idx;
      startMobileAutoCycle();
    };
    onMounted(() => {
      startMobileAutoCycle();
    });
    onUnmounted(() => {
      if (mobileAutoTimer) {
        clearInterval(mobileAutoTimer);
        mobileAutoTimer = null;
      }
    });
    const isAnnual = ref(true);
    const faqList = ref(defaultFaqList.map((item) => ({ ...item })));
    const toggleFaq = (idx) => {
      faqList.value[idx].open = !faqList.value[idx].open;
    };
    const sanitizedPhone = computed(() => (contactPhone.value || "+92 3432999924").replace(/[^\d+]/g, ""));
    const copiedField = ref(null);
    const copyContactValue = async (val, field) => {
      try {
        await navigator.clipboard.writeText(val);
        copiedField.value = field;
        setTimeout(() => {
          copiedField.value = null;
        }, 2200);
      } catch {
        copiedField.value = null;
      }
    };
    const contactForm = ref({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    const contactError = ref("");
    const contactSubmitted = ref(false);
    const mailtoInquiryHref = computed(() => {
      const subject = encodeURIComponent(contactForm.value.subject || "SmartLib Inquiry");
      const body = encodeURIComponent(
        `Name: ${contactForm.value.name}
Email: ${contactForm.value.email}

Message:
${contactForm.value.message}`
      );
      return `mailto:${contactEmail.value}?subject=${subject}&body=${body}`;
    });
    const submitContactForm = () => {
      contactError.value = "";
      if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message) {
        contactError.value = "Please fill in your name, email address, and message.";
        return;
      }
      contactSubmitted.value = true;
    };
    const resetContactForm = () => {
      contactSubmitted.value = false;
      contactError.value = "";
      contactForm.value = {
        name: "",
        email: "",
        subject: "",
        message: ""
      };
    };
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("header", {
          class: normalizeClass([
            "fixed left-0 right-0 z-50 transition-all duration-300 flex justify-center px-4",
            hasScrolled.value ? "top-3 sm:top-4" : "top-0"
          ])
        }, [
          createBaseVNode("div", {
            class: normalizeClass([
              "w-full transition-all duration-300 flex items-center justify-between",
              hasScrolled.value ? "max-w-6xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-lg shadow-slate-900/5 rounded-full px-5 sm:px-6 py-2.5" : "max-w-7xl bg-transparent px-4 sm:px-6 py-4 sm:py-5"
            ])
          }, [
            createVNode(_component_router_link, {
              to: "/",
              class: "flex items-center gap-2.5 group shrink-0",
              "aria-label": "SmartLib Home"
            }, {
              default: withCtx(() => [
                createBaseVNode("img", {
                  src: unref(appLogo) || unref(smartlibLogo),
                  alt: unref(appName),
                  class: "h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                }, null, 8, _hoisted_2)
              ]),
              _: 1
            }),
            createBaseVNode("nav", _hoisted_3, [
              (openBlock(), createElementBlock(Fragment, null, renderList(navLinks, (link) => {
                return createBaseVNode("a", {
                  key: link.href,
                  href: link.href,
                  class: "text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                }, toDisplayString(link.label), 9, _hoisted_4);
              }), 64))
            ]),
            createBaseVNode("div", _hoisted_5, [
              createBaseVNode("a", _hoisted_6, [
                createVNode(unref(Smartphone), { class: "h-3.5 w-3.5 text-blue-600" }),
                _cache[18] || (_cache[18] = createBaseVNode("span", null, "Get App", -1))
              ]),
              createVNode(_component_router_link, {
                to: "/login",
                class: "inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/20 hover:shadow-md hover:shadow-blue-600/25 active:scale-[0.98] transition-all"
              }, {
                default: withCtx(() => [
                  _cache[19] || (_cache[19] = createBaseVNode("span", null, "Sign In", -1)),
                  createVNode(unref(ChevronRight), { class: "h-3.5 w-3.5" })
                ]),
                _: 1
              }),
              createBaseVNode("button", {
                type: "button",
                onClick: _cache[0] || (_cache[0] = ($event) => mobileMenuOpen.value = !mobileMenuOpen.value),
                "aria-expanded": mobileMenuOpen.value,
                "aria-label": "Toggle navigation menu",
                class: "lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              }, [
                !mobileMenuOpen.value ? (openBlock(), createBlock(unref(Menu), {
                  key: 0,
                  class: "h-5 w-5"
                })) : (openBlock(), createBlock(unref(X), {
                  key: 1,
                  class: "h-5 w-5"
                }))
              ], 8, _hoisted_7)
            ])
          ], 2),
          createVNode(Transition, { name: "slide-fade" }, {
            default: withCtx(() => [
              mobileMenuOpen.value ? (openBlock(), createElementBlock("div", _hoisted_8, [
                (openBlock(), createElementBlock(Fragment, null, renderList(navLinks, (link) => {
                  return createBaseVNode("a", {
                    key: link.href,
                    onClick: _cache[1] || (_cache[1] = ($event) => mobileMenuOpen.value = false),
                    href: link.href,
                    class: "text-xs font-semibold text-slate-700 hover:text-blue-600 py-2.5 px-2 rounded-lg hover:bg-slate-50 transition-colors"
                  }, toDisplayString(link.label), 9, _hoisted_9);
                }), 64)),
                createBaseVNode("div", _hoisted_10, [
                  createBaseVNode("a", {
                    onClick: _cache[2] || (_cache[2] = ($event) => mobileMenuOpen.value = false),
                    href: "#download-app",
                    class: "text-center py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
                  }, " Download APK "),
                  createVNode(_component_router_link, {
                    to: "/login",
                    onClick: _cache[3] || (_cache[3] = ($event) => mobileMenuOpen.value = false),
                    class: "text-center py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
                  }, {
                    default: withCtx(() => [..._cache[20] || (_cache[20] = [
                      createTextVNode(" Sign In ", -1)
                    ])]),
                    _: 1
                  })
                ])
              ])) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ], 2),
        createBaseVNode("main", null, [
          createBaseVNode("section", _hoisted_11, [
            _cache[26] || (_cache[26] = createBaseVNode("div", {
              "aria-hidden": "true",
              class: "pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
            }, null, -1)),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("div", _hoisted_14, [
                  _cache[23] || (_cache[23] = createStaticVNode('<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-white border border-blue-200/80 text-blue-700 shadow-xs mb-6" data-v-2c0c9a7c><span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" data-v-2c0c9a7c></span><span data-v-2c0c9a7c>SmartLib Web Portal &amp; Android App</span></div><h1 class="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-slate-900 mb-5" data-v-2c0c9a7c> Smart Library. <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 mt-1" data-v-2c0c9a7c> Smarter Learning. </span></h1><p class="text-sm sm:text-base text-slate-600 mb-8 max-w-xl leading-relaxed font-normal" data-v-2c0c9a7c> SmartLib helps students discover nearby libraries, book study seats on live floor maps, scan desk QR codes to check in, read physical &amp; digital books, and learn faster with SmartLib AI across Web and Mobile. </p>', 3)),
                  createBaseVNode("div", _hoisted_15, [
                    createVNode(_component_router_link, {
                      to: "/login",
                      class: "px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    }, {
                      default: withCtx(() => [
                        _cache[21] || (_cache[21] = createBaseVNode("span", null, "Sign In", -1)),
                        createVNode(unref(ArrowRight), { class: "h-4 w-4" })
                      ]),
                      _: 1
                    }),
                    createBaseVNode("a", _hoisted_16, [
                      createVNode(unref(Download), { class: "h-4 w-4 text-blue-600" }),
                      _cache[22] || (_cache[22] = createBaseVNode("span", null, "Download Mobile App", -1))
                    ])
                  ]),
                  _cache[24] || (_cache[24] = createStaticVNode('<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-200/80 w-full" data-v-2c0c9a7c><div data-v-2c0c9a7c><p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight" data-v-2c0c9a7c>12,500+</p><p class="text-[11px] font-medium text-slate-500 mt-0.5" data-v-2c0c9a7c>Active Students</p></div><div data-v-2c0c9a7c><p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight" data-v-2c0c9a7c>24+</p><p class="text-[11px] font-medium text-slate-500 mt-0.5" data-v-2c0c9a7c>Partner Libraries</p></div><div data-v-2c0c9a7c><p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight" data-v-2c0c9a7c>45,000+</p><p class="text-[11px] font-medium text-slate-500 mt-0.5" data-v-2c0c9a7c>Seat Bookings</p></div><div data-v-2c0c9a7c><p class="text-xl sm:text-2xl font-bold text-blue-600 tracking-tight" data-v-2c0c9a7c>99.4%</p><p class="text-[11px] font-medium text-slate-500 mt-0.5" data-v-2c0c9a7c>QR Check-In</p></div></div>', 1))
                ]),
                createBaseVNode("div", _hoisted_17, [
                  _cache[25] || (_cache[25] = createBaseVNode("div", {
                    "aria-hidden": "true",
                    class: "absolute -inset-6 bg-gradient-to-tr from-blue-500/15 via-cyan-400/10 to-indigo-500/15 rounded-full blur-3xl opacity-80"
                  }, null, -1)),
                  createBaseVNode("div", _hoisted_18, [
                    createBaseVNode("div", _hoisted_19, [
                      createBaseVNode("img", {
                        src: unref(heroMobileImg),
                        alt: "SmartLib Dashboard & Mobile Seat Booking Showcase",
                        fetchpriority: "high",
                        class: "w-full h-auto rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                      }, null, 8, _hoisted_20)
                    ])
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_21, [
            createBaseVNode("div", _hoisted_22, [
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("span", _hoisted_24, [
                  createVNode(unref(TriangleAlert), { class: "h-3.5 w-3.5" }),
                  _cache[27] || (_cache[27] = createBaseVNode("span", null, "Problems & Solutions", -1))
                ]),
                _cache[28] || (_cache[28] = createBaseVNode("h2", { class: "text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3" }, " Common Library Problems & How SmartLib Fixes Them ", -1)),
                _cache[29] || (_cache[29] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600 leading-relaxed" }, " Switch between Students and Librarians to see each problem one by one and how SmartLib solves it simply. ", -1))
              ]),
              createBaseVNode("div", _hoisted_25, [
                createBaseVNode("div", _hoisted_26, [
                  createBaseVNode("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": activePersona.value === "students",
                    onClick: _cache[4] || (_cache[4] = ($event) => activePersona.value = "students"),
                    class: normalizeClass([
                      "px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer",
                      activePersona.value === "students" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    ])
                  }, [
                    createVNode(unref(GraduationCap), { class: "h-4 w-4" }),
                    _cache[30] || (_cache[30] = createBaseVNode("span", null, "For Students", -1))
                  ], 10, _hoisted_27),
                  createBaseVNode("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": activePersona.value === "librarians",
                    onClick: _cache[5] || (_cache[5] = ($event) => activePersona.value = "librarians"),
                    class: normalizeClass([
                      "px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer",
                      activePersona.value === "librarians" ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    ])
                  }, [
                    createVNode(unref(Briefcase), { class: "h-4 w-4" }),
                    _cache[31] || (_cache[31] = createBaseVNode("span", null, "For Librarians", -1))
                  ], 10, _hoisted_28)
                ])
              ]),
              createVNode(Transition, {
                name: "fade-slide",
                mode: "out-in"
              }, {
                default: withCtx(() => [
                  (openBlock(), createElementBlock("div", {
                    key: activeProblemGroup.value.key,
                    class: "bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-xs"
                  }, [
                    createBaseVNode("div", _hoisted_29, [
                      createBaseVNode("div", _hoisted_30, [
                        createBaseVNode("div", {
                          class: normalizeClass([
                            "h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 border",
                            activeProblemGroup.value.key === "students" ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-slate-900 border-slate-800 text-white"
                          ])
                        }, [
                          (openBlock(), createBlock(resolveDynamicComponent(activeProblemGroup.value.icon), { class: "h-5 w-5" }))
                        ], 2),
                        createBaseVNode("div", null, [
                          createBaseVNode("span", _hoisted_31, toDisplayString(activeProblemGroup.value.eyebrow), 1),
                          createBaseVNode("h3", _hoisted_32, toDisplayString(activeProblemGroup.value.title), 1)
                        ])
                      ]),
                      createBaseVNode("p", _hoisted_33, toDisplayString(activeProblemGroup.value.subtitle), 1)
                    ]),
                    createBaseVNode("div", _hoisted_34, [
                      createBaseVNode("div", _hoisted_35, [
                        createBaseVNode("div", _hoisted_36, [
                          createBaseVNode("span", _hoisted_37, [
                            _cache[32] || (_cache[32] = createBaseVNode("span", { class: "h-2 w-2 rounded-full bg-rose-500" }, null, -1)),
                            createTextVNode(" " + toDisplayString(activeProblemGroup.value.problemHeading), 1)
                          ]),
                          _cache[33] || (_cache[33] = createBaseVNode("span", { class: "text-[10px] font-semibold text-rose-600 bg-white px-2.5 py-0.5 rounded-full border border-rose-200" }, " Before SmartLib ", -1))
                        ]),
                        createBaseVNode("ol", _hoisted_38, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(activeProblemGroup.value.items, (item) => {
                            return openBlock(), createElementBlock("li", {
                              key: `${item.id}-problem`,
                              class: "bg-white border border-rose-100 rounded-xl p-4 shadow-2xs flex items-start gap-3.5"
                            }, [
                              createBaseVNode("span", _hoisted_39, toDisplayString(item.issueCode), 1),
                              createBaseVNode("div", _hoisted_40, [
                                createBaseVNode("h4", _hoisted_41, toDisplayString(item.issueTitle), 1),
                                createBaseVNode("p", _hoisted_42, toDisplayString(item.issueDescription), 1)
                              ])
                            ]);
                          }), 128))
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_43, [
                        createBaseVNode("div", _hoisted_44, [
                          createBaseVNode("span", _hoisted_45, [
                            createVNode(unref(CircleCheck), { class: "h-4 w-4 text-emerald-600" }),
                            createTextVNode(" " + toDisplayString(activeProblemGroup.value.solutionHeading), 1)
                          ]),
                          _cache[34] || (_cache[34] = createBaseVNode("span", { class: "text-[10px] font-semibold text-emerald-700 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200" }, " With SmartLib ", -1))
                        ]),
                        createBaseVNode("ol", _hoisted_46, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(activeProblemGroup.value.items, (item) => {
                            return openBlock(), createElementBlock("li", {
                              key: `${item.id}-solution`,
                              class: "bg-white border border-emerald-100 rounded-xl p-4 shadow-2xs flex items-start gap-3.5"
                            }, [
                              createBaseVNode("span", _hoisted_47, toDisplayString(item.issueCode), 1),
                              createBaseVNode("div", _hoisted_48, [
                                createBaseVNode("div", _hoisted_49, [
                                  createBaseVNode("h4", _hoisted_50, toDisplayString(item.solutionTitle), 1),
                                  createBaseVNode("span", _hoisted_51, toDisplayString(item.impactBadge), 1)
                                ]),
                                createBaseVNode("p", _hoisted_52, toDisplayString(item.solutionDescription), 1)
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ]))
                ]),
                _: 1
              })
            ])
          ]),
          createBaseVNode("section", _hoisted_53, [
            createBaseVNode("div", _hoisted_54, [
              createBaseVNode("div", _hoisted_55, [
                createBaseVNode("span", _hoisted_56, [
                  createVNode(unref(Sparkles), { class: "h-3.5 w-3.5" }),
                  _cache[35] || (_cache[35] = createBaseVNode("span", null, "Platform Capabilities", -1))
                ]),
                _cache[36] || (_cache[36] = createBaseVNode("h2", { class: "text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3" }, " Every Library Workflow, Intelligently Connected ", -1)),
                _cache[37] || (_cache[37] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600 leading-relaxed" }, " Explore each module interactively below — from live seat selection and QR check-in rules to digital books, waitlist queues, and study analytics. ", -1))
              ]),
              createBaseVNode("div", _hoisted_57, [
                createBaseVNode("div", _hoisted_58, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(featuresList.value, (feature, idx) => {
                    return openBlock(), createElementBlock("button", {
                      key: feature.tabTitle,
                      type: "button",
                      onClick: ($event) => activeFeature.value = idx,
                      class: normalizeClass([
                        "w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 relative overflow-hidden cursor-pointer",
                        activeFeature.value === idx ? "bg-blue-50/50 border-blue-300 shadow-sm" : "bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/60"
                      ])
                    }, [
                      createBaseVNode("div", {
                        class: normalizeClass([
                          "absolute left-0 top-0 bottom-0 w-1 transition-all",
                          activeFeature.value === idx ? "bg-blue-600" : "bg-transparent"
                        ])
                      }, null, 2),
                      createBaseVNode("div", {
                        class: normalizeClass([
                          "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                          activeFeature.value === idx ? "bg-blue-600 border-blue-600 text-white" : "bg-slate-50 border-slate-200 text-slate-500"
                        ])
                      }, [
                        (openBlock(), createBlock(resolveDynamicComponent(feature.tabIcon), { class: "h-4.5 w-4.5" }))
                      ], 2),
                      createBaseVNode("div", _hoisted_60, [
                        createBaseVNode("span", {
                          class: normalizeClass([
                            "text-xs sm:text-[13px] font-bold block",
                            activeFeature.value === idx ? "text-blue-700" : "text-slate-800"
                          ])
                        }, toDisplayString(feature.tabTitle), 3),
                        createBaseVNode("span", _hoisted_61, toDisplayString(feature.summary), 1)
                      ])
                    ], 10, _hoisted_59);
                  }), 128))
                ]),
                createBaseVNode("div", _hoisted_62, [
                  createBaseVNode("div", _hoisted_63, [
                    createVNode(Transition, {
                      name: "fade-slide",
                      mode: "out-in"
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock("div", {
                          key: activeFeature.value,
                          class: "grid grid-cols-1 md:grid-cols-12 h-full"
                        }, [
                          createBaseVNode("div", _hoisted_64, [
                            createBaseVNode("div", _hoisted_65, [
                              (openBlock(), createBlock(resolveDynamicComponent(featuresList.value[activeFeature.value].tabIcon), { class: "h-3.5 w-3.5" })),
                              createBaseVNode("span", null, toDisplayString(featuresList.value[activeFeature.value].tabTitle), 1)
                            ]),
                            createBaseVNode("h3", _hoisted_66, toDisplayString(featuresList.value[activeFeature.value].title), 1),
                            createBaseVNode("p", _hoisted_67, toDisplayString(featuresList.value[activeFeature.value].description), 1),
                            createBaseVNode("ul", _hoisted_68, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(featuresList.value[activeFeature.value].bullets, (bullet) => {
                                return openBlock(), createElementBlock("li", {
                                  key: bullet,
                                  class: "flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700"
                                }, [
                                  createBaseVNode("div", _hoisted_69, [
                                    createVNode(unref(Check), { class: "h-3 w-3" })
                                  ]),
                                  createBaseVNode("span", null, toDisplayString(bullet), 1)
                                ]);
                              }), 128))
                            ])
                          ]),
                          createBaseVNode("div", _hoisted_70, [
                            activeFeature.value === 0 ? (openBlock(), createElementBlock("div", _hoisted_71, [
                              _cache[38] || (_cache[38] = createBaseVNode("p", { class: "text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center mb-3" }, " Interactive Floor Preview • Tap a Desk ", -1)),
                              createBaseVNode("div", _hoisted_72, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(mockSeats.value, (seat) => {
                                  return openBlock(), createElementBlock("button", {
                                    key: seat.id,
                                    type: "button",
                                    onClick: ($event) => toggleMockSeat(seat.id),
                                    disabled: seat.status === "booked",
                                    class: normalizeClass([
                                      "aspect-square rounded-xl border flex flex-col items-center justify-center text-xs font-bold transition-all relative",
                                      seat.status === "booked" ? "bg-slate-200/80 border-slate-300 text-slate-400 cursor-not-allowed" : seat.status === "selected" ? "bg-blue-600 border-blue-600 text-white scale-105 shadow-md cursor-pointer" : "bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer"
                                    ])
                                  }, [
                                    createBaseVNode("span", null, toDisplayString(seat.label), 1),
                                    createBaseVNode("span", _hoisted_74, toDisplayString(seat.status === "booked" ? "Full" : seat.status === "selected" ? "Yours" : "Free"), 1)
                                  ], 10, _hoisted_73);
                                }), 128))
                              ]),
                              createBaseVNode("div", _hoisted_75, [
                                createBaseVNode("p", _hoisted_76, toDisplayString(selectedSeatLabel.value ? `Desk ${selectedSeatLabel.value} ready to reserve` : "Select an available seat"), 1)
                              ])
                            ])) : activeFeature.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_77, [
                              createBaseVNode("div", _hoisted_78, [
                                createVNode(unref(QrCode), { class: "h-24 w-24 text-slate-800" }),
                                _cache[39] || (_cache[39] = createBaseVNode("div", { class: "absolute left-0 right-0 h-0.5 bg-blue-600 animate-scan shadow-md shadow-blue-500/70" }, null, -1))
                              ]),
                              createBaseVNode("span", _hoisted_79, toDisplayString(unref(maxCheckinTimeMinutes)) + "m Check-In Guard ", 1),
                              _cache[40] || (_cache[40] = createBaseVNode("p", { class: "text-xs font-bold text-slate-900 mt-2" }, "Desk #C-1 QR Verified", -1)),
                              _cache[41] || (_cache[41] = createBaseVNode("p", { class: "text-[11px] text-slate-500 mt-1" }, "Scan upon arrival to lock your session.", -1))
                            ])) : activeFeature.value === 2 ? (openBlock(), createElementBlock("div", _hoisted_80, [
                              createBaseVNode("div", _hoisted_81, [
                                withDirectives(createBaseVNode("input", {
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => mockSearchQuery.value = $event),
                                  type: "text",
                                  "aria-label": "Search sample library catalog",
                                  placeholder: "Search CA or academic books...",
                                  class: "w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
                                }, null, 512), [
                                  [vModelText, mockSearchQuery.value]
                                ]),
                                createVNode(unref(Search), { class: "h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" })
                              ]),
                              createBaseVNode("div", _hoisted_82, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(filteredMockBooks.value, (book) => {
                                  return openBlock(), createElementBlock("div", {
                                    key: book.title,
                                    class: "flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                                  }, [
                                    createBaseVNode("div", _hoisted_83, [
                                      createBaseVNode("h4", _hoisted_84, toDisplayString(book.title), 1),
                                      createBaseVNode("p", _hoisted_85, toDisplayString(book.author), 1)
                                    ]),
                                    createBaseVNode("span", _hoisted_86, toDisplayString(book.copies) + " left ", 1)
                                  ]);
                                }), 128))
                              ])
                            ])) : activeFeature.value === 3 ? (openBlock(), createElementBlock("div", _hoisted_87, [
                              createBaseVNode("div", _hoisted_88, [
                                _cache[42] || (_cache[42] = createBaseVNode("span", { class: "text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100" }, " Waitlist Active ", -1)),
                                createVNode(unref(Bell), { class: "h-4 w-4 text-blue-600" })
                              ]),
                              _cache[44] || (_cache[44] = createBaseVNode("div", null, [
                                createBaseVNode("p", { class: "text-xs font-bold text-slate-900" }, "Position #1 in Queue"),
                                createBaseVNode("p", { class: "text-[11px] text-slate-500 mt-0.5" }, "Silent Study Hall • Zone A")
                              ], -1)),
                              createBaseVNode("div", _hoisted_89, [
                                _cache[43] || (_cache[43] = createBaseVNode("p", { class: "text-[11px] font-bold text-emerald-800" }, "Desk A-04 Just Opened!", -1)),
                                createBaseVNode("p", _hoisted_90, " Held for " + toDisplayString(unref(queueHoldMinutes)) + " minutes. Check in via app. ", 1)
                              ])
                            ])) : activeFeature.value === 4 ? (openBlock(), createElementBlock("div", _hoisted_91, [
                              _cache[45] || (_cache[45] = createBaseVNode("div", { class: "flex justify-between items-center mb-3" }, [
                                createBaseVNode("h4", { class: "text-xs font-bold text-slate-800" }, "Weekly Study Trend"),
                                createBaseVNode("span", { class: "text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" }, " 94% Focus ")
                              ], -1)),
                              createBaseVNode("div", _hoisted_92, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(weeklyStudyBars, (bar) => {
                                  return createBaseVNode("div", {
                                    key: bar.day,
                                    class: "flex flex-col items-center w-6"
                                  }, [
                                    createBaseVNode("div", {
                                      class: normalizeClass([
                                        "w-2.5 rounded-t-sm transition-all duration-300",
                                        bar.highlight ? "bg-blue-600" : "bg-slate-200"
                                      ]),
                                      style: normalizeStyle({ height: bar.height })
                                    }, null, 6),
                                    createBaseVNode("span", {
                                      class: normalizeClass(["text-[9px] font-semibold mt-1.5", bar.highlight ? "text-blue-600" : "text-slate-400"])
                                    }, toDisplayString(bar.day), 3)
                                  ]);
                                }), 64))
                              ]),
                              _cache[46] || (_cache[46] = createBaseVNode("div", { class: "flex justify-between items-center mt-3" }, [
                                createBaseVNode("span", { class: "text-[10px] text-slate-500" }, "Monthly Target"),
                                createBaseVNode("span", { class: "text-xs font-bold text-slate-800" }, "21.3 / 110 hrs")
                              ], -1))
                            ])) : (openBlock(), createElementBlock("div", _hoisted_93, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(mockEvents.value, (ev) => {
                                return openBlock(), createElementBlock("div", {
                                  key: ev.title,
                                  class: "bg-white border border-slate-200 rounded-xl p-3 shadow-2xs flex items-center justify-between gap-2"
                                }, [
                                  createBaseVNode("div", _hoisted_94, [
                                    createBaseVNode("span", _hoisted_95, toDisplayString(ev.category), 1),
                                    createBaseVNode("h4", _hoisted_96, toDisplayString(ev.title), 1),
                                    createBaseVNode("p", _hoisted_97, toDisplayString(ev.time), 1)
                                  ]),
                                  createBaseVNode("button", {
                                    type: "button",
                                    onClick: ($event) => ev.registered = !ev.registered,
                                    class: normalizeClass([
                                      "px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer",
                                      ev.registered ? "bg-emerald-50 border border-emerald-200 text-emerald-700" : "bg-blue-600 text-white hover:bg-blue-700"
                                    ])
                                  }, toDisplayString(ev.registered ? "Pass Ready" : "Register"), 11, _hoisted_98)
                                ]);
                              }), 128)),
                              createBaseVNode("div", _hoisted_99, [
                                createBaseVNode("div", _hoisted_100, [
                                  createVNode(unref(Award), { class: "h-4.5 w-4.5 text-amber-500" }),
                                  _cache[47] || (_cache[47] = createBaseVNode("div", null, [
                                    createBaseVNode("p", { class: "text-[11px] font-bold text-slate-800" }, "Loyalty Level 3"),
                                    createBaseVNode("p", { class: "text-[10px] text-slate-500" }, "3,450 pts earned")
                                  ], -1))
                                ]),
                                _cache[48] || (_cache[48] = createBaseVNode("span", { class: "text-[10px] font-bold text-blue-600" }, "+ICAP AI Tutor", -1))
                              ])
                            ]))
                          ])
                        ]))
                      ]),
                      _: 1
                    })
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_101, [
            createBaseVNode("div", _hoisted_102, [
              createBaseVNode("div", _hoisted_103, [
                createBaseVNode("span", _hoisted_104, [
                  createVNode(unref(Zap), { class: "h-3.5 w-3.5" }),
                  _cache[49] || (_cache[49] = createBaseVNode("span", null, "Simple 4-Step Flow", -1))
                ]),
                _cache[50] || (_cache[50] = createBaseVNode("h2", { class: "text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3" }, " How SmartLib Works ", -1)),
                _cache[51] || (_cache[51] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600 leading-relaxed" }, " Find a library, book your seat on the map, scan the desk QR code, and track your study hours in four simple steps. ", -1))
              ]),
              createBaseVNode("div", _hoisted_105, [
                _cache[53] || (_cache[53] = createBaseVNode("div", {
                  "aria-hidden": "true",
                  class: "hidden lg:block absolute top-[54px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-emerald-300 z-0"
                }, null, -1)),
                createBaseVNode("div", _hoisted_106, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(howItWorksSteps), (item, index) => {
                    return openBlock(), createElementBlock("article", {
                      key: item.step,
                      class: "bg-white border border-slate-200/90 rounded-3xl p-6 text-left shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                    }, [
                      createBaseVNode("div", null, [
                        createBaseVNode("div", _hoisted_107, [
                          createBaseVNode("div", _hoisted_108, [
                            (openBlock(), createBlock(resolveDynamicComponent(stepIcons[index]), { class: "h-5 w-5" }))
                          ]),
                          createBaseVNode("span", _hoisted_109, " Step " + toDisplayString(item.step), 1)
                        ]),
                        createBaseVNode("h3", _hoisted_110, toDisplayString(item.title), 1),
                        createBaseVNode("p", _hoisted_111, toDisplayString(item.description), 1)
                      ]),
                      createBaseVNode("div", _hoisted_112, [
                        createBaseVNode("div", _hoisted_113, [
                          createBaseVNode("p", _hoisted_114, toDisplayString(item.previewLabel), 1),
                          createBaseVNode("p", _hoisted_115, [
                            _cache[52] || (_cache[52] = createBaseVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" }, null, -1)),
                            createBaseVNode("span", _hoisted_116, toDisplayString(item.previewStatus), 1)
                          ])
                        ]),
                        index < unref(howItWorksSteps).length - 1 ? (openBlock(), createElementBlock("div", _hoisted_117, [
                          createVNode(unref(ChevronRight), { class: "h-3.5 w-3.5" })
                        ])) : (openBlock(), createElementBlock("div", _hoisted_118, [
                          createVNode(unref(Check), { class: "h-3.5 w-3.5" })
                        ]))
                      ])
                    ]);
                  }), 128))
                ])
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_119, [
            _cache[66] || (_cache[66] = createBaseVNode("div", {
              "aria-hidden": "true",
              class: "pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
            }, null, -1)),
            _cache[67] || (_cache[67] = createBaseVNode("div", {
              "aria-hidden": "true",
              class: "pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl"
            }, null, -1)),
            createBaseVNode("div", _hoisted_120, [
              createBaseVNode("div", _hoisted_121, [
                createBaseVNode("div", _hoisted_122, [
                  createBaseVNode("span", _hoisted_123, [
                    createVNode(unref(Smartphone), { class: "h-3.5 w-3.5" }),
                    _cache[54] || (_cache[54] = createBaseVNode("span", null, "SmartLib Mobile App", -1))
                  ]),
                  _cache[59] || (_cache[59] = createBaseVNode("h2", { class: "text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4" }, " Your Smart Library Companion on Mobile ", -1)),
                  _cache[60] || (_cache[60] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-300 leading-relaxed mb-8 max-w-xl" }, " Book open library seats, scan desk QR codes, ask SmartLib AI, browse books, track your study analytics, and carry digital event passes — all synced with your account. ", -1)),
                  createBaseVNode("div", {
                    onMouseenter: _cache[7] || (_cache[7] = ($event) => isMobileAutoPaused.value = true),
                    onMouseleave: _cache[8] || (_cache[8] = ($event) => isMobileAutoPaused.value = false),
                    class: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mobileAppScreens), (screen, idx) => {
                      return openBlock(), createElementBlock("button", {
                        key: screen.id,
                        type: "button",
                        onClick: ($event) => selectMobileScreen(idx),
                        class: normalizeClass([
                          "p-4 rounded-2xl border text-left transition-all cursor-pointer",
                          activeMobileScreen.value === idx ? "bg-blue-600/20 border-blue-400 shadow-lg shadow-blue-950/50" : "bg-white/5 border-white/10 hover:bg-white/10"
                        ])
                      }, [
                        createBaseVNode("div", _hoisted_125, [
                          createBaseVNode("span", _hoisted_126, toDisplayString(screen.label), 1),
                          createBaseVNode("span", _hoisted_127, toDisplayString(screen.badge), 1)
                        ]),
                        createBaseVNode("p", _hoisted_128, toDisplayString(screen.description), 1)
                      ], 10, _hoisted_124);
                    }), 128))
                  ], 32),
                  createBaseVNode("div", _hoisted_129, [
                    createBaseVNode("div", _hoisted_130, [
                      createVNode(unref(QrCode), { class: "h-4 w-4 text-cyan-400 shrink-0" }),
                      _cache[55] || (_cache[55] = createBaseVNode("span", null, "Instant Camera QR Check-In", -1))
                    ]),
                    createBaseVNode("div", _hoisted_131, [
                      createVNode(unref(Bell), { class: "h-4 w-4 text-cyan-400 shrink-0" }),
                      _cache[56] || (_cache[56] = createBaseVNode("span", null, "Live Waitlist Push Alerts", -1))
                    ]),
                    createBaseVNode("div", _hoisted_132, [
                      createVNode(unref(Lock), { class: "h-4 w-4 text-cyan-400 shrink-0" }),
                      _cache[57] || (_cache[57] = createBaseVNode("span", null, "Biometric Quick Sign-In", -1))
                    ]),
                    createBaseVNode("div", _hoisted_133, [
                      createVNode(unref(Clock), { class: "h-4 w-4 text-cyan-400 shrink-0" }),
                      _cache[58] || (_cache[58] = createBaseVNode("span", null, "Built-In Focus Study Timer", -1))
                    ])
                  ])
                ]),
                createBaseVNode("div", {
                  onMouseenter: _cache[9] || (_cache[9] = ($event) => isMobileAutoPaused.value = true),
                  onMouseleave: _cache[10] || (_cache[10] = ($event) => isMobileAutoPaused.value = false),
                  class: "lg:col-span-6 flex flex-col items-center"
                }, [
                  createBaseVNode("div", _hoisted_134, [
                    _cache[61] || (_cache[61] = createBaseVNode("div", { class: "w-14 h-1 bg-slate-700 rounded-full mx-auto my-1.5" }, null, -1)),
                    createBaseVNode("div", _hoisted_135, [
                      createVNode(Transition, {
                        name: "fade-slide",
                        mode: "out-in"
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createElementBlock("img", {
                            key: unref(mobileAppScreens)[activeMobileScreen.value].id,
                            src: unref(mobileAppScreens)[activeMobileScreen.value].image,
                            alt: unref(mobileAppScreens)[activeMobileScreen.value].label,
                            class: "w-full h-full object-fill block"
                          }, null, 8, _hoisted_136))
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_137, [
                    createBaseVNode("div", _hoisted_138, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mobileAppScreens), (screen, idx) => {
                        return openBlock(), createElementBlock("button", {
                          key: screen.id,
                          type: "button",
                          role: "tab",
                          "aria-selected": activeMobileScreen.value === idx,
                          "aria-label": `Show ${screen.label}`,
                          onClick: ($event) => selectMobileScreen(idx),
                          class: normalizeClass([
                            "h-2 rounded-full transition-all cursor-pointer",
                            activeMobileScreen.value === idx ? "w-7 bg-blue-500" : "w-2 bg-slate-600 hover:bg-slate-400"
                          ])
                        }, null, 10, _hoisted_139);
                      }), 128))
                    ]),
                    createBaseVNode("p", _hoisted_140, [
                      createTextVNode(toDisplayString(unref(mobileAppScreens)[activeMobileScreen.value].label) + " ", 1),
                      createBaseVNode("span", _hoisted_141, "• " + toDisplayString(activeMobileScreen.value + 1) + " / " + toDisplayString(unref(mobileAppScreens).length), 1)
                    ])
                  ])
                ], 32)
              ]),
              createBaseVNode("div", _hoisted_142, [
                createBaseVNode("div", _hoisted_143, [
                  createBaseVNode("div", _hoisted_144, [
                    createBaseVNode("div", _hoisted_145, [
                      createVNode(unref(CircleCheck), { class: "h-3.5 w-3.5" }),
                      _cache[62] || (_cache[62] = createBaseVNode("span", null, "Official Release • v1.0.3 (Build 4)", -1))
                    ]),
                    _cache[63] || (_cache[63] = createBaseVNode("h3", { class: "text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2" }, " Download the SmartLib Mobile App ", -1)),
                    _cache[64] || (_cache[64] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl" }, " Get the latest verified SmartLib Android APK directly from our server and access live seat maps, QR check-in, and study analytics on the go. ", -1))
                  ]),
                  createBaseVNode("div", _hoisted_146, [
                    createBaseVNode("a", _hoisted_147, [
                      createVNode(unref(Download), { class: "h-4.5 w-4.5 text-blue-600" }),
                      _cache[65] || (_cache[65] = createBaseVNode("span", null, "Download Android APK (v1.0.3 • 180 MB)", -1))
                    ])
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_148, [
            createBaseVNode("div", _hoisted_149, [
              _cache[87] || (_cache[87] = createBaseVNode("div", { class: "max-w-2xl mx-auto mb-10" }, [
                createBaseVNode("span", { class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3" }, [
                  createBaseVNode("span", null, "Membership Plans")
                ]),
                createBaseVNode("h2", { class: "text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3" }, " Simple, Transparent Pricing "),
                createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600" }, " Flexible plans for individual students and complete institutional licensing for campuses. ")
              ], -1)),
              createBaseVNode("div", _hoisted_150, [
                createBaseVNode("span", {
                  class: normalizeClass(["text-xs font-semibold transition-colors", !isAnnual.value ? "text-blue-600" : "text-slate-500"])
                }, " Monthly Billing ", 2),
                createBaseVNode("button", {
                  type: "button",
                  onClick: _cache[11] || (_cache[11] = ($event) => isAnnual.value = !isAnnual.value),
                  "aria-pressed": isAnnual.value,
                  "aria-label": "Toggle annual billing discount",
                  class: "w-12 h-7 bg-blue-100 rounded-full p-1 transition-all relative cursor-pointer"
                }, [
                  createBaseVNode("div", {
                    class: normalizeClass([
                      "w-5 h-5 bg-blue-600 rounded-full transition-transform duration-300",
                      isAnnual.value ? "translate-x-5" : "translate-x-0"
                    ])
                  }, null, 2)
                ], 8, _hoisted_151),
                createBaseVNode("span", {
                  class: normalizeClass(["text-xs font-semibold transition-colors", isAnnual.value ? "text-blue-600" : "text-slate-500"])
                }, [..._cache[68] || (_cache[68] = [
                  createTextVNode(" Annual Billing ", -1),
                  createBaseVNode("span", { class: "text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full font-bold ml-1" }, " Save 20% ", -1)
                ])], 2)
              ]),
              createBaseVNode("div", _hoisted_152, [
                createBaseVNode("div", _hoisted_153, [
                  createBaseVNode("div", null, [
                    _cache[72] || (_cache[72] = createStaticVNode('<span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider" data-v-2c0c9a7c>Free Account</span><h3 class="text-lg font-bold text-slate-900 mt-1" data-v-2c0c9a7c>Student Basic</h3><p class="text-xs text-slate-500 mt-1" data-v-2c0c9a7c>Ideal for occasional library visits</p><div class="my-6 flex items-baseline" data-v-2c0c9a7c><span class="text-3xl font-extrabold text-slate-900" data-v-2c0c9a7c>Rs. 0</span><span class="text-xs text-slate-500 ml-1" data-v-2c0c9a7c>/ forever</span></div>', 4)),
                    createBaseVNode("ul", _hoisted_154, [
                      createBaseVNode("li", _hoisted_155, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[69] || (_cache[69] = createBaseVNode("span", null, "Full catalog & floor map view", -1))
                      ]),
                      createBaseVNode("li", _hoisted_156, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[70] || (_cache[70] = createBaseVNode("span", null, "Up to 2 bookings per month", -1))
                      ]),
                      createBaseVNode("li", _hoisted_157, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[71] || (_cache[71] = createBaseVNode("span", null, "Standard QR desk check-in", -1))
                      ])
                    ])
                  ]),
                  createVNode(_component_router_link, {
                    to: unref(allowUserRegistration) ? "/register" : "/login",
                    class: "w-full text-center py-3 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all mt-7"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(allowUserRegistration) ? "Create Free Account" : "Sign In"), 1)
                    ]),
                    _: 1
                  }, 8, ["to"])
                ]),
                createBaseVNode("div", _hoisted_158, [
                  _cache[80] || (_cache[80] = createBaseVNode("span", { class: "absolute -top-3 right-5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full" }, " Most Popular ", -1)),
                  createBaseVNode("div", null, [
                    _cache[77] || (_cache[77] = createBaseVNode("span", { class: "text-[11px] font-bold text-blue-600 uppercase tracking-wider" }, "Scholar Pro", -1)),
                    _cache[78] || (_cache[78] = createBaseVNode("h3", { class: "text-lg font-bold text-slate-900 mt-1" }, "Premium Member", -1)),
                    _cache[79] || (_cache[79] = createBaseVNode("p", { class: "text-xs text-slate-500 mt-1" }, "Best for active CA & exam candidates", -1)),
                    createBaseVNode("div", _hoisted_159, [
                      createBaseVNode("span", _hoisted_160, toDisplayString(isAnnual.value ? "Rs. 799" : "Rs. 999"), 1),
                      _cache[73] || (_cache[73] = createBaseVNode("span", { class: "text-xs text-slate-500 ml-1" }, "/ month", -1))
                    ]),
                    createBaseVNode("ul", _hoisted_161, [
                      createBaseVNode("li", _hoisted_162, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[74] || (_cache[74] = createBaseVNode("span", null, "Unlimited seat reservations", -1))
                      ]),
                      createBaseVNode("li", _hoisted_163, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[75] || (_cache[75] = createBaseVNode("span", null, "Advance booking up to 7 days", -1))
                      ]),
                      createBaseVNode("li", _hoisted_164, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        createBaseVNode("span", null, "Up to " + toDisplayString(unref(maxBooksPerStudent)) + " concurrent book loans & PDFs", 1)
                      ]),
                      createBaseVNode("li", _hoisted_165, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[76] || (_cache[76] = createBaseVNode("span", null, "Loyalty points, analytics & AI Tutor", -1))
                      ])
                    ])
                  ]),
                  createVNode(_component_router_link, {
                    to: unref(allowUserRegistration) ? "/register" : "/login",
                    class: "w-full text-center py-3 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all mt-7"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(allowUserRegistration) ? "Get Started" : "Sign In"), 1)
                    ]),
                    _: 1
                  }, 8, ["to"])
                ]),
                createBaseVNode("div", _hoisted_166, [
                  createBaseVNode("div", null, [
                    _cache[85] || (_cache[85] = createStaticVNode('<span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider" data-v-2c0c9a7c>Campus License</span><h3 class="text-lg font-bold text-slate-900 mt-1" data-v-2c0c9a7c>Smart Institute</h3><p class="text-xs text-slate-500 mt-1" data-v-2c0c9a7c>For universities, colleges &amp; libraries</p><div class="my-6 flex items-baseline" data-v-2c0c9a7c><span class="text-3xl font-extrabold text-slate-900" data-v-2c0c9a7c>Custom</span><span class="text-xs text-slate-500 ml-1" data-v-2c0c9a7c>/ campus</span></div>', 4)),
                    createBaseVNode("ul", _hoisted_167, [
                      createBaseVNode("li", _hoisted_168, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[81] || (_cache[81] = createBaseVNode("span", null, "Multi-floor 2D map & QR generation", -1))
                      ]),
                      createBaseVNode("li", _hoisted_169, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[82] || (_cache[82] = createBaseVNode("span", null, "Unlimited librarian & admin roles", -1))
                      ]),
                      createBaseVNode("li", _hoisted_170, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[83] || (_cache[83] = createBaseVNode("span", null, "Automated PDF/CSV scheduled reports", -1))
                      ]),
                      createBaseVNode("li", _hoisted_171, [
                        createVNode(unref(Check), { class: "h-4 w-4 text-blue-600 shrink-0" }),
                        _cache[84] || (_cache[84] = createBaseVNode("span", null, "Dedicated onboarding & support", -1))
                      ])
                    ])
                  ]),
                  _cache[86] || (_cache[86] = createBaseVNode("a", {
                    href: "#contact",
                    class: "w-full text-center py-3 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all mt-7"
                  }, " Request Campus Demo ", -1))
                ])
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_172, [
            createBaseVNode("div", _hoisted_173, [
              createBaseVNode("div", _hoisted_174, [
                createBaseVNode("span", _hoisted_175, [
                  createVNode(unref(CircleQuestionMark), { class: "h-3.5 w-3.5 text-blue-600" }),
                  _cache[88] || (_cache[88] = createBaseVNode("span", null, "FAQ", -1))
                ]),
                _cache[89] || (_cache[89] = createBaseVNode("h2", { class: "text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2" }, " Frequently Asked Questions ", -1)),
                _cache[90] || (_cache[90] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600" }, " Everything you need to know about reservations, QR check-in, mobile APK installation, and campus setup. ", -1))
              ]),
              createBaseVNode("div", _hoisted_176, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(faqList.value, (faq, idx) => {
                  return openBlock(), createElementBlock("div", {
                    key: faq.question,
                    class: "bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs"
                  }, [
                    createBaseVNode("button", {
                      type: "button",
                      onClick: ($event) => toggleFaq(idx),
                      "aria-expanded": faq.open,
                      "aria-controls": `faq-panel-${idx}`,
                      class: "w-full p-5 flex justify-between items-center text-left gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
                    }, [
                      createBaseVNode("span", _hoisted_178, toDisplayString(faq.question), 1),
                      createVNode(unref(ChevronDown), {
                        class: normalizeClass([
                          "h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200",
                          faq.open ? "rotate-180 text-blue-600" : ""
                        ])
                      }, null, 8, ["class"])
                    ], 8, _hoisted_177),
                    withDirectives(createBaseVNode("div", {
                      id: `faq-panel-${idx}`,
                      class: "border-t border-slate-100 px-5 py-4 bg-slate-50/40 text-xs sm:text-[13px] text-slate-600 leading-relaxed text-left"
                    }, toDisplayString(faq.answer), 9, _hoisted_179), [
                      [vShow, faq.open]
                    ])
                  ]);
                }), 128))
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_180, [
            createBaseVNode("div", _hoisted_181, [
              createBaseVNode("div", _hoisted_182, [
                createBaseVNode("div", _hoisted_183, [
                  createBaseVNode("span", _hoisted_184, [
                    createVNode(unref(MessageSquare), { class: "h-3.5 w-3.5" }),
                    _cache[91] || (_cache[91] = createBaseVNode("span", null, "Contact & Support", -1))
                  ]),
                  createBaseVNode("h2", _hoisted_185, " Get in Touch with " + toDisplayString(unref(appName)), 1),
                  _cache[95] || (_cache[95] = createBaseVNode("p", { class: "text-xs sm:text-sm text-slate-600 leading-relaxed mb-8" }, " Need help with student access, mobile app installation, or deploying SmartLib across your campus library? Reach our support and onboarding team directly. ", -1)),
                  createBaseVNode("div", _hoisted_186, [
                    createBaseVNode("div", _hoisted_187, [
                      createBaseVNode("div", _hoisted_188, [
                        createBaseVNode("div", _hoisted_189, [
                          createVNode(unref(Mail), { class: "h-4.5 w-4.5" })
                        ]),
                        createBaseVNode("div", _hoisted_190, [
                          _cache[92] || (_cache[92] = createBaseVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-slate-400" }, "Support Email", -1)),
                          createBaseVNode("a", {
                            href: `mailto:${unref(contactEmail)}`,
                            class: "text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-600 truncate block"
                          }, toDisplayString(unref(contactEmail)), 9, _hoisted_191)
                        ])
                      ]),
                      createBaseVNode("button", {
                        type: "button",
                        onClick: _cache[12] || (_cache[12] = ($event) => copyContactValue(unref(contactEmail), "email")),
                        class: "px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-white border border-slate-200 hover:border-blue-300 text-slate-700 shrink-0 cursor-pointer"
                      }, toDisplayString(copiedField.value === "email" ? "Copied" : "Copy"), 1)
                    ]),
                    createBaseVNode("div", _hoisted_192, [
                      createBaseVNode("div", _hoisted_193, [
                        createBaseVNode("div", _hoisted_194, [
                          createVNode(unref(Phone), { class: "h-4.5 w-4.5" })
                        ]),
                        createBaseVNode("div", _hoisted_195, [
                          _cache[93] || (_cache[93] = createBaseVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-slate-400" }, "Helpline & WhatsApp", -1)),
                          createBaseVNode("a", {
                            href: `tel:${sanitizedPhone.value}`,
                            class: "text-xs sm:text-sm font-bold text-slate-900 hover:text-emerald-700 block"
                          }, toDisplayString(unref(contactPhone) || "+92 3432999924"), 9, _hoisted_196)
                        ])
                      ]),
                      createBaseVNode("button", {
                        type: "button",
                        onClick: _cache[13] || (_cache[13] = ($event) => copyContactValue(unref(contactPhone) || "+92 3432999924", "phone")),
                        class: "px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 shrink-0 cursor-pointer"
                      }, toDisplayString(copiedField.value === "phone" ? "Copied" : "Copy"), 1)
                    ]),
                    createBaseVNode("div", _hoisted_197, [
                      createBaseVNode("div", _hoisted_198, [
                        createVNode(unref(Building2), { class: "h-4.5 w-4.5" })
                      ]),
                      _cache[94] || (_cache[94] = createBaseVNode("div", null, [
                        createBaseVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-slate-400" }, "Support Hours & Campus Onboarding"),
                        createBaseVNode("p", { class: "text-xs sm:text-sm font-bold text-slate-900 mt-0.5" }, "Mon – Sat • 8:00 AM – 8:00 PM (PKT)")
                      ], -1))
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_199, [
                  createBaseVNode("div", _hoisted_200, [
                    _cache[106] || (_cache[106] = createBaseVNode("h3", { class: "text-lg sm:text-xl font-bold text-slate-900 mb-1" }, "Send a Direct Inquiry or Demo Request", -1)),
                    _cache[107] || (_cache[107] = createBaseVNode("p", { class: "text-xs text-slate-500 mb-6" }, " Fill out your details below and we'll prepare a tailored response or launch your email client directly. ", -1)),
                    contactSubmitted.value ? (openBlock(), createElementBlock("div", _hoisted_201, [
                      createBaseVNode("div", _hoisted_202, [
                        createVNode(unref(CircleCheck), { class: "h-5 w-5 text-emerald-600" }),
                        _cache[96] || (_cache[96] = createBaseVNode("span", null, "Inquiry Prepared Successfully", -1))
                      ]),
                      createBaseVNode("p", _hoisted_203, [
                        _cache[97] || (_cache[97] = createTextVNode(" Thank you, ", -1)),
                        createBaseVNode("strong", null, toDisplayString(contactForm.value.name), 1),
                        _cache[98] || (_cache[98] = createTextVNode(". Your message for ", -1)),
                        createBaseVNode("strong", null, toDisplayString(unref(contactEmail)), 1),
                        _cache[99] || (_cache[99] = createTextVNode(" is ready. Click below to send via your default mail app, or copy our address above. ", -1))
                      ]),
                      createBaseVNode("div", _hoisted_204, [
                        createBaseVNode("a", {
                          href: mailtoInquiryHref.value,
                          class: "px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 inline-flex items-center gap-2 transition-colors"
                        }, [
                          createVNode(unref(Mail), { class: "h-3.5 w-3.5" }),
                          _cache[100] || (_cache[100] = createBaseVNode("span", null, "Open in Email App", -1))
                        ], 8, _hoisted_205),
                        createBaseVNode("button", {
                          type: "button",
                          onClick: resetContactForm,
                          class: "px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
                        }, " Send Another Message ")
                      ])
                    ])) : (openBlock(), createElementBlock("form", {
                      key: 1,
                      onSubmit: withModifiers(submitContactForm, ["prevent"]),
                      class: "space-y-4"
                    }, [
                      createBaseVNode("div", _hoisted_206, [
                        createBaseVNode("div", null, [
                          _cache[101] || (_cache[101] = createBaseVNode("label", {
                            for: "contact-name",
                            class: "block text-xs font-semibold text-slate-700 mb-1.5"
                          }, "Full Name", -1)),
                          withDirectives(createBaseVNode("input", {
                            id: "contact-name",
                            "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => contactForm.value.name = $event),
                            type: "text",
                            required: "",
                            placeholder: "e.g. Ayesha Khan",
                            class: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                          }, null, 512), [
                            [
                              vModelText,
                              contactForm.value.name,
                              void 0,
                              { trim: true }
                            ]
                          ])
                        ]),
                        createBaseVNode("div", null, [
                          _cache[102] || (_cache[102] = createBaseVNode("label", {
                            for: "contact-email",
                            class: "block text-xs font-semibold text-slate-700 mb-1.5"
                          }, "Email Address", -1)),
                          withDirectives(createBaseVNode("input", {
                            id: "contact-email",
                            "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => contactForm.value.email = $event),
                            type: "email",
                            required: "",
                            placeholder: "you@institution.edu",
                            class: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                          }, null, 512), [
                            [
                              vModelText,
                              contactForm.value.email,
                              void 0,
                              { trim: true }
                            ]
                          ])
                        ])
                      ]),
                      createBaseVNode("div", null, [
                        _cache[103] || (_cache[103] = createBaseVNode("label", {
                          for: "contact-subject",
                          class: "block text-xs font-semibold text-slate-700 mb-1.5"
                        }, "Subject", -1)),
                        withDirectives(createBaseVNode("input", {
                          id: "contact-subject",
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => contactForm.value.subject = $event),
                          type: "text",
                          required: "",
                          placeholder: "Demo request / App support",
                          class: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                        }, null, 512), [
                          [
                            vModelText,
                            contactForm.value.subject,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      createBaseVNode("div", null, [
                        _cache[104] || (_cache[104] = createBaseVNode("label", {
                          for: "contact-message",
                          class: "block text-xs font-semibold text-slate-700 mb-1.5"
                        }, "Message", -1)),
                        withDirectives(createBaseVNode("textarea", {
                          id: "contact-message",
                          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => contactForm.value.message = $event),
                          rows: "4",
                          required: "",
                          placeholder: "Tell us about your library size, seat count, or support question...",
                          class: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 resize-y"
                        }, null, 512), [
                          [
                            vModelText,
                            contactForm.value.message,
                            void 0,
                            { trim: true }
                          ]
                        ])
                      ]),
                      contactError.value ? (openBlock(), createElementBlock("p", _hoisted_207, toDisplayString(contactError.value), 1)) : createCommentVNode("", true),
                      createBaseVNode("button", _hoisted_208, [
                        createVNode(unref(Send), { class: "h-4 w-4" }),
                        _cache[105] || (_cache[105] = createBaseVNode("span", null, "Prepare & Send Inquiry", -1))
                      ])
                    ], 32))
                  ])
                ])
              ])
            ])
          ])
        ]),
        createBaseVNode("footer", _hoisted_209, [
          createBaseVNode("div", _hoisted_210, [
            createBaseVNode("div", _hoisted_211, [
              createBaseVNode("div", _hoisted_212, [
                createVNode(_component_router_link, {
                  to: "/",
                  class: "inline-flex items-center bg-white rounded-xl px-3 py-1.5 mb-4"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("img", {
                      src: unref(appLogo) || unref(smartlibLogo),
                      alt: unref(appName),
                      class: "h-7 w-auto object-contain"
                    }, null, 8, _hoisted_213)
                  ]),
                  _: 1
                }),
                createBaseVNode("p", _hoisted_214, toDisplayString(unref(siteDescription)), 1)
              ]),
              _cache[110] || (_cache[110] = createStaticVNode('<div class="md:col-span-2 text-left" data-v-2c0c9a7c><h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4" data-v-2c0c9a7c>Platform</h4><ul class="space-y-2.5 text-xs" data-v-2c0c9a7c><li data-v-2c0c9a7c><a href="#problem-solution" class="hover:text-white transition-colors" data-v-2c0c9a7c>Problem &amp; Solution</a></li><li data-v-2c0c9a7c><a href="#features" class="hover:text-white transition-colors" data-v-2c0c9a7c>Features</a></li><li data-v-2c0c9a7c><a href="#how-it-works" class="hover:text-white transition-colors" data-v-2c0c9a7c>How It Works</a></li><li data-v-2c0c9a7c><a href="#pricing" class="hover:text-white transition-colors" data-v-2c0c9a7c>Pricing</a></li></ul></div><div class="md:col-span-2 text-left" data-v-2c0c9a7c><h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4" data-v-2c0c9a7c>Mobile &amp; Help</h4><ul class="space-y-2.5 text-xs" data-v-2c0c9a7c><li data-v-2c0c9a7c><a href="#mobile-app" class="hover:text-white transition-colors" data-v-2c0c9a7c>Mobile App Tour</a></li><li data-v-2c0c9a7c><a href="#download-app" class="hover:text-white transition-colors" data-v-2c0c9a7c>Download APK</a></li><li data-v-2c0c9a7c><a href="#faq" class="hover:text-white transition-colors" data-v-2c0c9a7c>FAQ</a></li><li data-v-2c0c9a7c><a href="#contact" class="hover:text-white transition-colors" data-v-2c0c9a7c>Contact Support</a></li></ul></div>', 2)),
              createBaseVNode("div", _hoisted_215, [
                _cache[109] || (_cache[109] = createBaseVNode("h4", { class: "text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4" }, "Contact & Verification", -1)),
                createBaseVNode("div", _hoisted_216, [
                  createBaseVNode("div", _hoisted_217, [
                    createVNode(unref(Mail), { class: "h-3.5 w-3.5 text-blue-400 shrink-0" }),
                    createBaseVNode("a", {
                      href: `mailto:${unref(contactEmail)}`,
                      class: "hover:underline truncate"
                    }, toDisplayString(unref(contactEmail)), 9, _hoisted_218)
                  ]),
                  createBaseVNode("div", _hoisted_219, [
                    createVNode(unref(Phone), { class: "h-3.5 w-3.5 text-emerald-400 shrink-0" }),
                    createBaseVNode("a", {
                      href: `tel:${sanitizedPhone.value}`,
                      class: "hover:underline"
                    }, toDisplayString(unref(contactPhone) || "+92 3432999924"), 9, _hoisted_220)
                  ]),
                  createBaseVNode("div", _hoisted_221, [
                    createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-emerald-400 shrink-0 mt-0.5" }),
                    _cache[108] || (_cache[108] = createBaseVNode("span", null, "Verified QR check-in, role-based access, and encrypted student & library sessions.", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_222, [
              createBaseVNode("p", null, "© " + toDisplayString((/* @__PURE__ */ new Date()).getFullYear()) + " " + toDisplayString(unref(appName)) + ". All rights reserved.", 1),
              createBaseVNode("div", _hoisted_223, [
                _cache[112] || (_cache[112] = createBaseVNode("a", {
                  href: "#contact",
                  class: "hover:text-slate-300 transition-colors"
                }, "Support", -1)),
                _cache[113] || (_cache[113] = createBaseVNode("a", {
                  href: "#download-app",
                  class: "hover:text-slate-300 transition-colors"
                }, "Android Release", -1)),
                createVNode(_component_router_link, {
                  to: "/login",
                  class: "hover:text-slate-300 transition-colors"
                }, {
                  default: withCtx(() => [..._cache[111] || (_cache[111] = [
                    createTextVNode("Portal Sign In", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ])
        ])
      ]);
    };
  }
});
const LandingPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2c0c9a7c"]]);
export {
  LandingPage as default
};

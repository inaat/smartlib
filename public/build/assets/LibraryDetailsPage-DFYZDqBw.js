import { d as defineComponent, z as useAuth, r as ref, a as computed, o as onMounted, b as createElementBlock, i as createBlock, e as createBaseVNode, g as createVNode, w as withCtx, h as resolveComponent, u as unref, t as toDisplayString, j as createTextVNode, p as createCommentVNode, C as Clock, n as normalizeClass, F as Fragment, k as renderList, s as withDirectives, v as vModelText, R as RefreshCw, x as normalizeStyle, B as withModifiers, L as Teleport, J as useRoute, S as studentAPI, q as resolveDynamicComponent, m as openBlock, _ as _export_sfc } from "./main-Cx8muXCk.js";
import { u as useSwal } from "./useSwal-pQW_XkRe.js";
import { C as ChevronRight } from "./chevron-right-BcUfebKl.js";
import { M as MapPin } from "./map-pin-cIG_DWvd.js";
import { U as Users } from "./users-CwX8wAP_.js";
import { C as CircleCheckBig } from "./circle-check-big-GOpjQJWv.js";
import { E as Eye } from "./eye-CxF9LjER.js";
import { S as Star, M as Map } from "./star-Dohg6sxT.js";
import { T as Trash2 } from "./trash-2-C79iirpK.js";
import { C as ChevronDown } from "./chevron-down-FxwZvaTc.js";
import { P as Phone } from "./phone-DJu7us4l.js";
import { M as Mail } from "./mail-C8eJvfQq.js";
import { W as Wifi } from "./wifi-DNxuTnx7.js";
import { Z as ZoomOut, a as ZoomIn, M as Maximize2 } from "./zoom-out-tXs2YM2o.js";
import { X } from "./x-DMrFJ2Ef.js";
import { C as ChevronLeft } from "./chevron-left-D0VpVGTf.js";
import { C as CircleAlert } from "./circle-alert-BWuP0Hxu.js";
import { C as Coffee, W as Wind } from "./wind-vnnTQWU5.js";
import { P as Printer } from "./printer-CE-eVgOf.js";
import { B as BookOpen } from "./book-open-3T3ScfNb.js";
import { Z as Zap } from "./zap-t1Gjfgei.js";
import { L as Lock } from "./lock-2cbsH_O4.js";
import { C as Camera } from "./camera-ChPVOAnW.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-DazbzTWW.js";
/* empty css               */
import "./constructNow-g5Gk086P.js";
import "./normalizeDates-KHLYxtAK.js";
import "./en-US-Cfx__x1z.js";
const _hoisted_1 = {
  key: 0,
  class: "flex flex-col items-center justify-center py-24 space-y-4 font-outfit"
};
const _hoisted_2 = {
  key: 1,
  class: "space-y-6 pb-12 font-outfit"
};
const _hoisted_3 = { class: "flex items-center text-xs text-slate-400 font-semibold uppercase tracking-wide text-left" };
const _hoisted_4 = { class: "text-slate-500" };
const _hoisted_5 = { class: "relative h-60 md:h-72 rounded-2xl overflow-hidden shadow-md" };
const _hoisted_6 = ["src"];
const _hoisted_7 = { class: "absolute bottom-0 left-0 p-6 md:p-8 text-white text-left" };
const _hoisted_8 = { class: "text-2xl md:text-3xl font-bold mb-2" };
const _hoisted_9 = { class: "flex items-center text-slate-200 text-xs font-semibold" };
const _hoisted_10 = { class: "grid grid-cols-1 lg:grid-cols-3 gap-6" };
const _hoisted_11 = { class: "lg:col-span-2 space-y-6" };
const _hoisted_12 = { class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left" };
const _hoisted_13 = { class: "text-slate-600 text-xs md:text-sm leading-relaxed" };
const _hoisted_14 = { class: "grid grid-cols-2 md:grid-cols-3 gap-5 mt-6 pt-6 border-t border-slate-50" };
const _hoisted_15 = { class: "flex items-center space-x-3" };
const _hoisted_16 = { class: "p-2.5 bg-blue-50/60 border border-blue-100/50 rounded-xl text-blue-600" };
const _hoisted_17 = { class: "text-left leading-none" };
const _hoisted_18 = { class: "font-bold text-slate-800 text-sm leading-none" };
const _hoisted_19 = { class: "flex items-center space-x-3" };
const _hoisted_20 = { class: "p-2.5 bg-emerald-50/60 border border-emerald-100/50 rounded-xl text-emerald-600" };
const _hoisted_21 = { class: "text-left leading-none" };
const _hoisted_22 = { class: "font-bold text-slate-800 text-sm leading-none" };
const _hoisted_23 = { class: "flex items-center space-x-3" };
const _hoisted_24 = { class: "p-2.5 bg-purple-50/60 border border-purple-100/50 rounded-xl text-purple-600" };
const _hoisted_25 = { class: "text-left leading-none" };
const _hoisted_26 = {
  key: 0,
  class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left"
};
const _hoisted_27 = { class: "p-4 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50 border border-blue-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs" };
const _hoisted_28 = { class: "flex items-center space-x-3.5" };
const _hoisted_29 = ["src"];
const _hoisted_30 = { class: "absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" };
const _hoisted_31 = { class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left" };
const _hoisted_32 = { class: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4" };
const _hoisted_33 = { class: "text-xs font-medium text-slate-700 text-center leading-none" };
const _hoisted_34 = {
  key: 1,
  class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left"
};
const _hoisted_35 = { class: "space-y-3.5" };
const _hoisted_36 = { class: "mt-0.5 p-1 bg-orange-50 border border-orange-100 text-orange-600 rounded-lg" };
const _hoisted_37 = { class: "text-xs text-slate-600 leading-relaxed font-semibold" };
const _hoisted_38 = { class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left" };
const _hoisted_39 = { class: "flex items-center justify-between mb-6" };
const _hoisted_40 = { class: "flex items-center bg-yellow-50/50 px-3 py-1 rounded-lg border border-yellow-100/60 leading-none" };
const _hoisted_41 = { class: "text-base font-bold text-yellow-700" };
const _hoisted_42 = {
  key: 0,
  class: "bg-slate-50/50 rounded-xl p-5 mb-6 border border-slate-100"
};
const _hoisted_43 = { class: "space-y-4" };
const _hoisted_44 = { class: "flex items-center space-x-1.5" };
const _hoisted_45 = ["onClick"];
const _hoisted_46 = ["disabled"];
const _hoisted_47 = {
  key: 1,
  class: "bg-blue-50/40 rounded-xl p-4 mb-6 border border-blue-100/50 relative"
};
const _hoisted_48 = { class: "flex justify-between items-start mb-2.5" };
const _hoisted_49 = { class: "flex items-center mb-2 leading-none" };
const _hoisted_50 = { class: "text-xs text-blue-800 leading-relaxed font-semibold" };
const _hoisted_51 = {
  key: 2,
  class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 pb-1 text-left"
};
const _hoisted_52 = { class: "text-xs font-bold text-slate-700 uppercase tracking-wider" };
const _hoisted_53 = { class: "flex items-center space-x-1 p-0.5 bg-slate-100/80 rounded-xl text-[11px] font-semibold w-fit" };
const _hoisted_54 = { class: "space-y-4" };
const _hoisted_55 = {
  key: 0,
  class: "flex justify-center py-6"
};
const _hoisted_56 = {
  key: 1,
  class: "divide-y divide-slate-100"
};
const _hoisted_57 = { class: "flex items-start space-x-3" };
const _hoisted_58 = { class: "w-9 h-9 flex-shrink-0" };
const _hoisted_59 = ["src", "onError"];
const _hoisted_60 = { class: "flex-1 min-w-0" };
const _hoisted_61 = { class: "flex items-center justify-between mb-1.5" };
const _hoisted_62 = { class: "font-semibold text-slate-800 text-xs leading-none truncate pr-3" };
const _hoisted_63 = { class: "text-[10px] text-slate-400 font-semibold flex-shrink-0" };
const _hoisted_64 = { class: "flex items-center mb-1.5 leading-none" };
const _hoisted_65 = { class: "text-xs text-slate-500 leading-relaxed" };
const _hoisted_66 = {
  key: 0,
  class: "pt-4 text-center"
};
const _hoisted_67 = {
  key: 2,
  class: "text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-200/80"
};
const _hoisted_68 = { class: "space-y-6" };
const _hoisted_69 = { class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left" };
const _hoisted_70 = { class: "space-y-3" };
const _hoisted_71 = {
  key: 0,
  class: "text-slate-800 font-bold"
};
const _hoisted_72 = {
  key: 1,
  class: "text-red-500 font-semibold"
};
const _hoisted_73 = { class: "bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-24 text-left" };
const _hoisted_74 = { class: "space-y-2 mb-6" };
const _hoisted_75 = { class: "flex justify-between text-xs font-medium leading-none" };
const _hoisted_76 = { class: "text-green-600" };
const _hoisted_77 = { class: "w-full bg-slate-100 rounded-full h-1.5 overflow-hidden" };
const _hoisted_78 = { class: "mt-5 pt-5 border-t border-slate-100 space-y-3.5" };
const _hoisted_79 = { class: "flex items-center text-xs text-slate-600 font-semibold leading-none" };
const _hoisted_80 = { class: "flex items-center text-xs text-slate-600 font-semibold leading-none" };
const _hoisted_81 = { class: "truncate" };
const _hoisted_82 = {
  key: 0,
  class: "flex items-center text-xs font-semibold leading-none text-emerald-700 bg-emerald-50/80 p-3 rounded-xl border border-emerald-100/80"
};
const _hoisted_83 = { class: "flex flex-col text-left" };
const _hoisted_84 = { class: "font-mono text-xs font-bold text-emerald-900 mt-1 select-all" };
const _hoisted_85 = {
  key: 2,
  class: "text-center py-20 font-outfit"
};
const _hoisted_86 = { class: "bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden" };
const _hoisted_87 = { class: "flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80" };
const _hoisted_88 = { class: "flex items-center space-x-3" };
const _hoisted_89 = { class: "p-2 bg-blue-100 text-blue-700 rounded-xl" };
const _hoisted_90 = { class: "text-left" };
const _hoisted_91 = { class: "flex items-center space-x-2" };
const _hoisted_92 = {
  key: 0,
  class: "px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-md font-mono"
};
const _hoisted_93 = { class: "text-xs text-slate-500" };
const _hoisted_94 = { class: "flex items-center space-x-2" };
const _hoisted_95 = { class: "flex items-center bg-white rounded-xl border border-slate-200 p-1 space-x-1 shadow-xs" };
const _hoisted_96 = { class: "text-xs font-mono font-semibold px-2 text-slate-600 min-w-[50px] text-center" };
const _hoisted_97 = ["href"];
const _hoisted_98 = { class: "relative flex-1 overflow-auto p-6 bg-slate-900/5 flex items-center justify-center min-h-[360px] max-h-[65vh]" };
const _hoisted_99 = ["src"];
const _hoisted_100 = {
  key: 0,
  class: "px-6 py-2.5 bg-slate-100/90 border-t border-slate-200 flex items-center space-x-2 overflow-x-auto"
};
const _hoisted_101 = { class: "text-[11px] font-semibold text-slate-500 mr-1 flex-shrink-0" };
const _hoisted_102 = ["onClick", "title"];
const _hoisted_103 = ["src", "alt"];
const _hoisted_104 = { class: "absolute bottom-0 right-0 px-1 text-[8px] font-bold bg-slate-900/80 text-white rounded-tl" };
const _hoisted_105 = { class: "px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500" };
const _hoisted_106 = { class: "flex items-center space-x-3" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LibraryDetailsPage",
  setup(__props) {
    const route = useRoute();
    const { user } = useAuth();
    const { showSuccess, showError, showConfirm } = useSwal();
    const library = ref(null);
    const loading = ref(true);
    const showMapModal = ref(false);
    const mapZoom = ref(1);
    const activeMapIndex = ref(0);
    computed(() => {
      return false;
    });
    const allMaps = computed(() => {
      if (!library.value) return [];
      let maps = [];
      if (Array.isArray(library.value.library_map_urls) && library.value.library_map_urls.length > 0) {
        maps = library.value.library_map_urls;
      } else if (library.value.library_map_url) {
        maps = [library.value.library_map_url];
      } else if (library.value.library_map) {
        try {
          const decoded = JSON.parse(library.value.library_map);
          if (Array.isArray(decoded) && decoded.length > 0) {
            maps = decoded.map((m) => m.startsWith("http") ? m : "/storage/" + m.replace(/^\/?storage\/?/, ""));
          } else if (typeof library.value.library_map === "string" && library.value.library_map.trim()) {
            maps = ["/storage/" + library.value.library_map.replace(/^\/?storage\/?/, "")];
          }
        } catch (e) {
          if (typeof library.value.library_map === "string" && library.value.library_map.trim()) {
            maps = ["/storage/" + library.value.library_map.replace(/^\/?storage\/?/, "")];
          }
        }
      }
      return maps.filter((m) => typeof m === "string" && m.trim().length > 0 && !m.includes("sample-library-map"));
    });
    const has2DMap = computed(() => {
      return allMaps.value.length > 0;
    });
    const mapImageUrl = computed(() => {
      return allMaps.value[activeMapIndex.value] || allMaps.value[0] || "";
    });
    const openMapModal = (index = 0) => {
      activeMapIndex.value = Math.max(0, Math.min(index, allMaps.value.length - 1));
      mapZoom.value = 1;
      showMapModal.value = true;
    };
    const prevMap = () => {
      if (allMaps.value.length <= 1) return;
      activeMapIndex.value = (activeMapIndex.value - 1 + allMaps.value.length) % allMaps.value.length;
      resetZoom();
    };
    const nextMap = () => {
      if (allMaps.value.length <= 1) return;
      activeMapIndex.value = (activeMapIndex.value + 1) % allMaps.value.length;
      resetZoom();
    };
    const zoomIn = () => {
      if (mapZoom.value < 3) mapZoom.value = Math.min(3, +(mapZoom.value + 0.25).toFixed(2));
    };
    const zoomOut = () => {
      if (mapZoom.value > 0.5) mapZoom.value = Math.max(0.5, +(mapZoom.value - 0.25).toFixed(2));
    };
    const resetZoom = () => {
      mapZoom.value = 1;
    };
    const reviews = ref([]);
    const loadingReviews = ref(false);
    const submittingReview = ref(false);
    const newReview = ref({ rating: 0, comment: "" });
    const reviewSortMode = ref("newest");
    const visibleReviewCount = ref(3);
    const imageLoadErrors = ref({});
    const onAvatarError = (id) => {
      imageLoadErrors.value[id] = true;
    };
    const getInitials = (name) => {
      if (!name) return "S";
      const parts = name.trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name.slice(0, 2).toUpperCase();
    };
    const getAvatarColor = (name) => {
      const gradients = [
        "from-blue-500 to-indigo-600",
        "from-emerald-500 to-teal-600",
        "from-purple-500 to-pink-600",
        "from-amber-500 to-orange-600",
        "from-rose-500 to-red-600",
        "from-cyan-500 to-blue-600"
      ];
      if (!name) return gradients[0];
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      return gradients[Math.abs(hash) % gradients.length];
    };
    const getProfilePictureUrl = (path) => {
      if (!path) return "";
      if (path.startsWith("http://") || path.startsWith("https://")) return path;
      return `/storage/${path.replace(/^\//, "")}`;
    };
    const userReview = computed(() => {
      return reviews.value.find((r) => r.user_id === user.value?.id);
    });
    const otherReviewsSorted = computed(() => {
      let list = [...reviews.value.filter((r) => r.user_id !== user.value?.id)];
      if (reviewSortMode.value === "popular") {
        list.sort((a, b) => {
          if (b.rating !== a.rating) return b.rating - a.rating;
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        });
      } else if (reviewSortMode.value === "lowest") {
        list.sort((a, b) => {
          if (a.rating !== b.rating) return a.rating - b.rating;
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        });
      } else {
        list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      }
      return list;
    });
    const displayedOtherReviews = computed(() => {
      return otherReviewsSorted.value.slice(0, visibleReviewCount.value);
    });
    const hasMoreOtherReviews = computed(() => {
      return visibleReviewCount.value < otherReviewsSorted.value.length;
    });
    const libraryCapacity = computed(() => {
      if (!library.value) return 0;
      return library.value.capacity && library.value.capacity > 0 ? library.value.capacity : library.value.totalSeats || 0;
    });
    const availableSeatsPercent = computed(() => {
      if (!library.value || !libraryCapacity.value) return 0;
      return Math.min(100, Math.round((library.value.availableSeats || 0) / libraryCapacity.value * 100));
    });
    const fetchReviews = async () => {
      loadingReviews.value = true;
      try {
        const id = parseInt(route.params.libraryId);
        reviews.value = await studentAPI.getLibraryReviews(id);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        loadingReviews.value = false;
      }
    };
    const submitReview = async () => {
      if (newReview.value.rating === 0) return;
      submittingReview.value = true;
      try {
        const id = parseInt(route.params.libraryId);
        const response = await studentAPI.submitReview(id, newReview.value);
        const index = reviews.value.findIndex((r) => r.user_id === user.value?.id);
        if (index !== -1) {
          reviews.value[index] = response.review;
        } else {
          reviews.value.unshift(response.review);
        }
        await fetchLibrary();
        newReview.value = { rating: 0, comment: "" };
        showSuccess("Submitted", "Your review has been saved.");
      } catch (error) {
        console.error("Failed to submit review:", error);
        showError("Submission Failed", "Could not save your review. Please try again.");
      } finally {
        submittingReview.value = false;
      }
    };
    const deleteReview = async (id) => {
      if (!await showConfirm("Delete Review", "Are you sure you want to remove your review?", "Delete")) return;
      try {
        await studentAPI.deleteReview(id);
        reviews.value = reviews.value.filter((r) => r.id !== id);
        await fetchLibrary();
        showSuccess("Deleted", "Your review has been removed.");
      } catch (error) {
        console.error("Failed to delete review:", error);
        showError("Delete Failed", "Could not remove your review.");
      }
    };
    const fetchLibrary = async () => {
      try {
        const id = parseInt(route.params.libraryId);
        library.value = await studentAPI.getLibrary(id);
      } catch (error) {
        console.error("Failed to fetch library:", error);
      } finally {
        loading.value = false;
      }
    };
    const parseTimeToMinutes = (timeStr) => {
      if (!timeStr) return null;
      const str = timeStr.trim();
      const match12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
      if (match12) {
        let hours = parseInt(match12[1]);
        const minutes = parseInt(match12[2]);
        const ampm = match12[3].toUpperCase();
        if (ampm === "PM" && hours < 12) hours += 12;
        if (ampm === "AM" && hours === 12) hours = 0;
        return hours * 60 + minutes;
      }
      const match24 = str.match(/^(\d{1,2}):(\d{2})$/);
      if (match24) {
        const hours = parseInt(match24[1]);
        const minutes = parseInt(match24[2]);
        return hours * 60 + minutes;
      }
      return null;
    };
    const isOpen = computed(() => {
      if (!library.value?.operating_days) return false;
      const now = /* @__PURE__ */ new Date();
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const todayName = days[now.getDay()];
      const todayHours = library.value.operating_days.find((d) => d.day === todayName);
      if (!todayHours || !todayHours.isOpen) return false;
      if (!todayHours.openTime || !todayHours.closeTime) return false;
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const openMinutes = parseTimeToMinutes(todayHours.openTime);
      const closeMinutes = parseTimeToMinutes(todayHours.closeTime);
      if (openMinutes === null || closeMinutes === null) return false;
      if (openMinutes <= closeMinutes) {
        return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
      } else {
        return currentMinutes >= openMinutes || currentMinutes < closeMinutes;
      }
    });
    const isToday = (dayName) => {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return days[(/* @__PURE__ */ new Date()).getDay()] === dayName;
    };
    const getFacilityIcon = (facility) => {
      const name = facility.toLowerCase();
      if (name.includes("wifi")) return Wifi;
      if (name.includes("cafeteria") || name.includes("coffee")) return Coffee;
      if (name.includes("printing")) return Printer;
      if (name.includes("book")) return BookOpen;
      if (name.includes("power") || name.includes("outlet")) return Zap;
      if (name.includes("air") || name.includes("ac")) return Wind;
      if (name.includes("locker")) return Lock;
      if (name.includes("cctv") || name.includes("security")) return Camera;
      return CircleCheckBig;
    };
    const formatTime12 = (timeStr) => {
      if (!timeStr) return "";
      const cleanStr = timeStr.trim();
      const match12 = cleanStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
      if (match12) {
        let h = parseInt(match12[1]);
        const m = match12[2];
        const ampm = match12[3].toUpperCase();
        return `${h}:${m} ${ampm}`;
      }
      const match24 = cleanStr.match(/^(\d{1,2}):(\d{2})$/);
      if (match24) {
        let h = parseInt(match24[1]);
        const m = match24[2];
        const ampm = h >= 12 ? "PM" : "AM";
        const displayH = h % 12 === 0 ? 12 : h % 12;
        return `${displayH}:${m} ${ampm}`;
      }
      return timeStr;
    };
    const formatDateRelative = (date) => {
      return formatDistanceToNow(new Date(date), { addSuffix: true });
    };
    onMounted(() => {
      fetchLibrary();
      fetchReviews();
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock(Fragment, null, [
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_1, [..._cache[11] || (_cache[11] = [
          createBaseVNode("div", { class: "animate-spin rounded-full h-10 w-10 border-2 border-blue-600 border-t-transparent" }, null, -1),
          createBaseVNode("p", { class: "text-xs font-semibold text-slate-400 uppercase tracking-wider animate-pulse" }, "Loading details...", -1)
        ])])) : library.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_router_link, {
              to: "/student/libraries",
              class: "hover:text-blue-650 transition-colors"
            }, {
              default: withCtx(() => [..._cache[12] || (_cache[12] = [
                createTextVNode("Libraries", -1)
              ])]),
              _: 1
            }),
            createVNode(unref(ChevronRight), { class: "w-3.5 h-3.5 mx-1 text-slate-300" }),
            createBaseVNode("span", _hoisted_4, toDisplayString(library.value.name), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("img", {
              src: library.value.photo_url,
              class: "w-full h-full object-cover",
              alt: "Library Cover"
            }, null, 8, _hoisted_6),
            _cache[13] || (_cache[13] = createBaseVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" }, null, -1)),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("h1", _hoisted_8, toDisplayString(library.value.name), 1),
              createBaseVNode("div", _hoisted_9, [
                createVNode(unref(MapPin), { class: "w-4.5 h-4.5 mr-1.5 text-red-500" }),
                createTextVNode(" " + toDisplayString(library.value.address), 1)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_10, [
            createBaseVNode("div", _hoisted_11, [
              createBaseVNode("section", _hoisted_12, [
                _cache[17] || (_cache[17] = createBaseVNode("h2", { class: "text-sm font-bold text-slate-700 uppercase tracking-wider mb-4" }, "About the Library", -1)),
                createBaseVNode("p", _hoisted_13, toDisplayString(library.value.description || "Welcome to " + library.value.name + ". We provide a quiet and productive environment for students to study and research. Our facilities are designed to cater to all your academic needs."), 1),
                createBaseVNode("div", _hoisted_14, [
                  createBaseVNode("div", _hoisted_15, [
                    createBaseVNode("div", _hoisted_16, [
                      createVNode(unref(Users), { class: "w-5.5 h-5.5" })
                    ]),
                    createBaseVNode("div", _hoisted_17, [
                      _cache[14] || (_cache[14] = createBaseVNode("p", { class: "text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5" }, "Capacity", -1)),
                      createBaseVNode("p", _hoisted_18, toDisplayString(libraryCapacity.value) + " Seats", 1)
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("div", _hoisted_20, [
                      createVNode(unref(CircleCheckBig), { class: "w-5.5 h-5.5" })
                    ]),
                    createBaseVNode("div", _hoisted_21, [
                      _cache[15] || (_cache[15] = createBaseVNode("p", { class: "text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5" }, "Available", -1)),
                      createBaseVNode("p", _hoisted_22, toDisplayString(library.value.availableSeats || 0) + " Seats", 1)
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_23, [
                    createBaseVNode("div", _hoisted_24, [
                      createVNode(unref(Clock), { class: "w-5.5 h-5.5" })
                    ]),
                    createBaseVNode("div", _hoisted_25, [
                      _cache[16] || (_cache[16] = createBaseVNode("p", { class: "text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5" }, "Status", -1)),
                      createBaseVNode("p", {
                        class: normalizeClass(["font-bold text-slate-800 text-sm leading-none", isOpen.value ? "text-emerald-600" : "text-red-500"])
                      }, toDisplayString(isOpen.value ? "Open Now" : "Closed"), 3)
                    ])
                  ])
                ])
              ]),
              has2DMap.value ? (openBlock(), createElementBlock("section", _hoisted_26, [
                _cache[20] || (_cache[20] = createBaseVNode("h2", { class: "text-sm font-bold text-slate-700 uppercase tracking-wider mb-4" }, "Library Map", -1)),
                createBaseVNode("div", _hoisted_27, [
                  createBaseVNode("div", _hoisted_28, [
                    createBaseVNode("div", {
                      class: "w-14 h-14 rounded-xl overflow-hidden bg-white border border-blue-200 flex-shrink-0 cursor-pointer shadow-2xs group relative",
                      onClick: _cache[0] || (_cache[0] = ($event) => openMapModal(0)),
                      title: "Click to view full map"
                    }, [
                      createBaseVNode("img", {
                        src: allMaps.value[0],
                        alt: "Library Map Preview",
                        class: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      }, null, 8, _hoisted_29),
                      createBaseVNode("div", _hoisted_30, [
                        createVNode(unref(Eye), { class: "w-4 h-4 text-white" })
                      ])
                    ]),
                    _cache[18] || (_cache[18] = createBaseVNode("div", { class: "text-left" }, [
                      createBaseVNode("h4", { class: "text-xs font-bold text-slate-800" }, "Library Map"),
                      createBaseVNode("p", { class: "text-[11px] text-slate-500 mt-0.5" }, " Click view to inspect seating zones, desks, and floor layout in detail. ")
                    ], -1))
                  ]),
                  createBaseVNode("button", {
                    type: "button",
                    onClick: _cache[1] || (_cache[1] = ($event) => openMapModal(0)),
                    class: "self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer active:scale-95"
                  }, [
                    createVNode(unref(Eye), { class: "w-3.5 h-3.5" }),
                    _cache[19] || (_cache[19] = createBaseVNode("span", null, "View", -1))
                  ])
                ])
              ])) : createCommentVNode("", true),
              createBaseVNode("section", _hoisted_31, [
                _cache[21] || (_cache[21] = createBaseVNode("h2", { class: "text-sm font-bold text-slate-700 uppercase tracking-wider mb-5" }, "Facilities & Amenities", -1)),
                createBaseVNode("div", _hoisted_32, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(library.value.facilities, (facility) => {
                    return openBlock(), createElementBlock("div", {
                      key: facility,
                      class: "flex flex-col items-center p-4 rounded-xl bg-slate-50 border border-slate-100/50 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                    }, [
                      (openBlock(), createBlock(resolveDynamicComponent(getFacilityIcon(facility)), { class: "w-7 h-7 text-slate-400 group-hover:text-blue-650 mb-2 transition-colors" })),
                      createBaseVNode("span", _hoisted_33, toDisplayString(facility), 1)
                    ]);
                  }), 128))
                ])
              ]),
              library.value.rules && library.value.rules.length ? (openBlock(), createElementBlock("section", _hoisted_34, [
                _cache[22] || (_cache[22] = createBaseVNode("h2", { class: "text-sm font-bold text-slate-700 uppercase tracking-wider mb-4" }, "Library Rules", -1)),
                createBaseVNode("div", _hoisted_35, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(library.value.rules, (rule, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: "flex items-start space-x-3"
                    }, [
                      createBaseVNode("div", _hoisted_36, [
                        createVNode(unref(CircleAlert), { class: "w-3.5 h-3.5" })
                      ]),
                      createBaseVNode("p", _hoisted_37, toDisplayString(rule.text), 1)
                    ]);
                  }), 128))
                ])
              ])) : createCommentVNode("", true),
              createBaseVNode("section", _hoisted_38, [
                createBaseVNode("div", _hoisted_39, [
                  _cache[24] || (_cache[24] = createBaseVNode("h2", { class: "text-sm font-bold text-slate-700 uppercase tracking-wider" }, "Ratings & Feedback", -1)),
                  createBaseVNode("div", _hoisted_40, [
                    createVNode(unref(Star), { class: "w-4.5 h-4.5 text-yellow-500 fill-yellow-500 mr-1.5" }),
                    createBaseVNode("span", _hoisted_41, toDisplayString(library.value.average_rating || "0.0"), 1),
                    _cache[23] || (_cache[23] = createBaseVNode("span", { class: "text-slate-400 text-xs font-medium ml-1.5" }, "/ 5.0", -1))
                  ])
                ]),
                !userReview.value ? (openBlock(), createElementBlock("div", _hoisted_42, [
                  _cache[25] || (_cache[25] = createBaseVNode("h3", { class: "font-semibold text-slate-800 text-xs uppercase mb-3" }, "Write a Review", -1)),
                  createBaseVNode("div", _hoisted_43, [
                    createBaseVNode("div", _hoisted_44, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(5, (star) => {
                        return createBaseVNode("button", {
                          key: star,
                          onClick: ($event) => newReview.value.rating = star,
                          class: "focus:outline-none transition-transform active:scale-110"
                        }, [
                          createVNode(unref(Star), {
                            class: normalizeClass([
                              "w-7 h-7",
                              star <= newReview.value.rating ? "text-yellow-500 fill-yellow-500" : "text-slate-250"
                            ])
                          }, null, 8, ["class"])
                        ], 8, _hoisted_45);
                      }), 64))
                    ]),
                    withDirectives(createBaseVNode("textarea", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => newReview.value.comment = $event),
                      placeholder: "Share your study experience at this library...",
                      class: "w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 min-h-[90px] shadow-sm placeholder-slate-400"
                    }, null, 512), [
                      [vModelText, newReview.value.comment]
                    ]),
                    createBaseVNode("button", {
                      onClick: submitReview,
                      disabled: submittingReview.value || !newReview.value.rating,
                      class: "bg-blue-600 hover:opacity-95 text-white text-xs font-semibold rounded-xl px-5 py-2 shadow-md shadow-blue-500/10 active:scale-98 transition-all disabled:opacity-50 flex items-center"
                    }, [
                      submittingReview.value ? (openBlock(), createBlock(unref(RefreshCw), {
                        key: 0,
                        class: "w-3.5 h-3.5 mr-1.5 animate-spin"
                      })) : createCommentVNode("", true),
                      createBaseVNode("span", null, toDisplayString(submittingReview.value ? "Submitting..." : "Submit Review"), 1)
                    ], 8, _hoisted_46)
                  ])
                ])) : (openBlock(), createElementBlock("div", _hoisted_47, [
                  createBaseVNode("div", _hoisted_48, [
                    _cache[26] || (_cache[26] = createBaseVNode("h3", { class: "font-semibold text-blue-900 text-xs uppercase tracking-wide" }, "Your Review", -1)),
                    createBaseVNode("button", {
                      onClick: _cache[3] || (_cache[3] = ($event) => deleteReview(userReview.value.id)),
                      class: "text-red-500 hover:text-red-655 transition-colors p-1",
                      title: "Delete Review"
                    }, [
                      createVNode(unref(Trash2), { class: "w-4 h-4" })
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_49, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(5, (star) => {
                      return createVNode(unref(Star), {
                        key: star,
                        class: normalizeClass(["w-3.5 h-3.5 mr-0.5", star <= userReview.value.rating ? "text-yellow-500 fill-yellow-500" : "text-slate-250"])
                      }, null, 8, ["class"]);
                    }), 64))
                  ]),
                  createBaseVNode("p", _hoisted_50, toDisplayString(userReview.value.comment), 1)
                ])),
                reviews.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_51, [
                  createBaseVNode("h4", _hoisted_52, "Student Reviews (" + toDisplayString(reviews.value.length) + ")", 1),
                  createBaseVNode("div", _hoisted_53, [
                    createBaseVNode("button", {
                      onClick: _cache[4] || (_cache[4] = ($event) => {
                        reviewSortMode.value = "newest";
                        visibleReviewCount.value = 3;
                      }),
                      class: normalizeClass([
                        "px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold",
                        reviewSortMode.value === "newest" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      ])
                    }, " Newest ", 2),
                    createBaseVNode("button", {
                      onClick: _cache[5] || (_cache[5] = ($event) => {
                        reviewSortMode.value = "popular";
                        visibleReviewCount.value = 3;
                      }),
                      class: normalizeClass([
                        "px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold",
                        reviewSortMode.value === "popular" ? "bg-white text-emerald-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      ])
                    }, " Popular ", 2),
                    createBaseVNode("button", {
                      onClick: _cache[6] || (_cache[6] = ($event) => {
                        reviewSortMode.value = "lowest";
                        visibleReviewCount.value = 3;
                      }),
                      class: normalizeClass([
                        "px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold",
                        reviewSortMode.value === "lowest" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      ])
                    }, " Lowest ", 2)
                  ])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_54, [
                  loadingReviews.value ? (openBlock(), createElementBlock("div", _hoisted_55, [
                    createVNode(unref(RefreshCw), { class: "w-5 h-5 text-blue-600 animate-spin" })
                  ])) : otherReviewsSorted.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_56, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(displayedOtherReviews.value, (review) => {
                      return openBlock(), createElementBlock("div", {
                        key: review.id,
                        class: "py-4.5 first:pt-0 last:pb-0 text-left"
                      }, [
                        createBaseVNode("div", _hoisted_57, [
                          createBaseVNode("div", _hoisted_58, [
                            review.user?.profile_picture && !imageLoadErrors.value[review.id] ? (openBlock(), createElementBlock("img", {
                              key: 0,
                              src: getProfilePictureUrl(review.user.profile_picture),
                              onError: ($event) => onAvatarError(review.id),
                              class: "w-9 h-9 rounded-full object-cover border border-slate-100 shadow-2xs"
                            }, null, 40, _hoisted_59)) : (openBlock(), createElementBlock("div", {
                              key: 1,
                              class: normalizeClass([
                                "w-9 h-9 rounded-full bg-gradient-to-br text-white font-bold text-xs flex items-center justify-center border border-white shadow-2xs uppercase",
                                getAvatarColor(review.user?.name)
                              ])
                            }, toDisplayString(getInitials(review.user?.name)), 3))
                          ]),
                          createBaseVNode("div", _hoisted_60, [
                            createBaseVNode("div", _hoisted_61, [
                              createBaseVNode("h4", _hoisted_62, toDisplayString(review.user.name), 1),
                              createBaseVNode("span", _hoisted_63, toDisplayString(formatDateRelative(review.created_at)), 1)
                            ]),
                            createBaseVNode("div", _hoisted_64, [
                              (openBlock(), createElementBlock(Fragment, null, renderList(5, (star) => {
                                return createVNode(unref(Star), {
                                  key: star,
                                  class: normalizeClass(["w-3 h-3 mr-0.5", star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-slate-250"])
                                }, null, 8, ["class"]);
                              }), 64))
                            ]),
                            createBaseVNode("p", _hoisted_65, toDisplayString(review.comment), 1)
                          ])
                        ])
                      ]);
                    }), 128)),
                    hasMoreOtherReviews.value ? (openBlock(), createElementBlock("div", _hoisted_66, [
                      createBaseVNode("button", {
                        onClick: _cache[7] || (_cache[7] = ($event) => visibleReviewCount.value += 3),
                        class: "px-5 py-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold text-xs rounded-xl border border-slate-200 hover:border-emerald-200 transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-sm"
                      }, [
                        createBaseVNode("span", null, "View More Reviews (" + toDisplayString(otherReviewsSorted.value.length - visibleReviewCount.value) + " remaining)", 1),
                        createVNode(unref(ChevronDown), { class: "w-4 h-4" })
                      ])
                    ])) : createCommentVNode("", true)
                  ])) : !userReview.value ? (openBlock(), createElementBlock("div", _hoisted_67, [
                    createVNode(unref(Star), { class: "w-6 h-6 text-slate-300 mx-auto mb-2" }),
                    _cache[27] || (_cache[27] = createBaseVNode("p", { class: "text-xs text-slate-400 font-medium uppercase tracking-wider" }, "No reviews yet. Be the first to share your thoughts!", -1))
                  ])) : createCommentVNode("", true)
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_68, [
              createBaseVNode("div", _hoisted_69, [
                _cache[28] || (_cache[28] = createBaseVNode("h3", { class: "text-xs font-bold text-slate-700 uppercase tracking-wider mb-4" }, "Operating Hours", -1)),
                createBaseVNode("div", _hoisted_70, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(library.value.operating_days, (day) => {
                    return openBlock(), createElementBlock("div", {
                      key: day.day,
                      class: normalizeClass(["flex justify-between items-center text-xs font-semibold", { "font-bold text-blue-650": isToday(day.day) }])
                    }, [
                      createBaseVNode("span", {
                        class: normalizeClass(["text-slate-500", { "text-blue-650": isToday(day.day) }])
                      }, toDisplayString(day.day), 3),
                      day.isOpen ? (openBlock(), createElementBlock("span", _hoisted_71, toDisplayString(formatTime12(day.openTime)) + " - " + toDisplayString(formatTime12(day.closeTime)), 1)) : (openBlock(), createElementBlock("span", _hoisted_72, "Closed"))
                    ], 2);
                  }), 128))
                ])
              ]),
              createBaseVNode("div", _hoisted_73, [
                _cache[32] || (_cache[32] = createBaseVNode("h3", { class: "text-base font-semibold text-slate-800 mb-1.5" }, "Reserve a Seat", -1)),
                _cache[33] || (_cache[33] = createBaseVNode("p", { class: "text-slate-500 text-xs mb-5 leading-relaxed font-semibold" }, "Book your preferred spot in advance to ensure a productive study session.", -1)),
                createBaseVNode("div", _hoisted_74, [
                  createBaseVNode("div", _hoisted_75, [
                    _cache[29] || (_cache[29] = createBaseVNode("span", { class: "text-slate-400 uppercase tracking-wide" }, "Available Seats", -1)),
                    createBaseVNode("span", _hoisted_76, toDisplayString(library.value.availableSeats || 0) + " / " + toDisplayString(libraryCapacity.value), 1)
                  ]),
                  createBaseVNode("div", _hoisted_77, [
                    createBaseVNode("div", {
                      class: "bg-blue-600 h-full rounded-full transition-all duration-500",
                      style: normalizeStyle({ width: availableSeatsPercent.value + "%" })
                    }, null, 4)
                  ])
                ]),
                createVNode(_component_router_link, {
                  to: `/student/libraries/${library.value.id}/seats`,
                  class: "block w-full bg-blue-600 text-white text-center py-3 rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 hover:opacity-95 active:scale-98 transition-all uppercase tracking-wider"
                }, {
                  default: withCtx(() => [..._cache[30] || (_cache[30] = [
                    createTextVNode(" Select & Book Seat ", -1)
                  ])]),
                  _: 1
                }, 8, ["to"]),
                createBaseVNode("div", _hoisted_78, [
                  createBaseVNode("div", _hoisted_79, [
                    createVNode(unref(Phone), { class: "w-4 h-4 mr-2.5 text-blue-500 flex-shrink-0" }),
                    createBaseVNode("span", null, toDisplayString(library.value.contact_info?.phone || "Not available"), 1)
                  ]),
                  createBaseVNode("div", _hoisted_80, [
                    createVNode(unref(Mail), { class: "w-4 h-4 mr-2.5 text-blue-500 flex-shrink-0" }),
                    createBaseVNode("span", _hoisted_81, toDisplayString(library.value.contact_info?.email || "Not available"), 1)
                  ]),
                  library.value.wifi_password ? (openBlock(), createElementBlock("div", _hoisted_82, [
                    createVNode(unref(Wifi), { class: "w-4.5 h-4.5 mr-2.5 text-emerald-600 flex-shrink-0" }),
                    createBaseVNode("div", _hoisted_83, [
                      _cache[31] || (_cache[31] = createBaseVNode("span", { class: "text-[9px] uppercase tracking-wider text-emerald-600/80 font-bold" }, "WiFi Password", -1)),
                      createBaseVNode("span", _hoisted_84, toDisplayString(library.value.wifi_password), 1)
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ])
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_85, [
          _cache[35] || (_cache[35] = createBaseVNode("h2", { class: "text-lg font-semibold text-slate-800 mb-2" }, "Library not found", -1)),
          createVNode(_component_router_link, {
            to: "/student/libraries",
            class: "text-blue-600 hover:underline text-xs font-semibold"
          }, {
            default: withCtx(() => [..._cache[34] || (_cache[34] = [
              createTextVNode(" Back to Libraries ", -1)
            ])]),
            _: 1
          })
        ])),
        (openBlock(), createBlock(Teleport, { to: "body" }, [
          showMapModal.value && mapImageUrl.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 font-outfit",
            onClick: _cache[10] || (_cache[10] = withModifiers(($event) => showMapModal.value = false, ["self"]))
          }, [
            createBaseVNode("div", _hoisted_86, [
              createBaseVNode("div", _hoisted_87, [
                createBaseVNode("div", _hoisted_88, [
                  createBaseVNode("div", _hoisted_89, [
                    createVNode(unref(Map), { class: "w-5 h-5" })
                  ]),
                  createBaseVNode("div", _hoisted_90, [
                    createBaseVNode("div", _hoisted_91, [
                      _cache[36] || (_cache[36] = createBaseVNode("h3", { class: "text-base font-bold text-slate-800" }, "Library Map", -1)),
                      allMaps.value.length > 1 ? (openBlock(), createElementBlock("span", _hoisted_92, " Map " + toDisplayString(activeMapIndex.value + 1) + " of " + toDisplayString(allMaps.value.length), 1)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("p", _hoisted_93, toDisplayString(library.value.name) + " - Floor Layout & Seat Map", 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_94, [
                  createBaseVNode("div", _hoisted_95, [
                    createBaseVNode("button", {
                      type: "button",
                      onClick: zoomOut,
                      title: "Zoom Out",
                      class: "p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    }, [
                      createVNode(unref(ZoomOut), { class: "w-4 h-4" })
                    ]),
                    createBaseVNode("span", _hoisted_96, toDisplayString(Math.round(mapZoom.value * 100)) + "%", 1),
                    createBaseVNode("button", {
                      type: "button",
                      onClick: zoomIn,
                      title: "Zoom In",
                      class: "p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    }, [
                      createVNode(unref(ZoomIn), { class: "w-4 h-4" })
                    ]),
                    createBaseVNode("button", {
                      type: "button",
                      onClick: resetZoom,
                      title: "Reset Zoom",
                      class: "p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors text-xs font-semibold px-2 cursor-pointer"
                    }, " Reset ")
                  ]),
                  createBaseVNode("a", {
                    href: mapImageUrl.value,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    title: "Open full size in new tab",
                    class: "p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200 bg-white"
                  }, [
                    createVNode(unref(Maximize2), { class: "w-4 h-4" })
                  ], 8, _hoisted_97),
                  createBaseVNode("button", {
                    type: "button",
                    onClick: _cache[8] || (_cache[8] = ($event) => showMapModal.value = false),
                    class: "p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  }, [
                    createVNode(unref(X), { class: "w-5 h-5" })
                  ])
                ])
              ]),
              createBaseVNode("div", _hoisted_98, [
                allMaps.value.length > 1 ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  onClick: prevMap,
                  class: "absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 shadow-lg border border-slate-200 transition-all z-10 cursor-pointer",
                  title: "Previous Map"
                }, [
                  createVNode(unref(ChevronLeft), { class: "w-5 h-5" })
                ])) : createCommentVNode("", true),
                allMaps.value.length > 1 ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  onClick: nextMap,
                  class: "absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 shadow-lg border border-slate-200 transition-all z-10 cursor-pointer",
                  title: "Next Map"
                }, [
                  createVNode(unref(ChevronRight), { class: "w-5 h-5" })
                ])) : createCommentVNode("", true),
                createBaseVNode("div", {
                  class: "transition-transform duration-200 origin-center max-w-full",
                  style: normalizeStyle({ transform: `scale(${mapZoom.value})` })
                }, [
                  createBaseVNode("img", {
                    src: mapImageUrl.value,
                    alt: "2D Library Map",
                    class: "max-w-full h-auto rounded-xl shadow-md border border-slate-200 select-none object-contain"
                  }, null, 8, _hoisted_99)
                ], 4)
              ]),
              allMaps.value.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_100, [
                createBaseVNode("span", _hoisted_101, "Maps (" + toDisplayString(allMaps.value.length) + "):", 1),
                (openBlock(true), createElementBlock(Fragment, null, renderList(allMaps.value, (mUrl, idx) => {
                  return openBlock(), createElementBlock("button", {
                    key: idx,
                    type: "button",
                    onClick: ($event) => {
                      activeMapIndex.value = idx;
                      resetZoom();
                    },
                    class: normalizeClass([
                      "relative w-12 h-12 rounded-lg border-2 overflow-hidden flex-shrink-0 transition-all cursor-pointer",
                      activeMapIndex.value === idx ? "border-blue-600 ring-2 ring-blue-500/30 scale-105" : "border-slate-300 opacity-60 hover:opacity-100"
                    ]),
                    title: `View Map #${idx + 1}`
                  }, [
                    createBaseVNode("img", {
                      src: mUrl,
                      class: "w-full h-full object-cover",
                      alt: `Map ${idx + 1}`
                    }, null, 8, _hoisted_103),
                    createBaseVNode("span", _hoisted_104, "#" + toDisplayString(idx + 1), 1)
                  ], 10, _hoisted_102);
                }), 128))
              ])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_105, [
                _cache[38] || (_cache[38] = createBaseVNode("span", null, "Use zoom controls and arrows to view zones, desks, and layouts.", -1)),
                createBaseVNode("div", _hoisted_106, [
                  createVNode(_component_router_link, {
                    to: `/student/libraries/${library.value.id}/seats`,
                    class: "px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors shadow-xs"
                  }, {
                    default: withCtx(() => [..._cache[37] || (_cache[37] = [
                      createTextVNode(" Go to Seat Booking ", -1)
                    ])]),
                    _: 1
                  }, 8, ["to"]),
                  createBaseVNode("button", {
                    type: "button",
                    onClick: _cache[9] || (_cache[9] = ($event) => showMapModal.value = false),
                    class: "px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-semibold transition-colors cursor-pointer"
                  }, " Close ")
                ])
              ])
            ])
          ])) : createCommentVNode("", true)
        ]))
      ], 64);
    };
  }
});
const LibraryDetailsPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8ca25c80"]]);
export {
  LibraryDetailsPage as default
};

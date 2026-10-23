import { d as defineComponent, r as ref, a as computed, o as onMounted, b as createElementBlock, i as createBlock, e as createBaseVNode, g as createVNode, w as withCtx, h as resolveComponent, t as toDisplayString, n as normalizeClass, u as unref, p as createCommentVNode, j as createTextVNode, C as Clock, R as RefreshCw, F as Fragment, k as renderList, B as withModifiers, x as normalizeStyle, L as Teleport, a3 as adminAPI, J as useRoute, m as openBlock } from "./main-Cx8muXCk.js";
import { u as useSwal } from "./useSwal-pQW_XkRe.js";
import { B as Building2 } from "./building-2-dy_1i6NF.js";
import { M as MapPin } from "./map-pin-cIG_DWvd.js";
import { U as Users } from "./users-CwX8wAP_.js";
import { W as Wifi } from "./wifi-DNxuTnx7.js";
import { E as Eye } from "./eye-CxF9LjER.js";
import { C as Car } from "./car-D6VfLpPT.js";
import { P as Phone } from "./phone-DJu7us4l.js";
import { C as CircleCheckBig } from "./circle-check-big-GOpjQJWv.js";
import { U as UserCheck } from "./user-check-YhER8ERY.js";
import { T as TrendingUp } from "./trending-up-Ct0RY3tK.js";
import { S as Star, M as Map } from "./star-Dohg6sxT.js";
import { M as MessageSquare } from "./message-square-C_4T2J4E.js";
import { C as CircleAlert } from "./circle-alert-BWuP0Hxu.js";
import { Z as ZoomOut, a as ZoomIn, M as Maximize2 } from "./zoom-out-tXs2YM2o.js";
import { X } from "./x-DMrFJ2Ef.js";
import { A as ArrowLeft } from "./arrow-left-DIyH8Ead.js";
import { T as Trash2 } from "./trash-2-C79iirpK.js";
/* empty css               */
const _hoisted_1 = { class: "p-6 space-y-6" };
const _hoisted_2 = {
  key: 0,
  class: "flex items-center justify-center py-20"
};
const _hoisted_3 = {
  key: 1,
  class: "space-y-6"
};
const _hoisted_4 = { class: "flex items-center justify-between mb-6" };
const _hoisted_5 = { class: "flex items-center space-x-4" };
const _hoisted_6 = { class: "text-left" };
const _hoisted_7 = { class: "text-3xl font-bold text-gray-900" };
const _hoisted_8 = { class: "flex items-center space-x-3" };
const _hoisted_9 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden" };
const _hoisted_10 = { class: "h-48 bg-gradient-to-br from-purple-50 to-fuchsia-50 relative" };
const _hoisted_11 = ["src"];
const _hoisted_12 = {
  key: 1,
  class: "w-full h-full flex items-center justify-center"
};
const _hoisted_13 = { class: "p-6 text-left" };
const _hoisted_14 = { class: "grid grid-cols-1 md:grid-cols-2 gap-6" };
const _hoisted_15 = { class: "text-gray-900 text-sm flex items-start font-medium" };
const _hoisted_16 = { class: "text-gray-900 text-sm flex items-center font-medium" };
const _hoisted_17 = { class: "text-gray-900 text-sm flex items-center font-medium" };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { class: "text-gray-900 text-sm flex items-center font-medium" };
const _hoisted_20 = { class: "md:col-span-2" };
const _hoisted_21 = { class: "text-gray-900 text-sm font-normal" };
const _hoisted_22 = {
  key: 0,
  class: "mt-4 p-3.5 bg-gradient-to-r from-purple-50/70 via-fuchsia-50/40 to-slate-50 border border-purple-100 rounded-xl flex items-center justify-between shadow-2xs"
};
const _hoisted_23 = { class: "flex items-center space-x-3.5" };
const _hoisted_24 = ["src"];
const _hoisted_25 = { class: "absolute inset-0 bg-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" };
const _hoisted_26 = { class: "flex items-center space-x-4 mt-6 pt-6 border-t border-gray-200" };
const _hoisted_27 = {
  key: 0,
  class: "flex items-center text-xs font-semibold text-gray-600"
};
const _hoisted_28 = {
  key: 1,
  class: "flex items-center text-xs font-semibold text-gray-600"
};
const _hoisted_29 = { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5" };
const _hoisted_30 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-5 text-left" };
const _hoisted_31 = { class: "flex items-center justify-between mb-2" };
const _hoisted_32 = { class: "p-2 bg-blue-100 rounded-lg" };
const _hoisted_33 = { class: "text-2xl font-extrabold text-gray-900" };
const _hoisted_34 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-5 text-left" };
const _hoisted_35 = { class: "flex items-center justify-between mb-2" };
const _hoisted_36 = { class: "p-2 bg-green-100 rounded-lg" };
const _hoisted_37 = { class: "text-2xl font-extrabold text-green-600" };
const _hoisted_38 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-5 text-left" };
const _hoisted_39 = { class: "flex items-center justify-between mb-2" };
const _hoisted_40 = { class: "p-2 bg-orange-100 rounded-lg" };
const _hoisted_41 = { class: "text-2xl font-extrabold text-orange-600" };
const _hoisted_42 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-5 text-left" };
const _hoisted_43 = { class: "flex items-center justify-between mb-2" };
const _hoisted_44 = { class: "p-2 bg-purple-100 rounded-lg" };
const _hoisted_45 = { class: "text-2xl font-extrabold text-purple-600" };
const _hoisted_46 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-5 text-left" };
const _hoisted_47 = { class: "flex items-center justify-between mb-2" };
const _hoisted_48 = { class: "p-2 bg-amber-100 rounded-lg" };
const _hoisted_49 = { class: "flex items-baseline space-x-1.5" };
const _hoisted_50 = { class: "text-2xl font-extrabold text-amber-600" };
const _hoisted_51 = { class: "text-xs font-semibold text-gray-400" };
const _hoisted_52 = { class: "bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-6 text-left" };
const _hoisted_53 = { class: "flex items-center justify-between" };
const _hoisted_54 = { class: "text-xs text-gray-500 mt-0.5" };
const _hoisted_55 = ["disabled"];
const _hoisted_56 = { class: "grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/70 p-6 rounded-2xl border border-slate-100" };
const _hoisted_57 = { class: "flex flex-col items-center justify-center p-5 bg-white rounded-xl shadow-sm border border-slate-100 text-center" };
const _hoisted_58 = { class: "text-4xl font-extrabold text-gray-800 tracking-tight" };
const _hoisted_59 = { class: "flex items-center space-x-1 my-2" };
const _hoisted_60 = { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" };
const _hoisted_61 = { class: "md:col-span-2 space-y-2.5 flex flex-col justify-center" };
const _hoisted_62 = { class: "w-12 font-bold text-gray-600 flex items-center justify-end" };
const _hoisted_63 = { class: "flex-1 h-2.5 bg-slate-200/80 rounded-full overflow-hidden" };
const _hoisted_64 = { class: "w-10 text-right font-semibold text-gray-400" };
const _hoisted_65 = {
  key: 0,
  class: "flex justify-center py-12"
};
const _hoisted_66 = {
  key: 1,
  class: "text-center py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200"
};
const _hoisted_67 = {
  key: 2,
  class: "space-y-4"
};
const _hoisted_68 = { class: "flex items-start justify-between" };
const _hoisted_69 = { class: "flex items-center space-x-3.5" };
const _hoisted_70 = { class: "w-10 h-10 rounded-full overflow-hidden bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm flex-shrink-0" };
const _hoisted_71 = ["src"];
const _hoisted_72 = { key: 1 };
const _hoisted_73 = { class: "text-sm font-bold text-gray-800 leading-snug" };
const _hoisted_74 = { class: "flex items-center space-x-2 text-[10px] font-semibold text-gray-400 mt-0.5" };
const _hoisted_75 = {
  key: 0,
  class: "uppercase"
};
const _hoisted_76 = { key: 1 };
const _hoisted_77 = { class: "flex items-center space-x-4" };
const _hoisted_78 = { class: "text-right" };
const _hoisted_79 = { class: "flex items-center space-x-0.5 justify-end" };
const _hoisted_80 = { class: "text-[10px] font-medium text-gray-400 mt-1 block" };
const _hoisted_81 = ["onClick"];
const _hoisted_82 = { class: "text-xs text-gray-600 font-normal leading-relaxed pl-1" };
const _hoisted_83 = {
  key: 2,
  class: "bg-white rounded-xl shadow-sm border border-gray-200 py-20 text-center"
};
const _hoisted_84 = { class: "bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden" };
const _hoisted_85 = { class: "flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80" };
const _hoisted_86 = { class: "flex items-center space-x-3" };
const _hoisted_87 = { class: "p-2 bg-purple-100 text-purple-700 rounded-xl" };
const _hoisted_88 = { class: "text-left" };
const _hoisted_89 = { class: "text-xs text-slate-500" };
const _hoisted_90 = { class: "flex items-center space-x-2" };
const _hoisted_91 = { class: "flex items-center bg-white rounded-xl border border-slate-200 p-1 space-x-1 shadow-xs" };
const _hoisted_92 = { class: "text-xs font-mono font-semibold px-2 text-slate-600 min-w-[50px] text-center" };
const _hoisted_93 = ["href"];
const _hoisted_94 = { class: "flex-1 overflow-auto p-6 bg-slate-900/5 flex items-center justify-center min-h-[360px] max-h-[70vh]" };
const _hoisted_95 = ["src"];
const _hoisted_96 = { class: "px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LibraryDetailsPage",
  setup(__props) {
    const { showConfirm, showSuccess, showError } = useSwal();
    const route = useRoute();
    const library = ref(null);
    const loading = ref(true);
    const showMapModal = ref(false);
    const mapZoom = ref(1);
    const has2DMap = computed(() => {
      const url = library.value?.library_map_url;
      const raw = library.value?.library_map;
      if (!url && !raw) return false;
      if (url && url.includes("sample-library-map")) return false;
      if (typeof raw === "string" && raw.includes("sample-library-map")) return false;
      return Boolean(url || raw);
    });
    const mapImageUrl = computed(() => {
      if (!library.value) return "";
      return library.value.library_map_url || (library.value.library_map ? "/storage/" + library.value.library_map : "");
    });
    const zoomIn = () => {
      if (mapZoom.value < 3) mapZoom.value = Math.min(3, +(mapZoom.value + 0.25).toFixed(2));
    };
    const zoomOut = () => {
      if (mapZoom.value > 0.5) mapZoom.value = Math.max(0.5, +(mapZoom.value - 0.25).toFixed(2));
    };
    const resetZoom = () => {
      mapZoom.value = 1;
    };
    const reviewsLoading = ref(false);
    const reviewsData = ref({
      average_rating: 0,
      total_reviews: 0,
      rating_breakdown: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 },
      reviews: []
    });
    const getStarPercent = (star) => {
      if (!reviewsData.value.total_reviews) return 0;
      const count = reviewsData.value.rating_breakdown[star] || 0;
      return Math.round(count / reviewsData.value.total_reviews * 100);
    };
    const fetchLibrary = async () => {
      loading.value = true;
      try {
        const libraries = await adminAPI.getLibraries();
        library.value = libraries.find((lib) => lib.id === parseInt(route.params.id));
      } catch (error) {
        console.error("Error fetching library:", error);
      } finally {
        loading.value = false;
      }
    };
    const fetchReviews = async () => {
      const libId = parseInt(route.params.id);
      if (!libId) return;
      reviewsLoading.value = true;
      try {
        const data = await adminAPI.getLibraryReviews(libId);
        reviewsData.value = {
          average_rating: data.average_rating || 0,
          total_reviews: data.total_reviews || 0,
          rating_breakdown: data.rating_breakdown || { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 },
          reviews: data.reviews || []
        };
      } catch (error) {
        console.error("Error fetching library reviews:", error);
      } finally {
        reviewsLoading.value = false;
      }
    };
    const deleteReview = async (reviewId) => {
      if (await showConfirm("Delete Review", "Are you sure you want to delete this student review?", "Yes, Delete")) {
        try {
          await adminAPI.deleteReview(reviewId);
          showSuccess("Deleted!", "Review has been removed.");
          fetchReviews();
          fetchLibrary();
        } catch (error) {
          showError("Delete Failed", error.response?.data?.message || "Could not delete review");
        }
      }
    };
    onMounted(() => {
      fetchLibrary();
      fetchReviews();
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_2, [..._cache[5] || (_cache[5] = [
          createBaseVNode("div", { class: "animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600" }, null, -1)
        ])])) : library.value ? (openBlock(), createElementBlock("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("div", _hoisted_5, [
              createVNode(_component_router_link, {
                to: "/superadmin/libraries",
                class: "p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              }, {
                default: withCtx(() => [
                  createVNode(unref(ArrowLeft), { class: "w-5 h-5 text-gray-600" })
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("h1", _hoisted_7, toDisplayString(library.value.name), 1),
                _cache[6] || (_cache[6] = createBaseVNode("p", { class: "text-gray-600 mt-1 text-xs" }, "Library Details, Statistics & Student Reviews", -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", {
                class: normalizeClass([
                  "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider",
                  library.value.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                ])
              }, toDisplayString(library.value.is_active ? "Active" : "Inactive"), 3)
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            createBaseVNode("div", _hoisted_10, [
              library.value.photo ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: library.value.photo_url,
                class: "w-full h-full object-cover",
                alt: "Library cover"
              }, null, 8, _hoisted_11)) : (openBlock(), createElementBlock("div", _hoisted_12, [
                createVNode(unref(Building2), { class: "w-16 h-16 text-purple-300" })
              ]))
            ]),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("div", _hoisted_14, [
                createBaseVNode("div", null, [
                  _cache[7] || (_cache[7] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, "Address", -1)),
                  createBaseVNode("p", _hoisted_15, [
                    createVNode(unref(MapPin), { class: "w-4 h-4 mr-2 mt-0.5 text-gray-400 flex-shrink-0" }),
                    createTextVNode(" " + toDisplayString(library.value.address), 1)
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[8] || (_cache[8] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, "Opening Hours", -1)),
                  createBaseVNode("p", _hoisted_16, [
                    createVNode(unref(Clock), { class: "w-4 h-4 mr-2 text-gray-400 flex-shrink-0" }),
                    createTextVNode(" " + toDisplayString(library.value.opening_hours), 1)
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[9] || (_cache[9] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, "Total Capacity", -1)),
                  createBaseVNode("p", _hoisted_17, [
                    createVNode(unref(Users), { class: "w-4 h-4 mr-2 text-gray-400 flex-shrink-0" }),
                    createTextVNode(" " + toDisplayString(library.value.capacity) + " seats ", 1)
                  ])
                ]),
                library.value.wifi_password ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[10] || (_cache[10] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, "WiFi Password", -1)),
                  createBaseVNode("p", _hoisted_19, [
                    createVNode(unref(Wifi), { class: "w-4 h-4 mr-2 text-gray-400 flex-shrink-0" }),
                    createTextVNode(" " + toDisplayString(library.value.wifi_password), 1)
                  ])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_20, [
                  _cache[13] || (_cache[13] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, "Description", -1)),
                  createBaseVNode("p", _hoisted_21, toDisplayString(library.value.description || "No description provided."), 1),
                  has2DMap.value ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    createBaseVNode("div", _hoisted_23, [
                      createBaseVNode("div", {
                        class: "w-12 h-12 rounded-xl overflow-hidden bg-white border border-purple-200 flex-shrink-0 cursor-pointer shadow-2xs group relative",
                        onClick: _cache[0] || (_cache[0] = ($event) => showMapModal.value = true),
                        title: "Click to view 2D map"
                      }, [
                        createBaseVNode("img", {
                          src: mapImageUrl.value,
                          alt: "2D Floor Map",
                          class: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        }, null, 8, _hoisted_24),
                        createBaseVNode("div", _hoisted_25, [
                          createVNode(unref(Eye), { class: "w-4 h-4 text-white" })
                        ])
                      ]),
                      _cache[11] || (_cache[11] = createBaseVNode("div", null, [
                        createBaseVNode("div", { class: "flex items-center space-x-2" }, [
                          createBaseVNode("h4", { class: "text-xs font-bold text-slate-800" }, "2D Library Floor Map"),
                          createBaseVNode("span", { class: "px-2 py-0.5 text-[9px] font-bold bg-purple-100 text-purple-700 rounded-md uppercase tracking-wider" }, "Map Available")
                        ]),
                        createBaseVNode("p", { class: "text-[11px] text-slate-500 mt-0.5" }, "Click view to inspect seating zones, desks, and floor layout in detail.")
                      ], -1))
                    ]),
                    createBaseVNode("button", {
                      type: "button",
                      onClick: _cache[1] || (_cache[1] = ($event) => showMapModal.value = true),
                      class: "inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer active:scale-95"
                    }, [
                      createVNode(unref(Eye), { class: "w-3.5 h-3.5" }),
                      _cache[12] || (_cache[12] = createBaseVNode("span", null, "View", -1))
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              createBaseVNode("div", _hoisted_26, [
                library.value.parking_available ? (openBlock(), createElementBlock("div", _hoisted_27, [
                  createVNode(unref(Car), { class: "w-4 h-4 mr-2 text-green-600" }),
                  _cache[14] || (_cache[14] = createTextVNode(" Parking Available ", -1))
                ])) : createCommentVNode("", true),
                library.value.contact_info?.phone ? (openBlock(), createElementBlock("div", _hoisted_28, [
                  createVNode(unref(Phone), { class: "w-4 h-4 mr-2 text-purple-600" }),
                  createTextVNode(" " + toDisplayString(library.value.contact_info.phone), 1)
                ])) : createCommentVNode("", true)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_29, [
            createBaseVNode("div", _hoisted_30, [
              createBaseVNode("div", _hoisted_31, [
                _cache[15] || (_cache[15] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "Total Seats", -1)),
                createBaseVNode("div", _hoisted_32, [
                  createVNode(unref(Users), { class: "w-4 h-4 text-blue-600" })
                ])
              ]),
              createBaseVNode("p", _hoisted_33, toDisplayString(library.value.totalSeats || library.value.capacity), 1)
            ]),
            createBaseVNode("div", _hoisted_34, [
              createBaseVNode("div", _hoisted_35, [
                _cache[16] || (_cache[16] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "Available", -1)),
                createBaseVNode("div", _hoisted_36, [
                  createVNode(unref(CircleCheckBig), { class: "w-4 h-4 text-green-600" })
                ])
              ]),
              createBaseVNode("p", _hoisted_37, toDisplayString(library.value.availableSeats || 0), 1)
            ]),
            createBaseVNode("div", _hoisted_38, [
              createBaseVNode("div", _hoisted_39, [
                _cache[17] || (_cache[17] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "Occupied", -1)),
                createBaseVNode("div", _hoisted_40, [
                  createVNode(unref(UserCheck), { class: "w-4 h-4 text-orange-600" })
                ])
              ]),
              createBaseVNode("p", _hoisted_41, toDisplayString((library.value.totalSeats || library.value.capacity) - (library.value.availableSeats || 0)), 1)
            ]),
            createBaseVNode("div", _hoisted_42, [
              createBaseVNode("div", _hoisted_43, [
                _cache[18] || (_cache[18] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "Occupancy Rate", -1)),
                createBaseVNode("div", _hoisted_44, [
                  createVNode(unref(TrendingUp), { class: "w-4 h-4 text-purple-600" })
                ])
              ]),
              createBaseVNode("p", _hoisted_45, toDisplayString(library.value.totalSeats ? Math.round((library.value.totalSeats - (library.value.availableSeats || 0)) / library.value.totalSeats * 100) : 0) + "% ", 1)
            ]),
            createBaseVNode("div", _hoisted_46, [
              createBaseVNode("div", _hoisted_47, [
                _cache[19] || (_cache[19] = createBaseVNode("h3", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "Rating", -1)),
                createBaseVNode("div", _hoisted_48, [
                  createVNode(unref(Star), { class: "w-4 h-4 fill-amber-500 text-amber-500" })
                ])
              ]),
              createBaseVNode("div", _hoisted_49, [
                createBaseVNode("p", _hoisted_50, toDisplayString(reviewsData.value.average_rating || library.value.average_rating || "0.0"), 1),
                createBaseVNode("span", _hoisted_51, "(" + toDisplayString(reviewsData.value.total_reviews) + " reviews)", 1)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_52, [
            createBaseVNode("div", _hoisted_53, [
              createBaseVNode("div", null, [
                _cache[20] || (_cache[20] = createBaseVNode("h2", { class: "text-lg font-bold text-gray-900" }, "Student Reviews & Ratings", -1)),
                createBaseVNode("p", _hoisted_54, "Feedback and ratings submitted by students for " + toDisplayString(library.value.name), 1)
              ]),
              createBaseVNode("button", {
                onClick: fetchReviews,
                disabled: reviewsLoading.value,
                class: "px-3 py-1.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded-xl text-xs font-semibold text-gray-600 flex items-center space-x-1.5 transition-colors cursor-pointer"
              }, [
                createVNode(unref(RefreshCw), {
                  class: normalizeClass(["w-3.5 h-3.5", reviewsLoading.value ? "animate-spin" : ""])
                }, null, 8, ["class"]),
                _cache[21] || (_cache[21] = createBaseVNode("span", null, "Refresh", -1))
              ], 8, _hoisted_55)
            ]),
            createBaseVNode("div", _hoisted_56, [
              createBaseVNode("div", _hoisted_57, [
                createBaseVNode("span", _hoisted_58, toDisplayString(reviewsData.value.average_rating || "0.0"), 1),
                createBaseVNode("div", _hoisted_59, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(5, (star) => {
                    return createVNode(unref(Star), {
                      key: star,
                      class: normalizeClass([
                        "w-5 h-5",
                        star <= Math.round(reviewsData.value.average_rating) ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-200"
                      ])
                    }, null, 8, ["class"]);
                  }), 64))
                ]),
                createBaseVNode("p", _hoisted_60, " Based on " + toDisplayString(reviewsData.value.total_reviews) + " student " + toDisplayString(reviewsData.value.total_reviews === 1 ? "review" : "reviews"), 1)
              ]),
              createBaseVNode("div", _hoisted_61, [
                (openBlock(), createElementBlock(Fragment, null, renderList([5, 4, 3, 2, 1], (star) => {
                  return createBaseVNode("div", {
                    key: star,
                    class: "flex items-center space-x-3 text-xs"
                  }, [
                    createBaseVNode("span", _hoisted_62, [
                      createTextVNode(toDisplayString(star) + " ", 1),
                      createVNode(unref(Star), { class: "w-3.5 h-3.5 fill-amber-400 text-amber-400 ml-1 inline" })
                    ]),
                    createBaseVNode("div", _hoisted_63, [
                      createBaseVNode("div", {
                        class: "h-full bg-purple-600 rounded-full transition-all duration-500",
                        style: normalizeStyle({ width: getStarPercent(star) + "%" })
                      }, null, 4)
                    ]),
                    createBaseVNode("span", _hoisted_64, toDisplayString(reviewsData.value.rating_breakdown[star] || 0), 1)
                  ]);
                }), 64))
              ])
            ]),
            reviewsLoading.value ? (openBlock(), createElementBlock("div", _hoisted_65, [..._cache[22] || (_cache[22] = [
              createBaseVNode("div", { class: "animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600" }, null, -1)
            ])])) : reviewsData.value.reviews.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_66, [
              createVNode(unref(MessageSquare), { class: "w-12 h-12 text-slate-300 mx-auto mb-3" }),
              _cache[23] || (_cache[23] = createBaseVNode("p", { class: "text-xs font-bold text-slate-400 uppercase tracking-widest" }, "No student reviews submitted for this library yet.", -1))
            ])) : (openBlock(), createElementBlock("div", _hoisted_67, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(reviewsData.value.reviews, (review) => {
                return openBlock(), createElementBlock("div", {
                  key: review.id,
                  class: "p-5 rounded-2xl border border-slate-100 hover:border-purple-100/80 bg-white shadow-sm transition-all text-left space-y-3"
                }, [
                  createBaseVNode("div", _hoisted_68, [
                    createBaseVNode("div", _hoisted_69, [
                      createBaseVNode("div", _hoisted_70, [
                        review.user?.profile_picture ? (openBlock(), createElementBlock("img", {
                          key: 0,
                          src: `/storage/${review.user.profile_picture}`,
                          class: "w-full h-full object-cover"
                        }, null, 8, _hoisted_71)) : (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(review.user?.name ? review.user.name.charAt(0).toUpperCase() : "S"), 1))
                      ]),
                      createBaseVNode("div", null, [
                        createBaseVNode("h4", _hoisted_73, toDisplayString(review.user?.name || "Anonymous Student"), 1),
                        createBaseVNode("div", _hoisted_74, [
                          review.user?.crn ? (openBlock(), createElementBlock("span", _hoisted_75, "CRN: " + toDisplayString(review.user.crn), 1)) : createCommentVNode("", true),
                          review.user?.ca_level ? (openBlock(), createElementBlock("span", _hoisted_76, "• " + toDisplayString(review.user.ca_level), 1)) : createCommentVNode("", true)
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_77, [
                      createBaseVNode("div", _hoisted_78, [
                        createBaseVNode("div", _hoisted_79, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(5, (s) => {
                            return createVNode(unref(Star), {
                              key: s,
                              class: normalizeClass([
                                "w-4 h-4",
                                s <= review.rating ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-200"
                              ])
                            }, null, 8, ["class"]);
                          }), 64))
                        ]),
                        createBaseVNode("span", _hoisted_80, toDisplayString(new Date(review.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })), 1)
                      ]),
                      createBaseVNode("button", {
                        onClick: ($event) => deleteReview(review.id),
                        class: "p-2 hover:bg-red-50 text-red-500 rounded-xl transition-colors cursor-pointer",
                        title: "Delete Inappropriate Review"
                      }, [
                        createVNode(unref(Trash2), { class: "w-4 h-4" })
                      ], 8, _hoisted_81)
                    ])
                  ]),
                  createBaseVNode("p", _hoisted_82, toDisplayString(review.comment || "No written comment provided."), 1)
                ]);
              }), 128))
            ]))
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_83, [
          createVNode(unref(CircleAlert), { class: "w-12 h-12 text-gray-300 mx-auto mb-4" }),
          _cache[25] || (_cache[25] = createBaseVNode("h3", { class: "text-lg font-medium text-gray-900" }, "Library not found", -1)),
          _cache[26] || (_cache[26] = createBaseVNode("p", { class: "text-gray-500 mt-2" }, "The library you're looking for doesn't exist.", -1)),
          createVNode(_component_router_link, {
            to: "/superadmin/libraries",
            class: "mt-4 inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          }, {
            default: withCtx(() => [
              createVNode(unref(ArrowLeft), { class: "w-4 h-4 mr-2" }),
              _cache[24] || (_cache[24] = createTextVNode(" Back to Libraries ", -1))
            ]),
            _: 1
          })
        ])),
        (openBlock(), createBlock(Teleport, { to: "body" }, [
          showMapModal.value && mapImageUrl.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 font-outfit",
            onClick: _cache[4] || (_cache[4] = withModifiers(($event) => showMapModal.value = false, ["self"]))
          }, [
            createBaseVNode("div", _hoisted_84, [
              createBaseVNode("div", _hoisted_85, [
                createBaseVNode("div", _hoisted_86, [
                  createBaseVNode("div", _hoisted_87, [
                    createVNode(unref(Map), { class: "w-5 h-5" })
                  ]),
                  createBaseVNode("div", _hoisted_88, [
                    _cache[27] || (_cache[27] = createBaseVNode("h3", { class: "text-base font-bold text-slate-800" }, "2D Library Map", -1)),
                    createBaseVNode("p", _hoisted_89, toDisplayString(library.value.name) + " - Floor Layout & Seat Map", 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_90, [
                  createBaseVNode("div", _hoisted_91, [
                    createBaseVNode("button", {
                      type: "button",
                      onClick: zoomOut,
                      title: "Zoom Out",
                      class: "p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    }, [
                      createVNode(unref(ZoomOut), { class: "w-4 h-4" })
                    ]),
                    createBaseVNode("span", _hoisted_92, toDisplayString(Math.round(mapZoom.value * 100)) + "%", 1),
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
                  ], 8, _hoisted_93),
                  createBaseVNode("button", {
                    type: "button",
                    onClick: _cache[2] || (_cache[2] = ($event) => showMapModal.value = false),
                    class: "p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  }, [
                    createVNode(unref(X), { class: "w-5 h-5" })
                  ])
                ])
              ]),
              createBaseVNode("div", _hoisted_94, [
                createBaseVNode("div", {
                  class: "transition-transform duration-200 origin-center max-w-full",
                  style: normalizeStyle({ transform: `scale(${mapZoom.value})` })
                }, [
                  createBaseVNode("img", {
                    src: mapImageUrl.value,
                    alt: "2D Library Map",
                    class: "max-w-full h-auto rounded-xl shadow-md border border-slate-200 select-none object-contain"
                  }, null, 8, _hoisted_95)
                ], 4)
              ]),
              createBaseVNode("div", _hoisted_96, [
                _cache[28] || (_cache[28] = createBaseVNode("span", null, "Admin view: 2D floor layout for desk zones and spatial navigation.", -1)),
                createBaseVNode("button", {
                  type: "button",
                  onClick: _cache[3] || (_cache[3] = ($event) => showMapModal.value = false),
                  class: "px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-semibold transition-colors cursor-pointer"
                }, " Close ")
              ])
            ])
          ])) : createCommentVNode("", true)
        ]))
      ]);
    };
  }
});
export {
  _sfc_main as default
};

import { d as defineComponent, r as ref, a as computed, o as onMounted, b as createElementBlock, e as createBaseVNode, p as createCommentVNode, g as createVNode, n as normalizeClass, u as unref, R as RefreshCw, t as toDisplayString, s as withDirectives, v as vModelText, H as vModelSelect, F as Fragment, k as renderList, B as withModifiers, f as createStaticVNode, a1 as vModelRadio, i as createBlock, W as librarianAPI, j as createTextVNode, m as openBlock, _ as _export_sfc } from "./main-Cx8muXCk.js";
import { u as useSwal } from "./useSwal-pQW_XkRe.js";
import { P as Plus } from "./plus-CQbgQ1Xt.js";
import { B as BookMarked } from "./book-marked-Co6T295z.js";
import { C as CircleCheckBig } from "./circle-check-big-GOpjQJWv.js";
import { S as Smartphone } from "./smartphone-WTWnZnfR.js";
import { C as CircleAlert } from "./circle-alert-BWuP0Hxu.js";
import { S as Search } from "./search-BunM11xs.js";
import { B as BookOpen } from "./book-open-3T3ScfNb.js";
import { X } from "./x-DMrFJ2Ef.js";
import { P as Pen } from "./pen-yZGLHc7-.js";
import { T as Trash2 } from "./trash-2-C79iirpK.js";
/* empty css               */
const _hoisted_1 = { class: "p-6 space-y-6 font-outfit text-slate-700" };
const _hoisted_2 = { class: "flex justify-end items-center mb-6" };
const _hoisted_3 = { class: "flex items-center space-x-3 w-full sm:w-auto" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "grid grid-cols-2 lg:grid-cols-4 gap-4" };
const _hoisted_6 = { class: "bg-white rounded-2xl p-5 shadow-sm border border-slate-100/80 flex items-center space-x-4" };
const _hoisted_7 = { class: "p-3 bg-blue-50 border border-blue-100/50 rounded-xl text-blue-600" };
const _hoisted_8 = { class: "text-left" };
const _hoisted_9 = { class: "text-2xl font-bold text-slate-800 mt-2 leading-none" };
const _hoisted_10 = { class: "bg-white rounded-2xl p-5 shadow-sm border border-slate-100/80 flex items-center space-x-4" };
const _hoisted_11 = { class: "p-3 bg-green-50 border border-green-100/50 rounded-xl text-green-600" };
const _hoisted_12 = { class: "text-left" };
const _hoisted_13 = { class: "text-2xl font-bold text-green-600 mt-2 leading-none" };
const _hoisted_14 = { class: "bg-white rounded-2xl p-5 shadow-sm border border-slate-100/80 flex items-center space-x-4" };
const _hoisted_15 = { class: "p-3 bg-emerald-50 border border-emerald-100/50 rounded-xl text-emerald-650" };
const _hoisted_16 = { class: "text-left" };
const _hoisted_17 = { class: "text-2xl font-bold text-emerald-650 mt-2 leading-none" };
const _hoisted_18 = { class: "bg-white rounded-2xl p-5 shadow-sm border border-slate-100/80 flex items-center space-x-4" };
const _hoisted_19 = { class: "p-3 bg-amber-50 border border-amber-100/50 rounded-xl text-amber-600" };
const _hoisted_20 = { class: "text-left" };
const _hoisted_21 = { class: "text-2xl font-bold text-amber-600 mt-2 leading-none" };
const _hoisted_22 = { class: "bg-white rounded-2xl shadow-sm border border-slate-100/80 p-4" };
const _hoisted_23 = { class: "flex flex-col md:flex-row md:items-center gap-3" };
const _hoisted_24 = { class: "flex-1 relative" };
const _hoisted_25 = { class: "flex items-center gap-3" };
const _hoisted_26 = ["value"];
const _hoisted_27 = {
  key: 0,
  class: "flex flex-col items-center justify-center py-24"
};
const _hoisted_28 = {
  key: 1,
  class: "space-y-6"
};
const _hoisted_29 = { class: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" };
const _hoisted_30 = { class: "aspect-[3/4] relative overflow-hidden bg-slate-50" };
const _hoisted_31 = ["src", "alt"];
const _hoisted_32 = { class: "absolute top-3.5 right-3.5 flex flex-col items-end gap-1.5 z-10" };
const _hoisted_33 = { class: "p-4 flex-1 flex flex-col justify-between text-left" };
const _hoisted_34 = { class: "text-[9px] font-bold text-emerald-650 uppercase tracking-widest mb-1" };
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "text-xs text-slate-400 font-semibold mb-3" };
const _hoisted_37 = { class: "flex items-center justify-between pt-3 border-t border-slate-100/80" };
const _hoisted_38 = { class: "text-[10px] text-slate-450 font-bold uppercase tracking-wide flex items-center" };
const _hoisted_39 = { key: 0 };
const _hoisted_40 = { class: "text-indigo-600 font-bold ml-1.5" };
const _hoisted_41 = {
  key: 1,
  class: "text-emerald-650 flex items-center"
};
const _hoisted_42 = { class: "flex items-center space-x-1.5" };
const _hoisted_43 = ["onClick"];
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 2,
  class: "bg-white rounded-2xl shadow-sm border border-slate-100/80 py-20 text-center flex flex-col items-center justify-center"
};
const _hoisted_46 = { class: "w-16 h-16 border border-slate-100 rounded-2xl flex items-center justify-center mb-5 bg-white text-slate-400 shadow-sm" };
const _hoisted_47 = {
  key: 3,
  class: "fixed inset-0 z-[60] flex items-center justify-center p-4"
};
const _hoisted_48 = { class: "relative bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden border border-slate-100 text-left animate-in duration-200" };
const _hoisted_49 = { class: "px-6 py-5 bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white flex items-center justify-between text-left" };
const _hoisted_50 = { class: "flex items-center space-x-3" };
const _hoisted_51 = { class: "w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20" };
const _hoisted_52 = { class: "text-base font-bold text-white tracking-wide" };
const _hoisted_53 = { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" };
const _hoisted_54 = { class: "space-y-4 text-left" };
const _hoisted_55 = {
  key: 0,
  class: "mt-2.5"
};
const _hoisted_56 = { class: "space-y-4 text-left" };
const _hoisted_57 = { class: "flex items-center space-x-5 py-1.5" };
const _hoisted_58 = { class: "flex items-center space-x-2 cursor-pointer select-none text-xs font-bold text-slate-600" };
const _hoisted_59 = { class: "flex items-center space-x-2 cursor-pointer select-none text-xs font-bold text-slate-600" };
const _hoisted_60 = { key: 0 };
const _hoisted_61 = { key: 1 };
const _hoisted_62 = ["required"];
const _hoisted_63 = { key: 2 };
const _hoisted_64 = { key: 3 };
const _hoisted_65 = { class: "text-left" };
const _hoisted_66 = { class: "pt-4 flex space-x-3 border-t border-slate-100" };
const _hoisted_67 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BookInventoryPage",
  setup(__props) {
    const { showSuccess, showError, showConfirm } = useSwal();
    const books = ref([]);
    const loading = ref(false);
    const submitting = ref(false);
    const isAddModalOpen = ref(false);
    const isEditing = ref(false);
    const editingBookId = ref(null);
    const customCategory = ref("");
    const searchQuery = ref("");
    const filterType = ref("all");
    const filterCategory = ref("all");
    const newBook = ref({
      title: "",
      author: "",
      isbn: "",
      category: "",
      type: "physical",
      description: "",
      location: "",
      quantity: 1,
      cover_image: null,
      pdf_file: null,
      status: "available",
      borrowing_period: 7
    });
    const handleCoverUpload = (event) => {
      newBook.value.cover_image = event.target.files[0];
    };
    const handlePdfUpload = (event) => {
      newBook.value.pdf_file = event.target.files[0];
    };
    const submitBook = async () => {
      submitting.value = true;
      try {
        const formData = new FormData();
        const finalCategory = newBook.value.category === "Other" ? customCategory.value.trim() : newBook.value.category;
        formData.append("title", newBook.value.title);
        formData.append("author", newBook.value.author);
        formData.append("isbn", newBook.value.isbn);
        formData.append("category", finalCategory);
        formData.append("type", newBook.value.type);
        formData.append("description", newBook.value.description);
        formData.append("status", newBook.value.status);
        formData.append("borrowing_period", newBook.value.borrowing_period.toString());
        if (newBook.value.type === "physical") {
          formData.append("location", newBook.value.location);
          formData.append("quantity", (newBook.value.quantity || 1).toString());
          formData.append("copies_total", (newBook.value.quantity || 1).toString());
        }
        if (newBook.value.cover_image instanceof File) {
          formData.append("cover_image", newBook.value.cover_image);
        }
        if (newBook.value.type === "digital" && newBook.value.pdf_file instanceof File) {
          formData.append("pdf_file", newBook.value.pdf_file);
        }
        if (isEditing.value && editingBookId.value) {
          await librarianAPI.updateBook(editingBookId.value, formData);
          showSuccess("Updated!", "Book updated successfully");
        } else {
          await librarianAPI.createBook(formData);
          showSuccess("Added!", "Book added successfully");
        }
        await fetchBooks();
        isAddModalOpen.value = false;
        resetForm();
      } catch (error) {
        console.error("Error adding book:", error);
        const message = error.response?.data?.message || "Failed to save book parameters. Please try again.";
        const errors = error.response?.data?.errors;
        if (errors) {
          const errorMessages = Object.values(errors).flat().join("\n");
          showError("Save Failed", `${message}

${errorMessages}`);
        } else {
          showError("Save Failed", message);
        }
      } finally {
        submitting.value = false;
      }
    };
    const resetForm = () => {
      isEditing.value = false;
      editingBookId.value = null;
      customCategory.value = "";
      newBook.value = {
        title: "",
        author: "",
        isbn: "",
        category: "",
        type: "physical",
        description: "",
        location: "",
        quantity: 1,
        cover_image: null,
        pdf_file: null,
        status: "available",
        borrowing_period: 7
      };
    };
    const handleEdit = (book) => {
      isEditing.value = true;
      editingBookId.value = book.id;
      const standardCategories = ["Accounting", "Audit", "Taxation", "Law", "Finance", "Management", "Economics"];
      const isStandard = standardCategories.includes(book.category);
      customCategory.value = isStandard ? "" : book.category || "";
      newBook.value = {
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        category: isStandard ? book.category : "Other",
        type: book.type,
        description: book.description,
        location: book.location || "",
        quantity: book.copies_total || 1,
        cover_image: null,
        pdf_file: null,
        status: book.availability,
        borrowing_period: book.borrowing_period || 7
      };
      isAddModalOpen.value = true;
    };
    const handleDelete = async (id) => {
      const confirmed = await showConfirm("Are you sure?", "This book will be permanently removed from inventory.");
      if (confirmed) {
        try {
          await librarianAPI.deleteBook(id);
          showSuccess("Deleted!", "Book removed successfully");
          fetchBooks();
        } catch (error) {
          showError("Delete Failed", "Could not delete the book. Please try again.");
        }
      }
    };
    const fetchBooks = async () => {
      loading.value = true;
      try {
        const data = await librarianAPI.getBooks();
        books.value = data;
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        loading.value = false;
      }
    };
    const bookStats = computed(() => {
      return {
        total: books.value.length,
        available: books.value.filter((b) => b.availability === "available").length,
        digital: books.value.filter((b) => b.type === "digital").length,
        reserved: books.value.filter((b) => b.availability === "reserved").length
      };
    });
    const categories = computed(() => {
      const cats = new Set(books.value.map((b) => b.category));
      return Array.from(cats).filter(Boolean).sort();
    });
    const filteredBooks = computed(() => {
      return books.value.filter((book) => {
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.value.toLowerCase()) || book.isbn?.toLowerCase().includes(searchQuery.value.toLowerCase());
        const matchesType = filterType.value === "all" || book.type === filterType.value;
        const matchesCategory = filterCategory.value === "all" || book.category === filterCategory.value;
        return matchesSearch && matchesType && matchesCategory;
      });
    });
    onMounted(() => {
      fetchBooks();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("button", {
              onClick: fetchBooks,
              disabled: loading.value,
              class: "flex-1 sm:flex-none px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 text-xs font-bold text-slate-600 shadow-sm cursor-pointer"
            }, [
              createVNode(unref(RefreshCw), {
                class: normalizeClass(["w-3.5 h-3.5", loading.value ? "animate-spin" : ""])
              }, null, 8, ["class"]),
              createBaseVNode("span", null, toDisplayString(loading.value ? "Refreshing..." : "Refresh"), 1)
            ], 8, _hoisted_4),
            createBaseVNode("button", {
              onClick: _cache[0] || (_cache[0] = ($event) => {
                isEditing.value = false;
                resetForm();
                isAddModalOpen.value = true;
              }),
              class: "flex-1 sm:flex-none px-4 py-2.5 bg-emerald-600 border border-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all flex items-center justify-center space-x-2 text-xs font-bold shadow-sm cursor-pointer"
            }, [
              createVNode(unref(Plus), { class: "w-4 h-4" }),
              _cache[18] || (_cache[18] = createBaseVNode("span", null, "Add Book", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              createVNode(unref(BookMarked), { class: "w-5 h-5" })
            ]),
            createBaseVNode("div", _hoisted_8, [
              _cache[19] || (_cache[19] = createBaseVNode("p", { class: "text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none" }, "Total Books", -1)),
              createBaseVNode("h3", _hoisted_9, toDisplayString(bookStats.value.total), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_10, [
            createBaseVNode("div", _hoisted_11, [
              createVNode(unref(CircleCheckBig), { class: "w-5 h-5" })
            ]),
            createBaseVNode("div", _hoisted_12, [
              _cache[20] || (_cache[20] = createBaseVNode("p", { class: "text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none" }, "Available", -1)),
              createBaseVNode("h3", _hoisted_13, toDisplayString(bookStats.value.available), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_14, [
            createBaseVNode("div", _hoisted_15, [
              createVNode(unref(Smartphone), { class: "w-5 h-5" })
            ]),
            createBaseVNode("div", _hoisted_16, [
              _cache[21] || (_cache[21] = createBaseVNode("p", { class: "text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none" }, "Digital Access", -1)),
              createBaseVNode("h3", _hoisted_17, toDisplayString(bookStats.value.digital), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_18, [
            createBaseVNode("div", _hoisted_19, [
              createVNode(unref(CircleAlert), { class: "w-5 h-5" })
            ]),
            createBaseVNode("div", _hoisted_20, [
              _cache[22] || (_cache[22] = createBaseVNode("p", { class: "text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none" }, "Reserved", -1)),
              createBaseVNode("h3", _hoisted_21, toDisplayString(bookStats.value.reserved), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_22, [
          createBaseVNode("div", _hoisted_23, [
            createBaseVNode("div", _hoisted_24, [
              createVNode(unref(Search), { class: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" }),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => searchQuery.value = $event),
                type: "text",
                placeholder: "Search by title, author, or ISBN number...",
                class: "w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 focus:border-slate-300 focus:bg-white rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all outline-none"
              }, null, 512), [
                [vModelText, searchQuery.value]
              ])
            ]),
            createBaseVNode("div", _hoisted_25, [
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterType.value = $event),
                class: "px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-slate-100 cursor-pointer transition-all outline-none"
              }, [..._cache[23] || (_cache[23] = [
                createBaseVNode("option", { value: "all" }, "All Formats", -1),
                createBaseVNode("option", { value: "physical" }, "Physical Book", -1),
                createBaseVNode("option", { value: "digital" }, "Digital PDF", -1)
              ])], 512), [
                [vModelSelect, filterType.value]
              ]),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filterCategory.value = $event),
                class: "px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-slate-100 cursor-pointer transition-all outline-none"
              }, [
                _cache[24] || (_cache[24] = createBaseVNode("option", { value: "all" }, "All Categories", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(categories.value, (cat) => {
                  return openBlock(), createElementBlock("option", {
                    key: cat,
                    value: cat
                  }, toDisplayString(cat), 9, _hoisted_26);
                }), 128))
              ], 512), [
                [vModelSelect, filterCategory.value]
              ])
            ])
          ])
        ]),
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_27, [
          createVNode(unref(RefreshCw), { class: "w-8 h-8 text-emerald-600 animate-spin mb-3" }),
          _cache[25] || (_cache[25] = createBaseVNode("p", { class: "text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none" }, "Loading publications...", -1))
        ])) : filteredBooks.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_28, [
          createBaseVNode("div", _hoisted_29, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(filteredBooks.value, (book) => {
              return openBlock(), createElementBlock("div", {
                key: book.id,
                class: "bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-md hover:translate-y-[-1px] transition-all flex flex-col justify-between"
              }, [
                createBaseVNode("div", _hoisted_30, [
                  createBaseVNode("img", {
                    src: book.cover_url,
                    alt: book.title,
                    class: "w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  }, null, 8, _hoisted_31),
                  createBaseVNode("div", _hoisted_32, [
                    createBaseVNode("span", {
                      class: normalizeClass([
                        "px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wider border shadow-sm",
                        book.type === "digital" ? "bg-emerald-600 border-emerald-600 text-white" : "bg-indigo-600 border-indigo-700 text-white"
                      ])
                    }, toDisplayString(book.type), 3),
                    createBaseVNode("span", {
                      class: normalizeClass([
                        "px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wider border shadow-sm",
                        book.availability === "available" ? "bg-green-500 border-green-600 text-white" : "bg-red-500 border-red-600 text-white"
                      ])
                    }, toDisplayString(book.availability), 3)
                  ])
                ]),
                createBaseVNode("div", _hoisted_33, [
                  createBaseVNode("div", null, [
                    createBaseVNode("p", _hoisted_34, toDisplayString(book.category), 1),
                    createBaseVNode("h3", {
                      class: "font-bold text-slate-800 text-sm line-clamp-1 mb-0.5",
                      title: book.title
                    }, toDisplayString(book.title), 9, _hoisted_35),
                    createBaseVNode("p", _hoisted_36, toDisplayString(book.author), 1)
                  ]),
                  createBaseVNode("div", _hoisted_37, [
                    createBaseVNode("div", _hoisted_38, [
                      book.type === "physical" ? (openBlock(), createElementBlock("span", _hoisted_39, [
                        createTextVNode(" Loc: " + toDisplayString(book.location || "N/A") + " ", 1),
                        createBaseVNode("span", _hoisted_40, "(" + toDisplayString(book.copies_available ?? book.available_copies ?? 1) + "/" + toDisplayString(book.copies_total ?? 1) + " copies)", 1)
                      ])) : (openBlock(), createElementBlock("span", _hoisted_41, "Digital PDF"))
                    ]),
                    createBaseVNode("div", _hoisted_42, [
                      createBaseVNode("button", {
                        onClick: ($event) => handleEdit(book),
                        class: "p-1.5 text-slate-400 hover:text-slate-655 hover:bg-slate-50 border border-transparent hover:border-slate-100 rounded-xl transition-all cursor-pointer",
                        title: "Edit Book"
                      }, [
                        createVNode(unref(Pen), { class: "w-3.5 h-3.5" })
                      ], 8, _hoisted_43),
                      createBaseVNode("button", {
                        onClick: ($event) => handleDelete(book.id),
                        class: "p-1.5 text-rose-500 hover:text-rose-655 hover:bg-rose-50 border border-transparent hover:border-rose-100 rounded-xl transition-all cursor-pointer",
                        title: "Remove Book"
                      }, [
                        createVNode(unref(Trash2), { class: "w-3.5 h-3.5" })
                      ], 8, _hoisted_44)
                    ])
                  ])
                ])
              ]);
            }), 128))
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_45, [
          createBaseVNode("div", _hoisted_46, [
            createVNode(unref(BookMarked), { class: "w-6 h-6 text-slate-350" })
          ]),
          _cache[26] || (_cache[26] = createBaseVNode("h3", { class: "text-sm font-bold text-slate-800 uppercase tracking-wider mb-1" }, "No Books Found", -1)),
          _cache[27] || (_cache[27] = createBaseVNode("p", { class: "text-xs text-slate-400 font-semibold max-w-xs leading-relaxed" }, "Try adjusting your search query, format type filter, or category search parameters.", -1))
        ])),
        isAddModalOpen.value ? (openBlock(), createElementBlock("div", _hoisted_47, [
          createBaseVNode("div", {
            class: "absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-fade-in",
            onClick: _cache[4] || (_cache[4] = ($event) => isAddModalOpen.value = false)
          }),
          createBaseVNode("div", _hoisted_48, [
            createBaseVNode("div", _hoisted_49, [
              createBaseVNode("div", _hoisted_50, [
                createBaseVNode("div", _hoisted_51, [
                  createVNode(unref(BookOpen), { class: "w-5 h-5 text-white" })
                ]),
                createBaseVNode("div", null, [
                  createBaseVNode("h3", _hoisted_52, toDisplayString(isEditing.value ? "Edit Book Details" : "Add New Book"), 1),
                  _cache[28] || (_cache[28] = createBaseVNode("p", { class: "text-[11px] text-emerald-100/80 font-medium" }, "Provide the inventory parameters for this publication.", -1))
                ])
              ]),
              createBaseVNode("button", {
                onClick: _cache[5] || (_cache[5] = ($event) => isAddModalOpen.value = false),
                class: "p-2 hover:bg-white/10 rounded-xl transition-colors cursor-pointer text-white/80 hover:text-white"
              }, [
                createVNode(unref(X), { class: "w-5 h-5" })
              ])
            ]),
            createBaseVNode("form", {
              onSubmit: withModifiers(submitBook, ["prevent"]),
              class: "p-6 space-y-4 max-h-[70vh] overflow-y-auto"
            }, [
              createBaseVNode("div", _hoisted_53, [
                createBaseVNode("div", _hoisted_54, [
                  createBaseVNode("div", null, [
                    _cache[29] || (_cache[29] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Book Title *", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => newBook.value.title = $event),
                      type: "text",
                      required: "",
                      placeholder: "e.g., Financial Audit Essentials",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [vModelText, newBook.value.title]
                    ])
                  ]),
                  createBaseVNode("div", null, [
                    _cache[30] || (_cache[30] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Author Name *", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => newBook.value.author = $event),
                      type: "text",
                      required: "",
                      placeholder: "e.g., Dr. John Doe",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [vModelText, newBook.value.author]
                    ])
                  ]),
                  createBaseVNode("div", null, [
                    _cache[31] || (_cache[31] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "ISBN Number *", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => newBook.value.isbn = $event),
                      type: "text",
                      required: "",
                      placeholder: "e.g., 978-3-16-148410-0",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [vModelText, newBook.value.isbn]
                    ])
                  ]),
                  createBaseVNode("div", null, [
                    _cache[34] || (_cache[34] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Category *", -1)),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => newBook.value.category = $event),
                      required: "",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none cursor-pointer"
                    }, [..._cache[32] || (_cache[32] = [
                      createStaticVNode('<option value="" disabled data-v-6f01ca14>Select Category</option><option value="Accounting" data-v-6f01ca14>Accounting</option><option value="Audit" data-v-6f01ca14>Audit</option><option value="Taxation" data-v-6f01ca14>Taxation</option><option value="Law" data-v-6f01ca14>Law</option><option value="Finance" data-v-6f01ca14>Finance</option><option value="Management" data-v-6f01ca14>Management</option><option value="Economics" data-v-6f01ca14>Economics</option><option value="Other" data-v-6f01ca14>Other</option>', 9)
                    ])], 512), [
                      [vModelSelect, newBook.value.category]
                    ]),
                    newBook.value.category === "Other" ? (openBlock(), createElementBlock("div", _hoisted_55, [
                      _cache[33] || (_cache[33] = createBaseVNode("label", { class: "block text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-1.5" }, "Enter Category Name *", -1)),
                      withDirectives(createBaseVNode("input", {
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => customCategory.value = $event),
                        type: "text",
                        required: "",
                        placeholder: "e.g. Computer Science, General Knowledge",
                        class: "w-full px-4 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                      }, null, 512), [
                        [vModelText, customCategory.value]
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                createBaseVNode("div", _hoisted_56, [
                  createBaseVNode("div", null, [
                    _cache[37] || (_cache[37] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5" }, "Format Type *", -1)),
                    createBaseVNode("div", _hoisted_57, [
                      createBaseVNode("label", _hoisted_58, [
                        withDirectives(createBaseVNode("input", {
                          type: "radio",
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => newBook.value.type = $event),
                          value: "physical",
                          class: "w-4 h-4 text-emerald-650 focus:ring-emerald-500/20 border-slate-200 rounded-full"
                        }, null, 512), [
                          [vModelRadio, newBook.value.type]
                        ]),
                        _cache[35] || (_cache[35] = createBaseVNode("span", null, "Physical", -1))
                      ]),
                      createBaseVNode("label", _hoisted_59, [
                        withDirectives(createBaseVNode("input", {
                          type: "radio",
                          "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => newBook.value.type = $event),
                          value: "digital",
                          class: "w-4 h-4 text-emerald-650 focus:ring-emerald-500/20 border-slate-200 rounded-full"
                        }, null, 512), [
                          [vModelRadio, newBook.value.type]
                        ]),
                        _cache[36] || (_cache[36] = createBaseVNode("span", null, "Digital PDF", -1))
                      ])
                    ])
                  ]),
                  newBook.value.type === "physical" ? (openBlock(), createElementBlock("div", _hoisted_60, [
                    _cache[38] || (_cache[38] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Shelf Location", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => newBook.value.location = $event),
                      type: "text",
                      placeholder: "e.g. Row A, Shelf 3",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [vModelText, newBook.value.location]
                    ])
                  ])) : createCommentVNode("", true),
                  newBook.value.type === "digital" ? (openBlock(), createElementBlock("div", _hoisted_61, [
                    _cache[39] || (_cache[39] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "PDF File *", -1)),
                    createBaseVNode("input", {
                      type: "file",
                      onChange: handlePdfUpload,
                      accept: ".pdf",
                      required: !isEditing.value,
                      class: "w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3.5 file:rounded-xl file:border file:border-slate-200 file:text-[10px] file:font-bold file:uppercase file:tracking-wider file:bg-white file:text-slate-600 hover:file:bg-slate-50 transition-all cursor-pointer file:cursor-pointer"
                    }, null, 40, _hoisted_62)
                  ])) : createCommentVNode("", true),
                  createBaseVNode("div", null, [
                    _cache[40] || (_cache[40] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Cover Image", -1)),
                    createBaseVNode("input", {
                      type: "file",
                      onChange: handleCoverUpload,
                      accept: "image/*",
                      class: "w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3.5 file:rounded-xl file:border file:border-slate-200 file:text-[10px] file:font-bold file:uppercase file:tracking-wider file:bg-white file:text-slate-600 hover:file:bg-slate-50 transition-all cursor-pointer file:cursor-pointer"
                    }, null, 32)
                  ]),
                  newBook.value.type === "physical" ? (openBlock(), createElementBlock("div", _hoisted_63, [
                    _cache[41] || (_cache[41] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Total Copies / Quantity *", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => newBook.value.quantity = $event),
                      type: "number",
                      min: "1",
                      placeholder: "e.g. 1, 2, 5",
                      required: "",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [
                        vModelText,
                        newBook.value.quantity,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ])) : createCommentVNode("", true),
                  newBook.value.type === "physical" ? (openBlock(), createElementBlock("div", _hoisted_64, [
                    _cache[42] || (_cache[42] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Borrowing Period (Days)", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => newBook.value.borrowing_period = $event),
                      type: "number",
                      min: "1",
                      class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none"
                    }, null, 512), [
                      [
                        vModelText,
                        newBook.value.borrowing_period,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              createBaseVNode("div", _hoisted_65, [
                _cache[43] || (_cache[43] = createBaseVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5" }, "Summary / Description *", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => newBook.value.description = $event),
                  rows: "3",
                  required: "",
                  placeholder: "Describe the topics, summary, or content of the publication...",
                  class: "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100/50 focus:border-slate-300 focus:bg-white transition-all outline-none resize-none"
                }, null, 512), [
                  [vModelText, newBook.value.description]
                ])
              ]),
              createBaseVNode("div", _hoisted_66, [
                createBaseVNode("button", {
                  type: "button",
                  onClick: _cache[17] || (_cache[17] = ($event) => isAddModalOpen.value = false),
                  class: "flex-1 px-4 py-2.5 text-xs text-slate-550 font-bold bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all cursor-pointer"
                }, " Cancel "),
                createBaseVNode("button", {
                  type: "submit",
                  disabled: submitting.value,
                  class: "flex-1 px-4 py-2.5 bg-emerald-600 border border-emerald-600 hover:bg-emerald-750 text-white text-xs font-bold rounded-xl transition-all shadow-sm active:scale-98 disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-1.5"
                }, [
                  submitting.value ? (openBlock(), createBlock(unref(RefreshCw), {
                    key: 0,
                    class: "w-3.5 h-3.5 animate-spin"
                  })) : createCommentVNode("", true),
                  createBaseVNode("span", null, toDisplayString(submitting.value ? isEditing.value ? "Updating..." : "Adding..." : isEditing.value ? "Update Book" : "Add Book"), 1)
                ], 8, _hoisted_67)
              ])
            ], 32)
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const BookInventoryPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6f01ca14"]]);
export {
  BookInventoryPage as default
};

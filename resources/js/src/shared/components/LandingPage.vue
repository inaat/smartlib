<template>
  <div class="min-h-screen bg-white text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
    <!-- Floating Glass Pill Header -->
    <header
      :class="[
        'fixed left-0 right-0 z-50 transition-all duration-300 flex justify-center px-4',
        hasScrolled ? 'top-3 sm:top-4' : 'top-0'
      ]"
    >
      <div
        :class="[
          'w-full transition-all duration-300 flex items-center justify-between',
          hasScrolled
            ? 'max-w-6xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-lg shadow-slate-900/5 rounded-full px-5 sm:px-6 py-2.5'
            : 'max-w-7xl bg-transparent px-4 sm:px-6 py-4 sm:py-5'
        ]"
      >
        <!-- Brand Logo -->
        <router-link to="/" class="flex items-center gap-2.5 group shrink-0" aria-label="SmartLib Home">
          <img
            :src="appLogo || smartlibLogo"
            :alt="appName"
            class="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </router-link>

        <!-- Desktop Navigation -->
        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-7">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            {{ link.label }}
          </a>
        </nav>

        <!-- Header Actions -->
        <div class="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#download-app"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/70 transition-all"
          >
            <Smartphone class="h-3.5 w-3.5 text-blue-600" />
            <span>Get App</span>
          </a>

          <router-link
            to="/login"
            class="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/20 hover:shadow-md hover:shadow-blue-600/25 active:scale-[0.98] transition-all"
          >
            <span>Sign In</span>
            <ChevronRight class="h-3.5 w-3.5" />
          </router-link>

          <button
            type="button"
            @click="mobileMenuOpen = !mobileMenuOpen"
            :aria-expanded="mobileMenuOpen"
            aria-label="Toggle navigation menu"
            class="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Menu v-if="!mobileMenuOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <transition name="slide-fade">
        <div
          v-if="mobileMenuOpen"
          class="absolute top-16 sm:top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl p-5 lg:hidden flex flex-col gap-1"
        >
          <a
            v-for="link in navLinks"
            :key="link.href"
            @click="mobileMenuOpen = false"
            :href="link.href"
            class="text-xs font-semibold text-slate-700 hover:text-blue-600 py-2.5 px-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            {{ link.label }}
          </a>
          <div class="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <a
              @click="mobileMenuOpen = false"
              href="#download-app"
              class="text-center py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
            >
              Download APK
            </a>
            <router-link
              to="/login"
              @click="mobileMenuOpen = false"
              class="text-center py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
            >
              Sign In
            </router-link>
          </div>
        </div>
      </transition>
    </header>

    <main>
      <!-- 1. Hero Section -->
      <section class="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/25 to-white">
        <!-- Subtle Architectural Grid Backdrop -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
        ></div>

        <div class="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <!-- Hero Left Column -->
            <div class="lg:col-span-6 flex flex-col items-start text-left">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-white border border-blue-200/80 text-blue-700 shadow-xs mb-6">
                <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>SmartLib Web Portal &amp; Android App</span>
              </div>

              <h1 class="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-slate-900 mb-5">
                Smart Library.
                <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 mt-1">
                  Smarter Learning.
                </span>
              </h1>

              <p class="text-sm sm:text-base text-slate-600 mb-8 max-w-xl leading-relaxed font-normal">
                SmartLib helps students discover nearby libraries, book study seats on live floor maps, scan desk QR codes to check in, read physical &amp; digital books, and learn faster with SmartLib AI across Web and Mobile.
              </p>

              <!-- Primary CTAs -->
              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-9">
                <router-link
                  to="/login"
                  class="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>Sign In</span>
                  <ArrowRight class="h-4 w-4" />
                </router-link>

                <a
                  href="#download-app"
                  class="px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs hover:border-slate-300 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Download class="h-4 w-4 text-blue-600" />
                  <span>Download Mobile App</span>
                </a>
              </div>

              <!-- Micro Metrics Strip -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-200/80 w-full">
                <div>
                  <p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">12,500+</p>
                  <p class="text-[11px] font-medium text-slate-500 mt-0.5">Active Students</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">24+</p>
                  <p class="text-[11px] font-medium text-slate-500 mt-0.5">Partner Libraries</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">45,000+</p>
                  <p class="text-[11px] font-medium text-slate-500 mt-0.5">Seat Bookings</p>
                </div>
                <div>
                  <p class="text-xl sm:text-2xl font-bold text-blue-600 tracking-tight">99.4%</p>
                  <p class="text-[11px] font-medium text-slate-500 mt-0.5">QR Check-In</p>
                </div>
              </div>
            </div>

            <!-- Hero Right Column: Original Clean Web & Mobile Showcase -->
            <div class="lg:col-span-6 relative flex justify-center items-center">
              <div aria-hidden="true" class="absolute -inset-6 bg-gradient-to-tr from-blue-500/15 via-cyan-400/10 to-indigo-500/15 rounded-full blur-3xl opacity-80"></div>

              <div class="relative w-full max-w-lg lg:max-w-xl">
                <div class="bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 rounded-3xl p-3 sm:p-4 overflow-hidden group">
                  <img
                    :src="heroMobileImg"
                    alt="SmartLib Dashboard & Mobile Seat Booking Showcase"
                    fetchpriority="high"
                    class="w-full h-auto rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Problem & Solution Section (Switchable between Students and Librarians) -->
      <section id="problem-solution" class="py-16 sm:py-24 bg-slate-50/70 border-y border-slate-200/80">
        <div class="max-w-7xl mx-auto px-5 sm:px-6">
          <div class="max-w-3xl mx-auto text-center mb-10">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-50 border border-rose-200/80 text-rose-600 mb-3">
              <AlertTriangle class="h-3.5 w-3.5" />
              <span>Problems &amp; Solutions</span>
            </span>
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              Common Library Problems &amp; How SmartLib Fixes Them
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Switch between Students and Librarians to see each problem one by one and how SmartLib solves it simply.
            </p>
          </div>

          <!-- For Students / For Librarians Switch Button -->
          <div class="flex justify-center mb-10">
            <div
              role="tablist"
              aria-label="Select role to view problems and solutions"
              class="inline-flex bg-white border border-slate-200 p-1.5 rounded-2xl shadow-xs gap-1.5"
            >
              <button
                type="button"
                role="tab"
                :aria-selected="activePersona === 'students'"
                @click="activePersona = 'students'"
                :class="[
                  'px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer',
                  activePersona === 'students'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                ]"
              >
                <GraduationCap class="h-4 w-4" />
                <span>For Students</span>
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="activePersona === 'librarians'"
                @click="activePersona = 'librarians'"
                :class="[
                  'px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer',
                  activePersona === 'librarians'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                ]"
              >
                <Briefcase class="h-4 w-4" />
                <span>For Librarians</span>
              </button>
            </div>
          </div>

          <transition name="fade-slide" mode="out-in">
            <div
              :key="activeProblemGroup.key"
              class="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-xs"
            >
              <!-- Group Header -->
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-100 text-left">
                <div class="flex items-center gap-3">
                  <div
                    :class="[
                      'h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 border',
                      activeProblemGroup.key === 'students'
                        ? 'bg-blue-50 border-blue-200 text-blue-600'
                        : 'bg-slate-900 border-slate-800 text-white'
                    ]"
                  >
                    <component :is="activeProblemGroup.icon" class="h-5 w-5" />
                  </div>
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {{ activeProblemGroup.eyebrow }}
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900">
                      {{ activeProblemGroup.title }}
                    </h3>
                  </div>
                </div>
                <p class="text-xs text-slate-500 max-w-md">
                  {{ activeProblemGroup.subtitle }}
                </p>
              </div>

              <!-- Two-Column Flow: All Problems One by One -> All Solutions One by One -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <!-- Left Column: Problems One by One -->
                <div class="bg-rose-50/45 border border-rose-200/70 rounded-2xl p-5 sm:p-6 text-left flex flex-col">
                  <div class="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-rose-200/60">
                    <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700">
                      <span class="h-2 w-2 rounded-full bg-rose-500"></span>
                      {{ activeProblemGroup.problemHeading }}
                    </span>
                    <span class="text-[10px] font-semibold text-rose-600 bg-white px-2.5 py-0.5 rounded-full border border-rose-200">
                      Before SmartLib
                    </span>
                  </div>

                  <ol class="space-y-3.5 flex-1">
                    <li
                      v-for="item in activeProblemGroup.items"
                      :key="`${item.id}-problem`"
                      class="bg-white border border-rose-100 rounded-xl p-4 shadow-2xs flex items-start gap-3.5"
                    >
                      <span class="h-7 w-7 rounded-lg bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {{ item.issueCode }}
                      </span>
                      <div class="min-w-0">
                        <h4 class="text-sm font-bold text-slate-900 leading-snug">
                          {{ item.issueTitle }}
                        </h4>
                        <p class="text-xs text-slate-600 leading-relaxed mt-1">
                          {{ item.issueDescription }}
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>

                <!-- Right Column: Matching SmartLib Solutions One by One -->
                <div class="bg-emerald-50/40 border border-emerald-200/70 rounded-2xl p-5 sm:p-6 text-left flex flex-col">
                  <div class="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-emerald-200/60">
                    <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <CheckCircle2 class="h-4 w-4 text-emerald-600" />
                      {{ activeProblemGroup.solutionHeading }}
                    </span>
                    <span class="text-[10px] font-semibold text-emerald-700 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                      With SmartLib
                    </span>
                  </div>

                  <ol class="space-y-3.5 flex-1">
                    <li
                      v-for="item in activeProblemGroup.items"
                      :key="`${item.id}-solution`"
                      class="bg-white border border-emerald-100 rounded-xl p-4 shadow-2xs flex items-start gap-3.5"
                    >
                      <span class="h-7 w-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {{ item.issueCode }}
                      </span>
                      <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <h4 class="text-sm font-bold text-slate-900 leading-snug">
                            {{ item.solutionTitle }}
                          </h4>
                          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            {{ item.impactBadge }}
                          </span>
                        </div>
                        <p class="text-xs text-slate-600 leading-relaxed mt-1">
                          {{ item.solutionDescription }}
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </section>

      <!-- 3. Interactive Feature Showcase -->
      <section id="features" class="py-16 sm:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-5 sm:px-6">
          <div class="text-center max-w-3xl mx-auto mb-14">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3">
              <Sparkles class="h-3.5 w-3.5" />
              <span>Platform Capabilities</span>
            </span>
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              Every Library Workflow, Intelligently Connected
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Explore each module interactively below — from live seat selection and QR check-in rules to digital books, waitlist queues, and study analytics.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <!-- Feature Selector Tabs -->
            <div class="lg:col-span-4 flex flex-col gap-2.5">
              <button
                v-for="(feature, idx) in featuresList"
                :key="feature.tabTitle"
                type="button"
                @click="activeFeature = idx"
                :class="[
                  'w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 relative overflow-hidden cursor-pointer',
                  activeFeature === idx
                    ? 'bg-blue-50/50 border-blue-300 shadow-sm'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/60'
                ]"
              >
                <div
                  :class="[
                    'absolute left-0 top-0 bottom-0 w-1 transition-all',
                    activeFeature === idx ? 'bg-blue-600' : 'bg-transparent'
                  ]"
                ></div>

                <div
                  :class="[
                    'h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors',
                    activeFeature === idx
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  ]"
                >
                  <component :is="feature.tabIcon" class="h-4.5 w-4.5" />
                </div>

                <div class="min-w-0 flex-1">
                  <span
                    :class="[
                      'text-xs sm:text-[13px] font-bold block',
                      activeFeature === idx ? 'text-blue-700' : 'text-slate-800'
                    ]"
                  >
                    {{ feature.tabTitle }}
                  </span>
                  <span class="text-[11px] text-slate-500 block truncate mt-0.5">
                    {{ feature.summary }}
                  </span>
                </div>
              </button>
            </div>

            <!-- Interactive Feature Spotlight Card -->
            <div class="lg:col-span-8 flex">
              <div class="w-full bg-white border border-slate-200 shadow-xl shadow-slate-900/5 rounded-3xl overflow-hidden flex flex-col justify-between">
                <transition name="fade-slide" mode="out-in">
                  <div :key="activeFeature" class="grid grid-cols-1 md:grid-cols-12 h-full">
                    <!-- Feature Description -->
                    <div class="md:col-span-7 p-7 sm:p-9 flex flex-col justify-center text-left">
                      <div class="inline-flex items-center gap-2 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit mb-4">
                        <component :is="featuresList[activeFeature].tabIcon" class="h-3.5 w-3.5" />
                        <span>{{ featuresList[activeFeature].tabTitle }}</span>
                      </div>

                      <h3 class="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug">
                        {{ featuresList[activeFeature].title }}
                      </h3>

                      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                        {{ featuresList[activeFeature].description }}
                      </p>

                      <ul class="space-y-3">
                        <li
                          v-for="bullet in featuresList[activeFeature].bullets"
                          :key="bullet"
                          class="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700"
                        >
                          <div class="h-5 w-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                            <Check class="h-3 w-3" />
                          </div>
                          <span>{{ bullet }}</span>
                        </li>
                      </ul>
                    </div>

                    <!-- Interactive Live Sandbox Widget -->
                    <div class="md:col-span-5 bg-gradient-to-br from-slate-50 to-blue-50/40 border-t md:border-t-0 md:border-l border-slate-200 flex items-center justify-center p-6 min-h-[300px]">
                      <!-- Sandbox 0: Seat Booking -->
                      <div v-if="activeFeature === 0" class="w-full max-w-[270px]">
                        <p class="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center mb-3">
                          Interactive Floor Preview • Tap a Desk
                        </p>
                        <div class="grid grid-cols-4 gap-2">
                          <button
                            v-for="seat in mockSeats"
                            :key="seat.id"
                            type="button"
                            @click="toggleMockSeat(seat.id)"
                            :disabled="seat.status === 'booked'"
                            :class="[
                              'aspect-square rounded-xl border flex flex-col items-center justify-center text-xs font-bold transition-all relative',
                              seat.status === 'booked'
                                ? 'bg-slate-200/80 border-slate-300 text-slate-400 cursor-not-allowed'
                                : seat.status === 'selected'
                                  ? 'bg-blue-600 border-blue-600 text-white scale-105 shadow-md cursor-pointer'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer'
                            ]"
                          >
                            <span>{{ seat.label }}</span>
                            <span class="text-[8px] font-medium opacity-80">
                              {{ seat.status === 'booked' ? 'Full' : seat.status === 'selected' ? 'Yours' : 'Free' }}
                            </span>
                          </button>
                        </div>
                        <div class="bg-white border border-slate-200 rounded-xl p-2.5 text-center mt-4 shadow-2xs">
                          <p class="text-xs font-semibold text-slate-700">
                            {{ selectedSeatLabel ? `Desk ${selectedSeatLabel} ready to reserve` : 'Select an available seat' }}
                          </p>
                        </div>
                      </div>

                      <!-- Sandbox 1: QR Check-In -->
                      <div v-else-if="activeFeature === 1" class="w-full max-w-[240px] bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
                        <div class="h-32 w-32 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center p-2 relative overflow-hidden">
                          <QrCode class="h-24 w-24 text-slate-800" />
                          <div class="absolute left-0 right-0 h-0.5 bg-blue-600 animate-scan shadow-md shadow-blue-500/70"></div>
                        </div>
                        <span class="mt-3 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          {{ maxCheckinTimeMinutes }}m Check-In Guard
                        </span>
                        <p class="text-xs font-bold text-slate-900 mt-2">Desk #C-1 QR Verified</p>
                        <p class="text-[11px] text-slate-500 mt-1">Scan upon arrival to lock your session.</p>
                      </div>

                      <!-- Sandbox 2: Book Catalog -->
                      <div v-else-if="activeFeature === 2" class="w-full max-w-[270px] bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm text-left">
                        <div class="relative mb-3">
                          <input
                            v-model="mockSearchQuery"
                            type="text"
                            aria-label="Search sample library catalog"
                            placeholder="Search CA or academic books..."
                            class="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
                          />
                          <Search class="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                        </div>
                        <div class="space-y-2 max-h-[175px] overflow-y-auto pr-1">
                          <div
                            v-for="book in filteredMockBooks"
                            :key="book.title"
                            class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                          >
                            <div class="min-w-0">
                              <h4 class="text-xs font-semibold text-slate-800 truncate">{{ book.title }}</h4>
                              <p class="text-[10px] text-slate-500 mt-0.5">{{ book.author }}</p>
                            </div>
                            <span class="text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md shrink-0">
                              {{ book.copies }} left
                            </span>
                          </div>
                        </div>
                      </div>

                      <!-- Sandbox 3: Smart Queue -->
                      <div v-else-if="activeFeature === 3" class="w-full max-w-[260px] bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-left space-y-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                            Waitlist Active
                          </span>
                          <Bell class="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p class="text-xs font-bold text-slate-900">Position #1 in Queue</p>
                          <p class="text-[11px] text-slate-500 mt-0.5">Silent Study Hall • Zone A</p>
                        </div>
                        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                          <p class="text-[11px] font-bold text-emerald-800">Desk A-04 Just Opened!</p>
                          <p class="text-[10px] text-emerald-700 mt-0.5">
                            Held for {{ queueHoldMinutes }} minutes. Check in via app.
                          </p>
                        </div>
                      </div>

                      <!-- Sandbox 4: Study Analytics -->
                      <div v-else-if="activeFeature === 4" class="w-full max-w-[265px] bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-left">
                        <div class="flex justify-between items-center mb-3">
                          <h4 class="text-xs font-bold text-slate-800">Weekly Study Trend</h4>
                          <span class="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            94% Focus
                          </span>
                        </div>
                        <div class="flex items-end justify-between h-24 pt-3 border-b border-slate-100 px-1.5">
                          <div v-for="bar in weeklyStudyBars" :key="bar.day" class="flex flex-col items-center w-6">
                            <div
                              :class="[
                                'w-2.5 rounded-t-sm transition-all duration-300',
                                bar.highlight ? 'bg-blue-600' : 'bg-slate-200'
                              ]"
                              :style="{ height: bar.height }"
                            ></div>
                            <span class="text-[9px] font-semibold mt-1.5" :class="bar.highlight ? 'text-blue-600' : 'text-slate-400'">
                              {{ bar.day }}
                            </span>
                          </div>
                        </div>
                        <div class="flex justify-between items-center mt-3">
                          <span class="text-[10px] text-slate-500">Monthly Target</span>
                          <span class="text-xs font-bold text-slate-800">21.3 / 110 hrs</span>
                        </div>
                      </div>

                      <!-- Sandbox 5: Events & Rewards -->
                      <div v-else class="w-full max-w-[270px] space-y-2.5 text-left">
                        <div
                          v-for="ev in mockEvents"
                          :key="ev.title"
                          class="bg-white border border-slate-200 rounded-xl p-3 shadow-2xs flex items-center justify-between gap-2"
                        >
                          <div class="min-w-0">
                            <span class="text-[9px] font-bold text-blue-700 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                              {{ ev.category }}
                            </span>
                            <h4 class="text-xs font-bold text-slate-900 mt-1.5 truncate">{{ ev.title }}</h4>
                            <p class="text-[10px] text-slate-500 mt-0.5">{{ ev.time }}</p>
                          </div>
                          <button
                            type="button"
                            @click="ev.registered = !ev.registered"
                            :class="[
                              'px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer',
                              ev.registered
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            ]"
                          >
                            {{ ev.registered ? 'Pass Ready' : 'Register' }}
                          </button>
                        </div>
                        <div class="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                          <div class="flex items-center gap-2.5">
                            <Award class="h-4.5 w-4.5 text-amber-500" />
                            <div>
                              <p class="text-[11px] font-bold text-slate-800">Loyalty Level 3</p>
                              <p class="text-[10px] text-slate-500">3,450 pts earned</p>
                            </div>
                          </div>
                          <span class="text-[10px] font-bold text-blue-600">+ICAP AI Tutor</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. How SmartLib Works -->
      <section id="how-it-works" class="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
          <div class="text-center max-w-2xl mx-auto mb-14">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3">
              <Zap class="h-3.5 w-3.5" />
              <span>Simple 4-Step Flow</span>
            </span>
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              How SmartLib Works
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Find a library, book your seat on the map, scan the desk QR code, and track your study hours in four simple steps.
            </p>
          </div>

          <!-- Connected 4-Step Journey -->
          <div class="relative">
            <!-- Desktop Connector Track Behind Step Numbers -->
            <div
              aria-hidden="true"
              class="hidden lg:block absolute top-[54px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-emerald-300 z-0"
            ></div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              <article
                v-for="(item, index) in howItWorksSteps"
                :key="item.step"
                class="bg-white border border-slate-200/90 rounded-3xl p-6 text-left shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <!-- Step Node -->
                  <div class="flex items-center justify-between gap-2 mb-5">
                    <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-600/25 group-hover:scale-105 transition-transform">
                      <component :is="stepIcons[index]" class="h-5 w-5" />
                    </div>
                    <span class="text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full">
                      Step {{ item.step }}
                    </span>
                  </div>

                  <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {{ item.title }}
                  </h3>
                  <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                    {{ item.description }}
                  </p>
                </div>

                <!-- Micro Live Preview Strip -->
                <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <p class="text-[11px] font-bold text-slate-800 truncate">{{ item.previewLabel }}</p>
                    <p class="text-[10px] font-medium text-emerald-600 flex items-center gap-1 mt-0.5">
                      <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                      <span class="truncate">{{ item.previewStatus }}</span>
                    </p>
                  </div>
                  <div
                    v-if="index < howItWorksSteps.length - 1"
                    aria-hidden="true"
                    class="h-7 w-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:border-blue-200 transition-colors shrink-0"
                  >
                    <ChevronRight class="h-3.5 w-3.5" />
                  </div>
                  <div
                    v-else
                    aria-hidden="true"
                    class="h-7 w-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0"
                  >
                    <Check class="h-3.5 w-3.5" />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Dedicated Mobile App Showcase & Download Hub -->
      <section id="mobile-app" class="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
        <div aria-hidden="true" class="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div aria-hidden="true" class="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl"></div>

        <div class="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <!-- Left: Mobile App Story + Interactive Screen Selector -->
            <div class="lg:col-span-6 text-left">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-500/15 border border-blue-400/30 text-blue-300 mb-4">
                <Smartphone class="h-3.5 w-3.5" />
                <span>SmartLib Mobile App</span>
              </span>

              <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                Your Smart Library Companion on Mobile
              </h2>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-8 max-w-xl">
                Book open library seats, scan desk QR codes, ask SmartLib AI, browse books, track your study analytics, and carry digital event passes — all synced with your account.
              </p>

              <!-- Interactive Mobile Screen Tabs -->
              <div
                @mouseenter="isMobileAutoPaused = true"
                @mouseleave="isMobileAutoPaused = false"
                class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
              >
                <button
                  v-for="(screen, idx) in mobileAppScreens"
                  :key="screen.id"
                  type="button"
                  @click="selectMobileScreen(idx)"
                  :class="[
                    'p-4 rounded-2xl border text-left transition-all cursor-pointer',
                    activeMobileScreen === idx
                      ? 'bg-blue-600/20 border-blue-400 shadow-lg shadow-blue-950/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  ]"
                >
                  <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="text-xs font-bold text-white">{{ screen.label }}</span>
                    <span class="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/25 text-blue-200">
                      {{ screen.badge }}
                    </span>
                  </div>
                  <p class="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                    {{ screen.description }}
                  </p>
                </button>
              </div>

              <!-- Mobile Perks Grid -->
              <div class="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div class="flex items-center gap-2">
                  <QrCode class="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Instant Camera QR Check-In</span>
                </div>
                <div class="flex items-center gap-2">
                  <Bell class="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Live Waitlist Push Alerts</span>
                </div>
                <div class="flex items-center gap-2">
                  <Lock class="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Biometric Quick Sign-In</span>
                </div>
                <div class="flex items-center gap-2">
                  <Clock class="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Built-In Focus Study Timer</span>
                </div>
              </div>
            </div>

            <!-- Right: Sleek Phone Frame Auto-Cycling Through the 4 Real Mobile Screenshots -->
            <div
              @mouseenter="isMobileAutoPaused = true"
              @mouseleave="isMobileAutoPaused = false"
              class="lg:col-span-6 flex flex-col items-center"
            >
              <!-- Phone Outer Shell -->
              <div class="w-[260px] sm:w-[278px] bg-slate-900 border-[5px] border-slate-700/90 rounded-[38px] p-1.5 shadow-2xl shadow-black/60 relative">
                <!-- Slim Speaker Slit -->
                <div class="w-14 h-1 bg-slate-700 rounded-full mx-auto my-1.5"></div>

                <!-- Edge-to-Edge Screen Container (zero extra space) -->
                <div class="rounded-[28px] overflow-hidden bg-slate-900 relative w-full aspect-[474/1024]">
                  <transition name="fade-slide" mode="out-in">
                    <img
                      :key="mobileAppScreens[activeMobileScreen].id"
                      :src="mobileAppScreens[activeMobileScreen].image"
                      :alt="mobileAppScreens[activeMobileScreen].label"
                      class="w-full h-full object-fill block"
                    />
                  </transition>
                </div>
              </div>

              <!-- Auto-Cycle Indicator Dots & Clean Caption Below Phone -->
              <div class="mt-5 flex flex-col items-center gap-2.5 max-w-[300px] text-center">
                <div class="flex items-center gap-2" role="tablist" aria-label="Mobile app screen preview">
                  <button
                    v-for="(screen, idx) in mobileAppScreens"
                    :key="screen.id"
                    type="button"
                    role="tab"
                    :aria-selected="activeMobileScreen === idx"
                    :aria-label="`Show ${screen.label}`"
                    @click="selectMobileScreen(idx)"
                    :class="[
                      'h-2 rounded-full transition-all cursor-pointer',
                      activeMobileScreen === idx ? 'w-7 bg-blue-500' : 'w-2 bg-slate-600 hover:bg-slate-400'
                    ]"
                  ></button>
                </div>
                <p class="text-xs font-semibold text-slate-200">
                  {{ mobileAppScreens[activeMobileScreen].label }}
                  <span class="text-slate-400 font-normal">• {{ activeMobileScreen + 1 }} / {{ mobileAppScreens.length }}</span>
                </p>
              </div>
            </div>
          </div>

          <!-- Dedicated Mobile App Download Card (#download-app) -->
          <div id="download-app" class="mt-16 pt-12 border-t border-white/10">
            <div class="bg-gradient-to-br from-blue-600/20 via-slate-900 to-indigo-900/30 border border-white/15 rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div class="text-left">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 mb-3">
                  <CheckCircle2 class="h-3.5 w-3.5" />
                  <span>Official Release • v1.0.3 (Build 4)</span>
                </div>
                <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                  Download the SmartLib Mobile App
                </h3>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Get the latest verified SmartLib Android APK directly from our server and access live seat maps, QR check-in, and study analytics on the go.
                </p>
              </div>

              <div class="shrink-0 flex items-center">
                <a
                  href="/downloads/smartlib.apk"
                  download="SmartLib-v1.0.3.apk"
                  class="px-7 py-4 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-blue-50 shadow-lg shadow-black/25 active:scale-[0.98] transition-all inline-flex items-center gap-2.5"
                >
                  <Download class="h-4.5 w-4.5 text-blue-600" />
                  <span>Download Android APK (v1.0.3 • 180 MB)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Pricing Section -->
      <section id="pricing" class="py-16 sm:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-5 sm:px-6 text-center">
          <div class="max-w-2xl mx-auto mb-10">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3">
              <span>Membership Plans</span>
            </span>
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              Simple, Transparent Pricing
            </h2>
            <p class="text-xs sm:text-sm text-slate-600">
              Flexible plans for individual students and complete institutional licensing for campuses.
            </p>
          </div>

          <!-- Billing Toggle -->
          <div class="flex justify-center items-center gap-3 mb-12">
            <span :class="['text-xs font-semibold transition-colors', !isAnnual ? 'text-blue-600' : 'text-slate-500']">
              Monthly Billing
            </span>
            <button
              type="button"
              @click="isAnnual = !isAnnual"
              :aria-pressed="isAnnual"
              aria-label="Toggle annual billing discount"
              class="w-12 h-7 bg-blue-100 rounded-full p-1 transition-all relative cursor-pointer"
            >
              <div
                :class="[
                  'w-5 h-5 bg-blue-600 rounded-full transition-transform duration-300',
                  isAnnual ? 'translate-x-5' : 'translate-x-0'
                ]"
              ></div>
            </button>
            <span :class="['text-xs font-semibold transition-colors', isAnnual ? 'text-blue-600' : 'text-slate-500']">
              Annual Billing
              <span class="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full font-bold ml-1">
                Save 20%
              </span>
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            <!-- Plan 1 -->
            <div class="bg-white border border-slate-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between text-left hover:border-slate-300 transition-all">
              <div>
                <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Free Account</span>
                <h3 class="text-lg font-bold text-slate-900 mt-1">Student Basic</h3>
                <p class="text-xs text-slate-500 mt-1">Ideal for occasional library visits</p>
                <div class="my-6 flex items-baseline">
                  <span class="text-3xl font-extrabold text-slate-900">Rs. 0</span>
                  <span class="text-xs text-slate-500 ml-1">/ forever</span>
                </div>
                <ul class="space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600">
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Full catalog &amp; floor map view</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Up to 2 bookings per month</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Standard QR desk check-in</span></li>
                </ul>
              </div>
              <router-link
                :to="allowUserRegistration ? '/register' : '/login'"
                class="w-full text-center py-3 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all mt-7"
              >
                {{ allowUserRegistration ? 'Create Free Account' : 'Sign In' }}
              </router-link>
            </div>

            <!-- Plan 2 -->
            <div class="bg-white border-2 border-blue-600 rounded-2xl p-7 shadow-xl shadow-blue-600/10 flex flex-col justify-between text-left relative">
              <span class="absolute -top-3 right-5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Most Popular
              </span>
              <div>
                <span class="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Scholar Pro</span>
                <h3 class="text-lg font-bold text-slate-900 mt-1">Premium Member</h3>
                <p class="text-xs text-slate-500 mt-1">Best for active CA &amp; exam candidates</p>
                <div class="my-6 flex items-baseline">
                  <span class="text-3xl font-extrabold text-slate-900">{{ isAnnual ? 'Rs. 799' : 'Rs. 999' }}</span>
                  <span class="text-xs text-slate-500 ml-1">/ month</span>
                </div>
                <ul class="space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600">
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Unlimited seat reservations</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Advance booking up to 7 days</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Up to {{ maxBooksPerStudent }} concurrent book loans &amp; PDFs</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Loyalty points, analytics &amp; AI Tutor</span></li>
                </ul>
              </div>
              <router-link
                :to="allowUserRegistration ? '/register' : '/login'"
                class="w-full text-center py-3 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all mt-7"
              >
                {{ allowUserRegistration ? 'Get Started' : 'Sign In' }}
              </router-link>
            </div>

            <!-- Plan 3 -->
            <div class="bg-white border border-slate-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between text-left hover:border-slate-300 transition-all">
              <div>
                <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Campus License</span>
                <h3 class="text-lg font-bold text-slate-900 mt-1">Smart Institute</h3>
                <p class="text-xs text-slate-500 mt-1">For universities, colleges &amp; libraries</p>
                <div class="my-6 flex items-baseline">
                  <span class="text-3xl font-extrabold text-slate-900">Custom</span>
                  <span class="text-xs text-slate-500 ml-1">/ campus</span>
                </div>
                <ul class="space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600">
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Multi-floor 2D map &amp; QR generation</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Unlimited librarian &amp; admin roles</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Automated PDF/CSV scheduled reports</span></li>
                  <li class="flex items-center gap-2"><Check class="h-4 w-4 text-blue-600 shrink-0" /><span>Dedicated onboarding &amp; support</span></li>
                </ul>
              </div>
              <a
                href="#contact"
                class="w-full text-center py-3 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all mt-7"
              >
                Request Campus Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. FAQ Section -->
      <section id="faq" class="py-16 sm:py-24 bg-slate-50/70 border-y border-slate-200/80">
        <div class="max-w-4xl mx-auto px-5 sm:px-6">
          <div class="text-center max-w-2xl mx-auto mb-12">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-700 mb-3">
              <HelpCircle class="h-3.5 w-3.5 text-blue-600" />
              <span>FAQ</span>
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Frequently Asked Questions
            </h2>
            <p class="text-xs sm:text-sm text-slate-600">
              Everything you need to know about reservations, QR check-in, mobile APK installation, and campus setup.
            </p>
          </div>

          <div class="space-y-3">
            <div
              v-for="(faq, idx) in faqList"
              :key="faq.question"
              class="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                @click="toggleFaq(idx)"
                :aria-expanded="faq.open"
                :aria-controls="`faq-panel-${idx}`"
                class="w-full p-5 flex justify-between items-center text-left gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
              >
                <span class="text-xs sm:text-sm font-bold text-slate-900">{{ faq.question }}</span>
                <ChevronDown
                  :class="[
                    'h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200',
                    faq.open ? 'rotate-180 text-blue-600' : ''
                  ]"
                />
              </button>
              <div
                v-show="faq.open"
                :id="`faq-panel-${idx}`"
                class="border-t border-slate-100 px-5 py-4 bg-slate-50/40 text-xs sm:text-[13px] text-slate-600 leading-relaxed text-left"
              >
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Proper Contact Details & Campus Inquiry Section -->
      <section id="contact" class="py-16 sm:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-5 sm:px-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <!-- Left: Official Contact Details -->
            <div class="lg:col-span-5 text-left">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200/80 text-blue-700 mb-3">
                <MessageSquare class="h-3.5 w-3.5" />
                <span>Contact &amp; Support</span>
              </span>
              <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                Get in Touch with {{ appName }}
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
                Need help with student access, mobile app installation, or deploying SmartLib across your campus library? Reach our support and onboarding team directly.
              </p>

              <div class="space-y-4">
                <!-- Email Card -->
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3.5 min-w-0">
                    <div class="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Headset class="h-4.5 w-4.5" />
                    </div>
                    <div class="min-w-0">
                      <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Support Email</p>
                      <a :href="`mailto:${contactEmail}`" class="text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-600 truncate block">
                        {{ contactEmail }}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    @click="copyContactValue(contactEmail, 'email')"
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-white border border-slate-200 hover:border-blue-300 text-slate-700 shrink-0 cursor-pointer"
                  >
                    {{ copiedField === 'email' ? 'Copied' : 'Copy' }}
                  </button>
                </div>

                <!-- Phone Card -->
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3.5 min-w-0">
                    <div class="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Phone class="h-4.5 w-4.5" />
                    </div>
                    <div class="min-w-0">
                      <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Helpline &amp; WhatsApp</p>
                      <a :href="`tel:${sanitizedPhone}`" class="text-xs sm:text-sm font-bold text-slate-900 hover:text-emerald-700 block">
                        {{ contactPhone || '+92 3432999924' }}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    @click="copyContactValue(contactPhone || '+92 3432999924', 'phone')"
                    class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 shrink-0 cursor-pointer"
                  >
                    {{ copiedField === 'phone' ? 'Copied' : 'Copy' }}
                  </button>
                </div>

                <!-- Hours & Campus Onboarding -->
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5">
                  <div class="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <Building2 class="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Support Hours &amp; Campus Onboarding</p>
                    <p class="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">Mon – Sat • 8:00 AM – 8:00 PM (PKT)</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Direct Inquiry / Demo Form -->
            <div class="lg:col-span-7">
              <div class="bg-slate-50/70 border border-slate-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs">
                <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-1">Send a Direct Inquiry or Demo Request</h3>
                <p class="text-xs text-slate-500 mb-6">
                  Fill out your details below and we'll prepare a tailored response or launch your email client directly.
                </p>

                <div v-if="contactSubmitted" class="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-3">
                  <div class="flex items-center gap-2.5 text-emerald-800 font-bold text-sm">
                    <CheckCircle2 class="h-5 w-5 text-emerald-600" />
                    <span>Inquiry Prepared Successfully</span>
                  </div>
                  <p class="text-xs text-emerald-700 leading-relaxed">
                    Thank you, <strong>{{ contactForm.name }}</strong>. Your message for <strong>{{ contactEmail }}</strong> is ready. Click below to send via your default mail app, or copy our address above.
                  </p>
                  <div class="flex flex-wrap gap-2.5 pt-1">
                    <a
                      :href="mailtoInquiryHref"
                      class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail class="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      @click="resetContactForm"
                      class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>

                <form v-else @submit.prevent="submitContactForm" class="space-y-4">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label for="contact-name" class="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
                      <input
                        id="contact-name"
                        v-model.trim="contactForm.name"
                        type="text"
                        required
                        placeholder="e.g. Ayesha Khan"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label for="contact-email" class="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
                      <input
                        id="contact-email"
                        v-model.trim="contactForm.email"
                        type="email"
                        required
                        placeholder="you@institution.edu"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label for="contact-subject" class="block text-xs font-semibold text-slate-700 mb-1.5">Subject</label>
                    <input
                      id="contact-subject"
                      v-model.trim="contactForm.subject"
                      type="text"
                      required
                      placeholder="Demo request / App support"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label for="contact-message" class="block text-xs font-semibold text-slate-700 mb-1.5">Message</label>
                    <textarea
                      id="contact-message"
                      v-model.trim="contactForm.message"
                      rows="4"
                      required
                      placeholder="Tell us about your library size, seat count, or support question..."
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 resize-y"
                    ></textarea>
                  </div>

                  <p v-if="contactError" class="text-xs font-semibold text-rose-600">
                    {{ contactError }}
                  </p>

                  <button
                    type="submit"
                    class="w-full sm:w-auto px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send class="h-4 w-4" />
                    <span>Prepare &amp; Send Inquiry</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-slate-950 text-slate-300 border-t border-slate-800 py-14">
      <div class="max-w-7xl mx-auto px-5 sm:px-6">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90">
          <!-- Brand Column -->
          <div class="md:col-span-4 text-left">
            <router-link to="/" class="inline-flex items-center bg-white rounded-xl px-3 py-1.5 mb-4">
              <img :src="appLogo || smartlibLogo" :alt="appName" class="h-7 w-auto object-contain" />
            </router-link>
            <p class="text-xs text-slate-400 leading-relaxed max-w-sm">
              {{ siteDescription }}
            </p>
          </div>

          <!-- Navigation Column -->
          <div class="md:col-span-2 text-left">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">Platform</h4>
            <ul class="space-y-2.5 text-xs">
              <li><a href="#problem-solution" class="hover:text-white transition-colors">Problem &amp; Solution</a></li>
              <li><a href="#features" class="hover:text-white transition-colors">Features</a></li>
              <li><a href="#how-it-works" class="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#pricing" class="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <!-- Resources Column -->
          <div class="md:col-span-2 text-left">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">Mobile &amp; Help</h4>
            <ul class="space-y-2.5 text-xs">
              <li><a href="#mobile-app" class="hover:text-white transition-colors">Mobile App Tour</a></li>
              <li><a href="#download-app" class="hover:text-white transition-colors">Download APK</a></li>
              <li><a href="#faq" class="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" class="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <!-- Contact & Security Card -->
          <div class="md:col-span-4 text-left">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">Contact &amp; Verification</h4>
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5 text-xs">
              <div class="flex items-center gap-2 text-slate-200">
                <Mail class="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <a :href="`mailto:${contactEmail}`" class="hover:underline truncate">{{ contactEmail }}</a>
              </div>
              <div class="flex items-center gap-2 text-slate-200">
                <Phone class="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <a :href="`tel:${sanitizedPhone}`" class="hover:underline">{{ contactPhone || '+92 3432999924' }}</a>
              </div>
              <div class="pt-2 border-t border-slate-800 flex items-start gap-2 text-[11px] text-slate-400">
                <ShieldCheck class="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Verified QR check-in, role-based access, and encrypted student &amp; library sessions.</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-500">
          <p>&copy; {{ new Date().getFullYear() }} {{ appName }}. All rights reserved.</p>
          <div class="flex items-center gap-5">
            <a href="#contact" class="hover:text-slate-300 transition-colors">Support</a>
            <a href="#download-app" class="hover:text-slate-300 transition-colors">Android Release</a>
            <router-link to="/login" class="hover:text-slate-300 transition-colors">Portal Sign In</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useSettings } from '@/shared/composables/useSettings';
import smartlibLogo from '@/assets/smartlib-logo.png';
import heroMobileImg from '@/shared/assets/smartlib-hero-mobile.jpg';
import {
  studentProblemSolutions,
  librarianProblemSolutions,
  mobileAppScreens,
  howItWorksSteps,
  defaultFaqList
} from '@/shared/components/landing/landingData';
import {
  Sparkles,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Check,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  MapPin,
  QrCode,
  BookOpen,
  Clock,
  TrendingUp,
  Award,
  Search,
  Smartphone,
  Download,
  Mail,
  Headset,
  Phone,
  MessageSquare,
  Send,
  Building2,
  GraduationCap,
  Briefcase,
  Bell,
  Zap,
  Lock,
  HelpCircle
} from 'lucide-vue-next';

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
  { label: 'Problem & Solution', href: '#problem-solution' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Mobile App', href: '#mobile-app' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' }
];

const hasScrolled = ref(false);
const mobileMenuOpen = ref(false);

const onScroll = () => {
  hasScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  fetchPublicSettings();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});

// Problem & Solution Switcher (For Students / For Librarians)
const activePersona = ref<'students' | 'librarians'>('students');
const problemSolutionGroups = [
  {
    key: 'students',
    icon: GraduationCap,
    eyebrow: 'Student Experience',
    title: 'For Students',
    subtitle: 'Problems students face every day, and how SmartLib solves each one.',
    problemHeading: 'Student Problems',
    solutionHeading: 'How SmartLib Solves Them',
    items: studentProblemSolutions
  },
  {
    key: 'librarians',
    icon: Briefcase,
    eyebrow: 'Library Operations',
    title: 'For Librarians',
    subtitle: 'Daily management headaches for library staff, and how SmartLib fixes them.',
    problemHeading: 'Librarian Problems',
    solutionHeading: 'How SmartLib Solves Them',
    items: librarianProblemSolutions
  }
];
const activeProblemGroup = computed(
  () => problemSolutionGroups.find((g) => g.key === activePersona.value) ?? problemSolutionGroups[0]
);

// Interactive Features List
const activeFeature = ref(0);
const featuresList = computed(() => [
  {
    tabTitle: 'Interactive Seat Booking',
    tabIcon: MapPin,
    summary: '2D floor zoning, cabins & live desk availability',
    title: 'Interactive Floor Maps & Real-Time Seat Booking',
    description:
      'Pick your exact desk from color-coded Silent Study Halls, Group Tables, or Soundproof Cabins with live collision prevention.',
    bullets: [
      '2D floor zoning across multiple library branches',
      'Instant availability & active session countdowns',
      'Seamless seat extensions without losing your spot'
    ]
  },
  {
    tabTitle: 'QR Desk Check-In',
    tabIcon: QrCode,
    summary: `${maxCheckinTimeMinutes.value}-minute auto-release & verification`,
    title: 'Instant Desk QR Check-In & Ghost-Seat Protection',
    description: `Students scan the unique desk QR sticker upon arrival. Reservations unchecked after ${maxCheckinTimeMinutes.value} minutes auto-release so no seat sits idle.`,
    bullets: [
      'Built-in mobile camera QR scanner',
      `Automated ${maxCheckinTimeMinutes.value}-minute check-in grace guard`,
      'Real-time occupancy sync on librarian consoles'
    ]
  },
  {
    tabTitle: 'Unified Book Catalog',
    tabIcon: BookOpen,
    summary: `Physical holds & up to ${maxBooksPerStudent.value} books per student`,
    title: 'Physical & Digital E-Book Catalog Management',
    description:
      'Search curated CA and university textbooks, verify live shelf copy counts, place digital reservations, or access approved PDF downloads.',
    bullets: [
      'Branch-filtered catalog & smart recommendations',
      `Track up to ${maxBooksPerStudent.value} concurrent book borrows`,
      'Automated pickup, return & overdue notifications'
    ]
  },
  {
    tabTitle: 'Smart Queue & Waitlist',
    tabIcon: Bell,
    summary: `${queueHoldMinutes.value}-minute priority hold alerts`,
    title: 'Automated Waitlist Queue & Instant Turn Alerts',
    description: `When a room hits full capacity, students join the digital queue. As soon as a desk frees up, it is held for ${queueHoldMinutes.value} minutes with a push notification.`,
    bullets: [
      'Live queue position tracking on Web & Mobile',
      `Dedicated ${queueHoldMinutes.value}-minute turn hold window`,
      'Fair first-in, first-served seat allocation'
    ]
  },
  {
    tabTitle: 'Study Goal Analytics',
    tabIcon: TrendingUp,
    summary: 'Weekly trends, focus consistency & peak hours',
    title: 'Personal Study Analytics & Institutional Reports',
    description:
      'Students monitor weekly study targets and focus streaks, while librarians export scheduled PDF and CSV attendance reports.',
    bullets: [
      'Weekly & monthly target progress rings',
      'Focus consistency & peak study window metrics',
      'Automated librarian PDF/CSV scheduled reports'
    ]
  },
  {
    tabTitle: 'Events, Loyalty & AI Tutor',
    tabIcon: Award,
    summary: 'Digital pass tickets, points & ICAP study assistant',
    title: 'Workshops, Loyalty Rewards & ICAP AI Assistant',
    description:
      'Register for seminars with instant QR pass tickets, earn loyalty points per checked-in hour, and consult the integrated AI study tutor.',
    bullets: [
      'One-tap event registration & Digital Pass Tickets',
      'Points milestones for consistent library attendance',
      'Built-in ICAP CA study assistant & Q&A support'
    ]
  }
]);

// Feature Sandbox State
const mockSeats = ref([
  { id: '1', label: 'A1', status: 'available' },
  { id: '2', label: 'A2', status: 'booked' },
  { id: '3', label: 'A3', status: 'available' },
  { id: '4', label: 'A4', status: 'available' },
  { id: '5', label: 'C1', status: 'selected' },
  { id: '6', label: 'C2', status: 'available' },
  { id: '7', label: 'C3', status: 'booked' },
  { id: '8', label: 'C4', status: 'available' }
]);

const toggleMockSeat = (id: string) => {
  mockSeats.value.forEach((seat) => {
    if (seat.id === id && seat.status !== 'booked') {
      seat.status = seat.status === 'selected' ? 'available' : 'selected';
    } else if (seat.status === 'selected') {
      seat.status = 'available';
    }
  });
};

const selectedSeatLabel = computed(() => {
  const found = mockSeats.value.find((s) => s.status === 'selected');
  return found ? found.label : null;
});

const mockSearchQuery = ref('');
const mockBooks = [
  { title: 'Introduction to Business (PRC-05)', author: 'CA Pakistan Edition', copies: 4 },
  { title: 'Foundation Accounting (Paper-1)', author: 'CA Nitin Goel', copies: 1 },
  { title: 'Corporate & Economic Laws', author: 'Legal Press', copies: 3 },
  { title: 'Audit & Assurance Standards', author: 'ICAP Study Text', copies: 2 }
];

const filteredMockBooks = computed(() => {
  const q = mockSearchQuery.value.trim().toLowerCase();
  if (!q) return mockBooks;
  return mockBooks.filter(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  );
});

const weeklyStudyBars = [
  { day: 'M', height: '42%', highlight: false },
  { day: 'T', height: '65%', highlight: false },
  { day: 'W', height: '55%', highlight: false },
  { day: 'T', height: '88%', highlight: true },
  { day: 'F', height: '48%', highlight: false },
  { day: 'S', height: '92%', highlight: true }
];

const mockEvents = ref([
  { title: 'CA Awareness Seminar', category: 'Workshop', time: 'Aug 26 • Main Hall', registered: true },
  { title: 'CAF Audit Case Study Circle', category: 'Study Group', time: 'Tomorrow • 2:00 PM', registered: false }
]);

// How It Works Icons
const stepIcons = [Search, MapPin, QrCode, TrendingUp];

// Mobile App Screen Switcher (Auto-rotates through all 4 screens) & APK Copy
const activeMobileScreen = ref(0);
const isMobileAutoPaused = ref(false);
let mobileAutoTimer: ReturnType<typeof setInterval> | null = null;

const startMobileAutoCycle = () => {
  if (mobileAutoTimer) clearInterval(mobileAutoTimer);
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  mobileAutoTimer = setInterval(() => {
    if (!isMobileAutoPaused.value) {
      activeMobileScreen.value = (activeMobileScreen.value + 1) % mobileAppScreens.length;
    }
  }, 3500);
};

const selectMobileScreen = (idx: number) => {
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

// Pricing & FAQ
const isAnnual = ref(true);
const faqList = ref(defaultFaqList.map((item) => ({ ...item })));
const toggleFaq = (idx: number) => {
  faqList.value[idx].open = !faqList.value[idx].open;
};

// Contact Details & Inquiry Form
const sanitizedPhone = computed(() => (contactPhone.value || '+92 3432999924').replace(/[^\d+]/g, ''));
const copiedField = ref<'email' | 'phone' | null>(null);

const copyContactValue = async (val: string, field: 'email' | 'phone') => {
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
  name: '',
  email: '',
  subject: '',
  message: ''
});
const contactError = ref('');
const contactSubmitted = ref(false);

const mailtoInquiryHref = computed(() => {
  const subject = encodeURIComponent(contactForm.value.subject || 'SmartLib Inquiry');
  const body = encodeURIComponent(
    `Name: ${contactForm.value.name}\nEmail: ${contactForm.value.email}\n\nMessage:\n${contactForm.value.message}`
  );
  return `mailto:${contactEmail.value}?subject=${subject}&body=${body}`;
});

const submitContactForm = () => {
  contactError.value = '';
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message) {
    contactError.value = 'Please fill in your name, email address, and message.';
    return;
  }
  contactSubmitted.value = true;
};

const resetContactForm = () => {
  contactSubmitted.value = false;
  contactError.value = '';
  contactForm.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
};
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.25s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.28s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@keyframes scan {
  0% {
    top: 8%;
  }
  50% {
    top: 88%;
  }
  100% {
    top: 8%;
  }
}
.animate-scan {
  animation: scan 2.4s ease-in-out infinite;
}

@keyframes float-gentle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}
.animate-float-gentle {
  animation: float-gentle 4s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-scan,
  .animate-float-gentle,
  .animate-pulse {
    animation: none !important;
  }
}
</style>

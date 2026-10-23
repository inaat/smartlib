<template>
  <div v-if="loading" class="flex flex-col items-center justify-center py-24 space-y-4 font-outfit">
    <div class="animate-spin rounded-full h-10 w-10 border-2 border-blue-600 border-t-transparent"></div>
    <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider animate-pulse">Loading details...</p>
  </div>

  <div v-else-if="library" class="space-y-6 pb-12 font-outfit">
    <!-- Breadcrumbs/Back Link -->
    <div class="flex items-center text-xs text-slate-400 font-semibold uppercase tracking-wide text-left">
      <router-link to="/student/libraries" class="hover:text-blue-650 transition-colors">Libraries</router-link>
      <ChevronRight class="w-3.5 h-3.5 mx-1 text-slate-300" />
      <span class="text-slate-500">{{ library.name }}</span>
    </div>

    <!-- Hero Section -->
    <div class="relative h-60 md:h-72 rounded-2xl overflow-hidden shadow-md">
      <img 
        :src="library.photo_url" 
        class="w-full h-full object-cover"
        alt="Library Cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
      <div class="absolute bottom-0 left-0 p-6 md:p-8 text-white text-left">
        <h1 class="text-2xl md:text-3xl font-bold mb-2">{{ library.name }}</h1>
        <div class="flex items-center text-slate-200 text-xs font-semibold">
          <MapPin class="w-4.5 h-4.5 mr-1.5 text-red-500" />
          {{ library.address }}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left Column: Info & Facilities -->
      <div class="lg:col-span-2 space-y-6">
        <!-- About -->
        <section class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <h2 class="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">About the Library</h2>
          <p class="text-slate-600 text-xs md:text-sm leading-relaxed">
            {{ library.description || 'Welcome to ' + library.name + '. We provide a quiet and productive environment for students to study and research. Our facilities are designed to cater to all your academic needs.' }}
          </p>
          
          <div class="grid grid-cols-2 md:grid-cols-3 gap-5 mt-6 pt-6 border-t border-slate-50">
            <div class="flex items-center space-x-3">
              <div class="p-2.5 bg-blue-50/60 border border-blue-100/50 rounded-xl text-blue-600">
                <Users class="w-5.5 h-5.5" />
              </div>
              <div class="text-left leading-none">
                <p class="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Capacity</p>
                <p class="font-bold text-slate-800 text-sm leading-none">{{ libraryCapacity }} Seats</p>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="p-2.5 bg-emerald-50/60 border border-emerald-100/50 rounded-xl text-emerald-600">
                <CheckCircle class="w-5.5 h-5.5" />
              </div>
              <div class="text-left leading-none">
                <p class="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Available</p>
                <p class="font-bold text-slate-800 text-sm leading-none">{{ library.availableSeats || 0 }} Seats</p>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="p-2.5 bg-purple-50/60 border border-purple-100/50 rounded-xl text-purple-600">
                <Clock class="w-5.5 h-5.5" />
              </div>
              <div class="text-left leading-none">
                <p class="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Status</p>
                <p class="font-bold text-slate-800 text-sm leading-none" :class="isOpen ? 'text-emerald-600' : 'text-red-500'">{{ isOpen ? 'Open Now' : 'Closed' }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Library Map (Separate Card) -->
        <section v-if="has2DMap" class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <h2 class="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Library Map</h2>
          
          <div class="p-4 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50 border border-blue-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
            <div class="flex items-center space-x-3.5">
              <div 
                class="w-14 h-14 rounded-xl overflow-hidden bg-white border border-blue-200 flex-shrink-0 cursor-pointer shadow-2xs group relative"
                @click="openMapModal(0)"
                title="Click to view full map"
              >
                <img 
                  :src="allMaps[0]" 
                  alt="Library Map Preview" 
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                />
                <div class="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye class="w-4 h-4 text-white" />
                </div>
              </div>
              <div class="text-left">
                <h4 class="text-xs font-bold text-slate-800">Library Map</h4>
                <p class="text-[11px] text-slate-500 mt-0.5">
                  Click view to inspect seating zones, desks, and floor layout in detail.
                </p>
              </div>
            </div>
            <button
              type="button"
              @click="openMapModal(0)"
              class="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <Eye class="w-3.5 h-3.5" />
              <span>View</span>
            </button>
          </div>
        </section>

        <!-- Facilities -->
        <section class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <h2 class="text-sm font-bold text-slate-700 uppercase tracking-wider mb-5">Facilities & Amenities</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <div 
              v-for="facility in library.facilities" 
              :key="facility"
              class="flex flex-col items-center p-4 rounded-xl bg-slate-50 border border-slate-100/50 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
            >
              <component :is="getFacilityIcon(facility)" class="w-7 h-7 text-slate-400 group-hover:text-blue-650 mb-2 transition-colors" />
              <span class="text-xs font-medium text-slate-700 text-center leading-none">{{ facility }}</span>
            </div>
          </div>
        </section>

        <!-- Rules -->
        <section v-if="library.rules && library.rules.length" class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <h2 class="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Library Rules</h2>
          <div class="space-y-3.5">
            <div v-for="(rule, index) in library.rules" :key="index" class="flex items-start space-x-3">
              <div class="mt-0.5 p-1 bg-orange-50 border border-orange-100 text-orange-600 rounded-lg">
                <AlertCircle class="w-3.5 h-3.5" />
              </div>
              <p class="text-xs text-slate-600 leading-relaxed font-semibold">{{ rule.text }}</p>
            </div>
          </div>
        </section>

        <!-- Ratings & Feedback -->
        <section class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-sm font-bold text-slate-700 uppercase tracking-wider">Ratings & Feedback</h2>
            <div class="flex items-center bg-yellow-50/50 px-3 py-1 rounded-lg border border-yellow-100/60 leading-none">
              <Star class="w-4.5 h-4.5 text-yellow-500 fill-yellow-500 mr-1.5" />
              <span class="text-base font-bold text-yellow-700">{{ library.average_rating || '0.0' }}</span>
              <span class="text-slate-400 text-xs font-medium ml-1.5">/ 5.0</span>
            </div>
          </div>

          <!-- Submit Review Form -->
          <div v-if="!userReview" class="bg-slate-50/50 rounded-xl p-5 mb-6 border border-slate-100">
            <h3 class="font-semibold text-slate-800 text-xs uppercase mb-3">Write a Review</h3>
            <div class="space-y-4">
              <div class="flex items-center space-x-1.5">
                <button 
                  v-for="star in 5" 
                  :key="star"
                  @click="newReview.rating = star"
                  class="focus:outline-none transition-transform active:scale-110"
                >
                  <Star 
                    :class="[
                      'w-7 h-7',
                      star <= newReview.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-250'
                    ]" 
                  />
                </button>
              </div>
              <textarea 
                v-model="newReview.comment"
                placeholder="Share your study experience at this library..."
                class="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 min-h-[90px] shadow-sm placeholder-slate-400"
              ></textarea>
              <button 
                @click="submitReview"
                :disabled="submittingReview || !newReview.rating"
                class="bg-blue-600 hover:opacity-95 text-white text-xs font-semibold rounded-xl px-5 py-2 shadow-md shadow-blue-500/10 active:scale-98 transition-all disabled:opacity-50 flex items-center"
              >
                <RefreshCw v-if="submittingReview" class="w-3.5 h-3.5 mr-1.5 animate-spin" />
                <span>{{ submittingReview ? 'Submitting...' : 'Submit Review' }}</span>
              </button>
            </div>
          </div>

          <!-- User's Review (if exists) -->
          <div v-else class="bg-blue-50/40 rounded-xl p-4 mb-6 border border-blue-100/50 relative">
            <div class="flex justify-between items-start mb-2.5">
              <h3 class="font-semibold text-blue-900 text-xs uppercase tracking-wide">Your Review</h3>
              <button 
                @click="deleteReview(userReview.id)"
                class="text-red-500 hover:text-red-655 transition-colors p-1"
                title="Delete Review"
              >
                <Trash2 class="w-4 h-4" />
              </button>
            </div>
            <div class="flex items-center mb-2 leading-none">
              <Star 
                v-for="star in 5" 
                :key="star"
                :class="['w-3.5 h-3.5 mr-0.5', star <= userReview.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-250']"
              />
            </div>
            <p class="text-xs text-blue-800 leading-relaxed font-semibold">{{ userReview.comment }}</p>
          </div>

          <!-- Other Reviews Header & Sort Sub-Tabs -->
          <div v-if="reviews.length > 0" class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 pb-1 text-left">
            <h4 class="text-xs font-bold text-slate-700 uppercase tracking-wider">Student Reviews ({{ reviews.length }})</h4>
            <div class="flex items-center space-x-1 p-0.5 bg-slate-100/80 rounded-xl text-[11px] font-semibold w-fit">
              <button 
                @click="reviewSortMode = 'newest'; visibleReviewCount = 3"
                :class="[
                  'px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'newest' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Newest
              </button>
              <button 
                @click="reviewSortMode = 'popular'; visibleReviewCount = 3"
                :class="[
                  'px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'popular' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Popular
              </button>
              <button 
                @click="reviewSortMode = 'lowest'; visibleReviewCount = 3"
                :class="[
                  'px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'lowest' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Lowest
              </button>
            </div>
          </div>

          <!-- Other Reviews -->
          <div class="space-y-4">
            <div v-if="loadingReviews" class="flex justify-center py-6">
              <RefreshCw class="w-5 h-5 text-blue-600 animate-spin" />
            </div>
            <div v-else-if="otherReviewsSorted.length > 0" class="divide-y divide-slate-100">
              <div 
                v-for="review in displayedOtherReviews" 
                :key="review.id"
                class="py-4.5 first:pt-0 last:pb-0 text-left"
              >
                <div class="flex items-start space-x-3">
                  <div class="w-9 h-9 flex-shrink-0">
                    <img 
                      v-if="review.user?.profile_picture && !imageLoadErrors[review.id]" 
                      :src="getProfilePictureUrl(review.user.profile_picture)" 
                      @error="onAvatarError(review.id)"
                      class="w-9 h-9 rounded-full object-cover border border-slate-100 shadow-2xs"
                    />
                    <div 
                      v-else
                      :class="[
                        'w-9 h-9 rounded-full bg-gradient-to-br text-white font-bold text-xs flex items-center justify-center border border-white shadow-2xs uppercase',
                        getAvatarColor(review.user?.name)
                      ]"
                    >
                      {{ getInitials(review.user?.name) }}
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1.5">
                      <h4 class="font-semibold text-slate-800 text-xs leading-none truncate pr-3">{{ review.user.name }}</h4>
                      <span class="text-[10px] text-slate-400 font-semibold flex-shrink-0">{{ formatDateRelative(review.created_at) }}</span>
                    </div>
                    <div class="flex items-center mb-1.5 leading-none">
                      <Star 
                        v-for="star in 5" 
                        :key="star"
                        :class="['w-3 h-3 mr-0.5', star <= review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-250']"
                      />
                    </div>
                    <p class="text-xs text-slate-500 leading-relaxed">{{ review.comment }}</p>
                  </div>
                </div>
              </div>

              <!-- View More Reviews Button -->
              <div v-if="hasMoreOtherReviews" class="pt-4 text-center">
                <button 
                  @click="visibleReviewCount += 3"
                  class="px-5 py-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold text-xs rounded-xl border border-slate-200 hover:border-emerald-200 transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>View More Reviews ({{ otherReviewsSorted.length - visibleReviewCount }} remaining)</span>
                  <ChevronDown class="w-4 h-4" />
                </button>
              </div>
            </div>
            <div v-else-if="!userReview" class="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-200/80">
              <Star class="w-6 h-6 text-slate-300 mx-auto mb-2" />
              <p class="text-xs text-slate-400 font-medium uppercase tracking-wider">No reviews yet. Be the first to share your thoughts!</p>
            </div>
          </div>
        </section>
      </div>

      <!-- Right Column: Actions & Hours -->
      <div class="space-y-6">
        <!-- Operating Hours -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-left">
          <h3 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4">Operating Hours</h3>
          <div class="space-y-3">
            <div 
              v-for="day in library.operating_days" 
              :key="day.day"
              class="flex justify-between items-center text-xs font-semibold"
              :class="{'font-bold text-blue-650': isToday(day.day)}"
            >
              <span class="text-slate-500" :class="{'text-blue-650': isToday(day.day)}">{{ day.day }}</span>
              <span v-if="day.isOpen" class="text-slate-800 font-bold">
                {{ formatTime12(day.openTime) }} - {{ formatTime12(day.closeTime) }}
              </span>
              <span v-else class="text-red-500 font-semibold">Closed</span>
            </div>
          </div>
        </div>

        <!-- Booking Card -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-24 text-left">
          <h3 class="text-base font-semibold text-slate-800 mb-1.5">Reserve a Seat</h3>
          <p class="text-slate-500 text-xs mb-5 leading-relaxed font-semibold">Book your preferred spot in advance to ensure a productive study session.</p>
          
          <div class="space-y-2 mb-6">
            <div class="flex justify-between text-xs font-medium leading-none">
              <span class="text-slate-400 uppercase tracking-wide">Available Seats</span>
              <span class="text-green-600">{{ library.availableSeats || 0 }} / {{ libraryCapacity }}</span>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                class="bg-blue-600 h-full rounded-full transition-all duration-500" 
                :style="{ width: availableSeatsPercent + '%' }"
              ></div>
            </div>
          </div>

          <router-link 
            :to="`/student/libraries/${library.id}/seats`"
            class="block w-full bg-blue-600 text-white text-center py-3 rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 hover:opacity-95 active:scale-98 transition-all uppercase tracking-wider"
          >
            Select & Book Seat
          </router-link>
          
          <div class="mt-5 pt-5 border-t border-slate-100 space-y-3.5">
            <div class="flex items-center text-xs text-slate-600 font-semibold leading-none">
              <Phone class="w-4 h-4 mr-2.5 text-blue-500 flex-shrink-0" />
              <span>{{ library.contact_info?.phone || 'Not available' }}</span>
            </div>
            <div class="flex items-center text-xs text-slate-600 font-semibold leading-none">
              <Mail class="w-4 h-4 mr-2.5 text-blue-500 flex-shrink-0" />
              <span class="truncate">{{ library.contact_info?.email || 'Not available' }}</span>
            </div>
            <div v-if="library.wifi_password" class="flex items-center text-xs font-semibold leading-none text-emerald-700 bg-emerald-50/80 p-3 rounded-xl border border-emerald-100/80">
              <Wifi class="w-4.5 h-4.5 mr-2.5 text-emerald-600 flex-shrink-0" />
              <div class="flex flex-col text-left">
                <span class="text-[9px] uppercase tracking-wider text-emerald-600/80 font-bold">WiFi Password</span>
                <span class="font-mono text-xs font-bold text-emerald-900 mt-1 select-all">{{ library.wifi_password }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-20 font-outfit">
    <h2 class="text-lg font-semibold text-slate-800 mb-2">Library not found</h2>
    <router-link to="/student/libraries" class="text-blue-600 hover:underline text-xs font-semibold">
      Back to Libraries
    </router-link>
  </div>

  <!-- 2D Map Modal -->
  <Teleport to="body">
    <div 
      v-if="showMapModal && mapImageUrl" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 font-outfit"
      @click.self="showMapModal = false"
    >
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <!-- Modal Header -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div class="flex items-center space-x-3">
            <div class="p-2 bg-blue-100 text-blue-700 rounded-xl">
              <Map class="w-5 h-5" />
            </div>
            <div class="text-left">
              <div class="flex items-center space-x-2">
                <h3 class="text-base font-bold text-slate-800">Library Map</h3>
                <span 
                  v-if="allMaps.length > 1"
                  class="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-md font-mono"
                >
                  Map {{ activeMapIndex + 1 }} of {{ allMaps.length }}
                </span>
              </div>
              <p class="text-xs text-slate-500">{{ library.name }} - Floor Layout & Seat Map</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <div class="flex items-center bg-white rounded-xl border border-slate-200 p-1 space-x-1 shadow-xs">
              <button 
                type="button"
                @click="zoomOut" 
                title="Zoom Out"
                class="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ZoomOut class="w-4 h-4" />
              </button>
              <span class="text-xs font-mono font-semibold px-2 text-slate-600 min-w-[50px] text-center">{{ Math.round(mapZoom * 100) }}%</span>
              <button 
                type="button"
                @click="zoomIn" 
                title="Zoom In"
                class="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ZoomIn class="w-4 h-4" />
              </button>
              <button 
                type="button"
                @click="resetZoom" 
                title="Reset Zoom"
                class="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors text-xs font-semibold px-2 cursor-pointer"
              >
                Reset
              </button>
            </div>
            <a 
              :href="mapImageUrl" 
              target="_blank" 
              rel="noopener noreferrer"
              title="Open full size in new tab"
              class="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200 bg-white"
            >
              <Maximize2 class="w-4 h-4" />
            </a>
            <button 
              type="button"
              @click="showMapModal = false"
              class="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              <X class="w-5 h-5" />
            </button>
          </div>
        </div>

        <!-- Modal Body (Image Container) -->
        <div class="relative flex-1 overflow-auto p-6 bg-slate-900/5 flex items-center justify-center min-h-[360px] max-h-[65vh]">
          <!-- Previous Button -->
          <button
            v-if="allMaps.length > 1"
            type="button"
            @click="prevMap"
            class="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 shadow-lg border border-slate-200 transition-all z-10 cursor-pointer"
            title="Previous Map"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <!-- Next Button -->
          <button
            v-if="allMaps.length > 1"
            type="button"
            @click="nextMap"
            class="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 shadow-lg border border-slate-200 transition-all z-10 cursor-pointer"
            title="Next Map"
          >
            <ChevronRight class="w-5 h-5" />
          </button>

          <div 
            class="transition-transform duration-200 origin-center max-w-full"
            :style="{ transform: `scale(${mapZoom})` }"
          >
            <img 
              :src="mapImageUrl" 
              alt="2D Library Map" 
              class="max-w-full h-auto rounded-xl shadow-md border border-slate-200 select-none object-contain"
            />
          </div>
        </div>

        <!-- Thumbnails Strip (if multiple maps) -->
        <div v-if="allMaps.length > 1" class="px-6 py-2.5 bg-slate-100/90 border-t border-slate-200 flex items-center space-x-2 overflow-x-auto">
          <span class="text-[11px] font-semibold text-slate-500 mr-1 flex-shrink-0">Maps ({{ allMaps.length }}):</span>
          <button
            v-for="(mUrl, idx) in allMaps"
            :key="idx"
            type="button"
            @click="activeMapIndex = idx; resetZoom();"
            :class="[
              'relative w-12 h-12 rounded-lg border-2 overflow-hidden flex-shrink-0 transition-all cursor-pointer',
              activeMapIndex === idx ? 'border-blue-600 ring-2 ring-blue-500/30 scale-105' : 'border-slate-300 opacity-60 hover:opacity-100'
            ]"
            :title="`View Map #${idx + 1}`"
          >
            <img :src="mUrl" class="w-full h-full object-cover" :alt="`Map ${idx + 1}`" />
            <span class="absolute bottom-0 right-0 px-1 text-[8px] font-bold bg-slate-900/80 text-white rounded-tl">#{{ idx + 1 }}</span>
          </button>
        </div>

        <!-- Modal Footer -->
        <div class="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Use zoom controls and arrows to view zones, desks, and layouts.</span>
          <div class="flex items-center space-x-3">
            <router-link
              :to="`/student/libraries/${library.id}/seats`"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors shadow-xs"
            >
              Go to Seat Booking
            </router-link>
            <button 
              type="button"
              @click="showMapModal = false"
              class="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { studentAPI } from '@/shared/services/api';
import { 
  MapPin, Clock, Users, CheckCircle, Wifi, Coffee, 
  Printer, BookOpen, Zap, Wind, Lock, Camera, 
  AlertCircle, Phone, Mail, ChevronRight, ChevronLeft, Star,
  RefreshCw, Trash2, ChevronDown,
  Map, Eye, ZoomIn, ZoomOut, Maximize2, X
} from 'lucide-vue-next';
import { useAuth } from '@/shared/composables/useAuth';
import { useSwal } from '@/shared/composables/useSwal';
import { formatDistanceToNow } from 'date-fns';

const route = useRoute();
const { user } = useAuth();
const { showSuccess, showError, showConfirm } = useSwal();

const library = ref<any>(null);
const loading = ref(true);

const showMapModal = ref(false);
const mapZoom = ref(1);
const activeMapIndex = ref(0);

const isSampleMap = computed(() => {
  return false;
});

const allMaps = computed<string[]>(() => {
  if (!library.value) return [];
  let maps: string[] = [];
  if (Array.isArray(library.value.library_map_urls) && library.value.library_map_urls.length > 0) {
    maps = library.value.library_map_urls;
  } else if (library.value.library_map_url) {
    maps = [library.value.library_map_url];
  } else if (library.value.library_map) {
    try {
      const decoded = JSON.parse(library.value.library_map);
      if (Array.isArray(decoded) && decoded.length > 0) {
        maps = decoded.map((m: string) => m.startsWith('http') ? m : '/storage/' + m.replace(/^\/?storage\/?/, ''));
      } else if (typeof library.value.library_map === 'string' && library.value.library_map.trim()) {
        maps = ['/storage/' + library.value.library_map.replace(/^\/?storage\/?/, '')];
      }
    } catch (e) {
      if (typeof library.value.library_map === 'string' && library.value.library_map.trim()) {
        maps = ['/storage/' + library.value.library_map.replace(/^\/?storage\/?/, '')];
      }
    }
  }
  return maps.filter((m: string) => typeof m === 'string' && m.trim().length > 0 && !m.includes('sample-library-map'));
});

const has2DMap = computed(() => {
  return allMaps.value.length > 0;
});

const mapImageUrl = computed(() => {
  return allMaps.value[activeMapIndex.value] || allMaps.value[0] || '';
});

const openMapModal = (index: number = 0) => {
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

const reviews = ref<any[]>([]);
const loadingReviews = ref(false);
const submittingReview = ref(false);
const newReview = ref({ rating: 0, comment: '' });
const reviewSortMode = ref<'newest' | 'popular' | 'lowest'>('newest');
const visibleReviewCount = ref(3);

const imageLoadErrors = ref<Record<string | number, boolean>>({});

const onAvatarError = (id: string | number) => {
  imageLoadErrors.value[id] = true;
};

const getInitials = (name?: string) => {
  if (!name) return 'S';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const getAvatarColor = (name?: string) => {
  const gradients = [
    'from-blue-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-purple-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-red-600',
    'from-cyan-500 to-blue-600'
  ];
  if (!name) return gradients[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
};

const getProfilePictureUrl = (path?: string) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `/storage/${path.replace(/^\//, '')}`;
};

const userReview = computed(() => {
  return reviews.value.find(r => r.user_id === user.value?.id);
});

const otherReviewsSorted = computed(() => {
  let list = [...reviews.value.filter(r => r.user_id !== user.value?.id)];

  if (reviewSortMode.value === 'popular') {
    list.sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  } else if (reviewSortMode.value === 'lowest') {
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
  return (library.value.capacity && library.value.capacity > 0)
    ? library.value.capacity
    : (library.value.totalSeats || 0);
});

const availableSeatsPercent = computed(() => {
  if (!library.value || !libraryCapacity.value) return 0;
  return Math.min(100, Math.round(((library.value.availableSeats || 0) / libraryCapacity.value) * 100));
});

const fetchReviews = async () => {
  loadingReviews.value = true;
  try {
    const id = parseInt(route.params.libraryId as string);
    reviews.value = await studentAPI.getLibraryReviews(id);
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
  } finally {
    loadingReviews.value = false;
  }
};

const submitReview = async () => {
  if (newReview.value.rating === 0) return;
  
  submittingReview.value = true;
  try {
    const id = parseInt(route.params.libraryId as string);
    const response = await studentAPI.submitReview(id, newReview.value);
    
    const index = reviews.value.findIndex(r => r.user_id === user.value?.id);
    if (index !== -1) {
      reviews.value[index] = response.review;
    } else {
      reviews.value.unshift(response.review);
    }
    
    await fetchLibrary();
    newReview.value = { rating: 0, comment: '' };
    showSuccess('Submitted', 'Your review has been saved.');
  } catch (error) {
    console.error('Failed to submit review:', error);
    showError('Submission Failed', 'Could not save your review. Please try again.');
  } finally {
    submittingReview.value = false;
  }
};

const deleteReview = async (id: number) => {
  if (!await showConfirm('Delete Review', 'Are you sure you want to remove your review?', 'Delete')) return;

  try {
    await studentAPI.deleteReview(id);
    reviews.value = reviews.value.filter(r => r.id !== id);
    await fetchLibrary();
    showSuccess('Deleted', 'Your review has been removed.');
  } catch (error) {
    console.error('Failed to delete review:', error);
    showError('Delete Failed', 'Could not remove your review.');
  }
};

const fetchLibrary = async () => {
  try {
    const id = parseInt(route.params.libraryId as string);
    library.value = await studentAPI.getLibrary(id);
  } catch (error) {
    console.error('Failed to fetch library:', error);
  } finally {
    loading.value = false;
  }
};

const parseTimeToMinutes = (timeStr: string) => {
  if (!timeStr) return null;
  const str = timeStr.trim();
  
  const match12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let hours = parseInt(match12[1]);
    const minutes = parseInt(match12[2]);
    const ampm = match12[3].toUpperCase();
    if (ampm === 'PM' && hours < 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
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
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = days[now.getDay()];
  const todayHours = library.value.operating_days.find((d: any) => d.day === todayName);
  
  if (!todayHours || !todayHours.isOpen) return false;
  if (!todayHours.openTime || !todayHours.closeTime) return false;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseTimeToMinutes(todayHours.openTime);
  const closeMinutes = parseTimeToMinutes(todayHours.closeTime);

  if (openMinutes === null || closeMinutes === null) return false;

  if (openMinutes <= closeMinutes) {
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  } else {
    // Over midnight case
    return currentMinutes >= openMinutes || currentMinutes < closeMinutes;
  }
});

const isToday = (dayName: string) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()] === dayName;
};

const getFacilityIcon = (facility: string) => {
  const name = facility.toLowerCase();
  if (name.includes('wifi')) return Wifi;
  if (name.includes('cafeteria') || name.includes('coffee')) return Coffee;
  if (name.includes('printing')) return Printer;
  if (name.includes('book')) return BookOpen;
  if (name.includes('power') || name.includes('outlet')) return Zap;
  if (name.includes('air') || name.includes('ac')) return Wind;
  if (name.includes('locker')) return Lock;
  if (name.includes('cctv') || name.includes('security')) return Camera;
  return CheckCircle;
};

const formatTime12 = (timeStr: string) => {
  if (!timeStr) return '';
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
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:${m} ${ampm}`;
  }
  return timeStr;
};

const formatDateRelative = (date: string) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

onMounted(() => {
  fetchLibrary();
  fetchReviews();
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

.font-outfit {
  font-family: 'Outfit', sans-serif;
}

.hover-lift {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.hover-lift:hover {
  transform: translateY(-4px);
}

.active\:scale-98:active {
  transform: scale(0.98);
}
.text-yellow-700 {
  color: #a16207;
}
.bg-blue-600 {
  background-color: #2563eb;
}
.text-blue-655 {
  color: #2563eb;
}
.text-red-655 {
  color: #dc2626;
}
.text-slate-655 {
  color: #475569;
}
.text-slate-600 {
  color: #475569;
}
.border-green-200 {
  border-color: #a7f3d0;
}
</style>

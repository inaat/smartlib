<template>
  <div class="p-6 space-y-6 font-outfit">

    <!-- Loading State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-24">
      <RefreshCw class="w-10 h-10 text-emerald-600 animate-spin mb-4" />
      <p class="text-slate-400 font-semibold uppercase tracking-wider text-xs animate-pulse">Loading library info...</p>
    </div>

    <template v-else>

      <!-- Hero Banner Card -->
      <div class="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 p-8 text-white shadow-lg">
        <!-- Decorative shapes -->
        <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
        <div class="absolute bottom-0 left-16 w-40 h-40 bg-white/5 rounded-full translate-y-1/2"></div>
        <div class="absolute top-8 right-32 w-20 h-20 bg-white/5 rounded-full"></div>

        <div class="relative z-10 flex items-start justify-between">
          <div class="flex items-start space-x-5">
            <!-- Library Photo -->
            <div class="w-20 h-20 rounded-xl overflow-hidden bg-white/10 border border-white/20 flex-shrink-0 shadow-lg">
              <img
                v-if="photoPreview || libraryData.photo_url"
                :src="photoPreview || libraryData.photo_url || undefined"
                class="w-full h-full object-cover"
                alt="Library"
              />
              <div v-else class="w-full h-full flex items-center justify-center">
                <Building2 class="w-8 h-8 text-white/50" />
              </div>
            </div>
            <div>
              <h2 class="text-2xl font-bold tracking-tight leading-tight">{{ libraryData.name || 'Your Library' }}</h2>
              <div class="flex items-center space-x-2 text-white/70 mt-1.5 text-xs font-medium">
                <MapPin class="w-3.5 h-3.5" />
                <span>{{ libraryData.address || 'No address set' }}</span>
              </div>
            </div>
          </div>
          <button
            @click="saveChanges"
            :disabled="saving"
            class="px-5 py-2.5 bg-white/15 hover:bg-white/25 border border-white/20 text-white rounded-xl transition-all flex items-center space-x-2 disabled:opacity-50 text-xs font-semibold cursor-pointer backdrop-blur-sm shadow-sm"
          >
            <Save v-if="!saving" class="w-4 h-4" />
            <RefreshCw v-else class="w-4 h-4 animate-spin" />
            <span>{{ saving ? 'Saving...' : 'Save Changes' }}</span>
          </button>
        </div>

        <!-- Stats Row -->
        <div class="relative z-10 grid grid-cols-3 gap-4 mt-7">
          <div class="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10">
            <p class="text-white/60 text-[10px] font-semibold uppercase tracking-wider">Total Capacity</p>
            <p class="text-2xl font-bold mt-1">{{ libraryData.total_seats || 0 }}</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10">
            <p class="text-white/60 text-[10px] font-semibold uppercase tracking-wider">Current Occupancy</p>
            <p class="text-2xl font-bold mt-1">{{ libraryData.current_occupancy || 0 }}</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10">
            <p class="text-white/60 text-[10px] font-semibold uppercase tracking-wider">Occupancy Rate</p>
            <div class="flex items-end space-x-2 mt-1">
              <p class="text-2xl font-bold">{{ occupancyRate }}%</p>
              <div class="flex-1 h-1.5 bg-white/15 rounded-full mb-2 overflow-hidden">
                <div class="h-full bg-emerald-300 rounded-full transition-all duration-500" :style="{ width: occupancyRate + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pill Tab Navigation -->
      <div class="flex items-center space-x-1.5 bg-slate-50 border border-slate-100 p-1.5 rounded-2xl w-max">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          @click="activeTab = tab.value"
          :class="[
            'px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center space-x-2',
            activeTab === tab.value
              ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/40'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          <component :is="tab.icon" class="w-3.5 h-3.5" />
          <span>{{ tab.label }}</span>
        </button>
      </div>

      <!-- Tab Content Container -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

        <!-- Basic Information Tab -->
        <div v-if="activeTab === 'basic'" class="p-6 space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Library Name -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Library Name</label>
              <input
                v-model="libraryData.name"
                type="text"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
              />
            </div>

            <!-- Library Photo -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Library Cover Photo</label>
              <div class="flex items-center space-x-4 p-3 bg-slate-50/70 border border-gray-200/80 rounded-xl">
                <div class="w-14 h-14 rounded-xl border border-gray-200 bg-white overflow-hidden flex items-center justify-center flex-shrink-0 shadow-xs">
                  <img
                    v-if="photoPreview || libraryData.photo_url"
                    :src="photoPreview || libraryData.photo_url || undefined"
                    class="w-full h-full object-cover"
                    alt="Library preview"
                  />
                  <Building2 v-else class="w-6 h-6 text-slate-300" />
                </div>
                <div class="flex-1 min-w-0">
                  <input
                    type="file"
                    @change="handlePhotoUpload"
                    accept="image/*"
                    class="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                  />
                  <p class="text-[10px] text-slate-400 mt-1">Recommended: 16:9 banner or exterior photo</p>
                </div>
              </div>
            </div>

            <!-- Library 2D Map Upload -->
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Library Map</label>
                <button
                  v-if="allDisplayMaps.length > 0"
                  type="button"
                  @click="open2DMapModal(0)"
                  class="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1 cursor-pointer transition-colors"
                >
                  <Eye class="w-3.5 h-3.5" />
                  <span>View Map</span>
                </button>
              </div>

              <!-- Multi-Map Container -->
              <div class="p-3 bg-slate-50/70 border border-gray-200/80 rounded-xl space-y-3">
                <!-- If no custom maps uploaded yet -->
                <div v-if="customMapsCount === 0" class="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div 
                    class="w-14 h-14 rounded-xl border border-dashed border-slate-300 bg-slate-100/70 flex items-center justify-center flex-shrink-0"
                  >
                    <Map class="w-6 h-6 text-slate-400" />
                  </div>
                  <div class="flex-1 min-w-0 text-left">
                    <p class="text-xs font-semibold text-slate-700">No Library Map Uploaded</p>
                    <p class="text-[10px] text-slate-400 mt-0.5">Upload pictures of your library floor layout or seating zones. If none is uploaded, students will not see a map card.</p>
                    <label class="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-2xs transition-colors">
                      <Upload class="w-3.5 h-3.5" />
                      <span>Upload Map(s)</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        @change="handleMultipleMapUpload"
                        class="hidden"
                      />
                    </label>
                  </div>
                </div>

                <!-- If custom maps exist (saved or newly selected): Show thumbnails grid + Add more -->
                <div v-else class="space-y-2.5">
                  <div class="flex items-center justify-between">
                    <span class="text-[11px] font-semibold text-slate-600">
                      {{ customMapsCount }} {{ customMapsCount === 1 ? 'Floor Map' : 'Floor Maps' }} Uploaded
                    </span>
                    <label class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer">
                      <Plus class="w-3.5 h-3.5" />
                      <span>Add More Maps</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        @change="handleMultipleMapUpload"
                        class="hidden"
                      />
                    </label>
                  </div>

                  <!-- Thumbnails Grid -->
                  <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                    <!-- Existing Server Maps -->
                    <div
                      v-for="(url, idx) in existingMapUrls"
                      :key="'exist-' + idx"
                      class="relative group aspect-square rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                    >
                      <img
                        :src="url"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform cursor-pointer"
                        @click="open2DMapModal(idx)"
                        title="Click to view full map"
                        alt="Map thumbnail"
                      />
                      <span class="absolute top-1 left-1 px-1.5 py-0.5 bg-slate-900/75 text-white text-[9px] font-bold rounded">
                        #{{ idx + 1 }}
                      </span>
                      <button
                        type="button"
                        @click.stop="removeExistingMap(idx)"
                        class="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-xs opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer"
                        title="Delete this map"
                      >
                        <Trash2 class="w-3 h-3" />
                      </button>
                    </div>

                    <!-- Newly Selected Maps -->
                    <div
                      v-for="(item, idx) in newMapFiles"
                      :key="item.id"
                      class="relative group aspect-square rounded-xl border-2 border-dashed border-emerald-400 bg-emerald-50/30 overflow-hidden shadow-2xs"
                    >
                      <img
                        :src="item.preview"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform cursor-pointer"
                        @click="open2DMapModal(existingMapUrls.length + idx)"
                        title="Click to view new map"
                        alt="New map preview"
                      />
                      <span class="absolute top-1 left-1 px-1.5 py-0.5 bg-emerald-600 text-white text-[9px] font-bold rounded">
                        New
                      </span>
                      <button
                        type="button"
                        @click.stop="removeNewMap(idx)"
                        class="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-xs opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer"
                        title="Remove pending upload"
                      >
                        <X class="w-3 h-3" />
                      </button>
                    </div>

                    <!-- Add More Slot -->
                    <label
                      class="aspect-square rounded-xl border-2 border-dashed border-slate-300 hover:border-emerald-500 hover:bg-emerald-50/40 flex flex-col items-center justify-center cursor-pointer transition-all text-slate-400 hover:text-emerald-600"
                      title="Upload 1, 2, 3 or more maps"
                    >
                      <Plus class="w-5 h-5 mb-0.5" />
                      <span class="text-[10px] font-bold">+ Add</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        @change="handleMultipleMapUpload"
                        class="hidden"
                      />
                    </label>
                  </div>
                  <p class="text-[10px] text-slate-400">Select multiple pictures (Ground Floor, 1st Floor, etc.). Click Save Changes at top to save.</p>
                </div>
              </div>
            </div>

            <!-- Library Description -->
            <div class="md:col-span-2">
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Library Description</label>
              <textarea
                v-model="libraryData.description"
                rows="3"
                placeholder="Describe your library's spaces, quiet study zones, academic environment, and student amenities..."
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50 resize-none"
              ></textarea>
            </div>

            <!-- Contact Number -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Contact Number</label>
              <input
                v-model="contactInfo.phone"
                type="text"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email</label>
              <input
                v-model="contactInfo.email"
                type="email"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
              />
            </div>

            <!-- Address -->
            <div class="md:col-span-2">
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Address</label>
              <textarea
                v-model="libraryData.address"
                rows="3"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50 resize-none"
              ></textarea>
            </div>

            <!-- Website -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Website</label>
              <input
                v-model="contactInfo.website"
                type="url"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
                placeholder="https://"
              />
            </div>

            <!-- WiFi Password (Optional) -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider flex items-center justify-between">
                <span>WiFi Password</span>
                <span class="text-[9px] text-slate-400 font-normal lowercase">(optional)</span>
              </label>
              <div class="relative">
                <input
                  v-model="libraryData.wifi_password"
                  type="text"
                  class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
                  placeholder="e.g. SmartLib@2026"
                />
                <Wifi class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <!-- Coordinates Group -->
            <div class="flex items-end space-x-3">
              <div class="flex-1">
                <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Latitude</label>
                <input
                  v-model.number="libraryData.latitude"
                  type="number"
                  step="any"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
                  placeholder="e.g. 31.5204"
                />
              </div>
              <div class="flex-1">
                <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Longitude</label>
                <input
                  v-model.number="libraryData.longitude"
                  type="number"
                  step="any"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50"
                  placeholder="e.g. 74.3587"
                />
              </div>
              <div class="flex items-center space-x-2 flex-shrink-0">
                <button
                  type="button"
                  @click="getCurrentLocation"
                  class="px-3 py-2.5 text-emerald-600 hover:bg-emerald-50 rounded-xl font-semibold text-xs flex items-center space-x-1.5 transition-all border border-emerald-100 cursor-pointer"
                >
                  <Navigation class="w-3.5 h-3.5" />
                  <span>Auto-detect</span>
                </button>
                <button
                  type="button"
                  @click="openMapModal"
                  class="px-3 py-2.5 bg-emerald-600 text-white hover:bg-emerald-750 rounded-xl font-semibold text-xs flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Map class="w-3.5 h-3.5 text-white" />
                  <span>Select on Map</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Operating Hours Tab -->
        <div v-if="activeTab === 'hours'" class="p-6 space-y-3">
          <div
            v-for="day in operatingDays"
            :key="day.day"
            class="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-emerald-100 transition-all group"
            :class="day.isOpen ? 'bg-white' : 'bg-slate-50/50'"
          >
            <div class="flex items-center space-x-3.5">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" v-model="day.isOpen" class="sr-only peer">
                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
              <span class="font-semibold text-sm text-slate-700 w-24">{{ day.day }}</span>
            </div>
            <div v-if="day.isOpen" class="flex items-center space-x-3">
              <input
                v-model="day.openTime"
                type="time"
                class="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50 text-sm text-slate-700 font-medium"
              />
              <span class="text-slate-300 font-medium text-xs">â†’</span>
              <input
                v-model="day.closeTime"
                type="time"
                class="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50 text-sm text-slate-700 font-medium"
              />
            </div>
            <span v-else class="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-wider">Closed</span>
          </div>
        </div>

        <!-- Facilities Tab -->
        <div v-if="activeTab === 'facilities'" class="p-6 space-y-6">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div
              v-for="facility in facilitiesList"
              :key="facility.id"
              @click="facility.available = !facility.available"
              :class="[
                'flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all group',
                facility.available
                  ? 'bg-emerald-50/50 border-emerald-200 text-emerald-700'
                  : 'bg-slate-50/50 border-gray-100 text-slate-400 hover:border-gray-200'
              ]"
            >
              <component :is="facility.icon" :class="['w-5 h-5 transition-colors', facility.available ? 'text-emerald-600' : 'text-slate-300']" />
              <span class="font-semibold text-sm">{{ facility.name }}</span>
            </div>
          </div>

          <div>
            <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Additional Features</label>
            <textarea
              v-model="specialFeatures"
              rows="4"
              placeholder="List any additional facilities or amenities..."
              class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50 resize-none"
            ></textarea>
          </div>
        </div>

        <!-- Rules & Policies Tab -->
        <div v-if="activeTab === 'rules'" class="p-6 space-y-5">
          <div>
            <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Library Rules (One per line)</label>
            <textarea
              v-model="rulesText"
              rows="8"
              placeholder="Enter library rules and regulations..."
              class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50 font-mono resize-none"
            ></textarea>
          </div>
          <div>
            <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Cancellation Policy</label>
            <textarea
              v-model="cancellationPolicy"
              rows="4"
              placeholder="Enter cancellation policy..."
              class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all text-sm text-slate-700 font-medium bg-slate-50/50 resize-none"
            ></textarea>
          </div>
        </div>

        <!-- Settings Tab -->
        <div v-if="activeTab === 'settings'" class="p-6 space-y-4">
          <!-- Toggle Settings -->
          <div v-for="setting in settingsConfig" :key="setting.key" class="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-emerald-100 transition-all">
            <div>
              <h4 class="font-semibold text-sm text-slate-700">{{ setting.label }}</h4>
              <p class="text-xs text-slate-400 mt-0.5">{{ setting.description }}</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="librarySettings[setting.key]" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          <!-- Numeric Settings -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div class="p-4 bg-slate-50/50 rounded-xl border border-gray-100">
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Max Booking Duration (hrs)</label>
              <input
                v-model.number="librarySettings.maxBookingDuration"
                type="number"
                min="1"
                max="12"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white text-sm text-slate-700 font-medium"
              />
            </div>
            <div class="p-4 bg-slate-50/50 rounded-xl border border-gray-100">
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Advance Booking Days</label>
              <input
                v-model.number="librarySettings.advanceBookingDays"
                type="number"
                min="1"
                max="30"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white text-sm text-slate-700 font-medium"
              />
            </div>
            <div class="p-4 bg-slate-50/50 rounded-xl border border-gray-100">
              <label class="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Min Study Minutes for Streak</label>
              <input
                v-model.number="librarySettings.minStudyMinutesForStreak"
                type="number"
                min="0"
                class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white text-sm text-slate-700 font-medium"
                placeholder="e.g. 60"
              />
            </div>
          </div>

          <!-- Seat Layout Mode -->
          <div class="p-5 bg-emerald-50/50 rounded-xl border border-emerald-100 mt-2">
            <h4 class="font-semibold text-sm text-slate-700 mb-4 flex items-center space-x-2">
              <Layout class="w-4 h-4 text-emerald-600" />
              <span>Seat Layout System Redesign</span>
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <!-- Individual Seats -->
              <div
                @click="libraryData.seat_layout_mode = 'individual'"
                :class="[
                  'p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-start gap-3 bg-white',
                  libraryData.seat_layout_mode === 'individual'
                    ? 'border-emerald-500 shadow-sm'
                    : 'border-slate-150 hover:border-emerald-200'
                ]"
              >
                <div :class="['p-2.5 rounded-lg', libraryData.seat_layout_mode === 'individual' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500']">
                  <Armchair class="w-5 h-5" />
                </div>
                <div>
                  <p class="font-semibold text-sm text-slate-700">Individual Seats</p>
                  <p class="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Classic seat-by-seat layout placed anywhere on floor plan.</p>
                </div>
              </div>

              <!-- Study Tables -->
              <div
                @click="libraryData.seat_layout_mode = 'tables'"
                :class="[
                  'p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-start gap-3 bg-white',
                  libraryData.seat_layout_mode === 'tables'
                    ? 'border-emerald-500 shadow-sm'
                    : 'border-slate-150 hover:border-emerald-200'
                ]"
              >
                <div :class="['p-2.5 rounded-lg', libraryData.seat_layout_mode === 'tables' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500']">
                  <Grid class="w-5 h-5" />
                </div>
                <div>
                  <p class="font-semibold text-sm text-slate-700">Study Tables</p>
                  <p class="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Chairs grouped around desks (2/4/6/8-person capacities).</p>
                </div>
              </div>

              <!-- Personal Study Cabins -->
              <div
                @click="libraryData.seat_layout_mode = 'cabins'"
                :class="[
                  'p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-start gap-3 bg-white',
                  libraryData.seat_layout_mode === 'cabins'
                    ? 'border-emerald-500 shadow-sm'
                    : 'border-slate-150 hover:border-emerald-200'
                ]"
              >
                <div :class="['p-2.5 rounded-lg', libraryData.seat_layout_mode === 'cabins' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500']">
                  <Building2 class="w-5 h-5" />
                </div>
                <div>
                  <p class="font-semibold text-sm text-slate-700">Personal Cabins</p>
                  <p class="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Private enclosed study rooms with customizable features.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Student Reviews & Ratings Tab -->
        <div v-if="activeTab === 'reviews'" class="p-6 space-y-6">

          <!-- Rating Overview Header -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/70 p-6 rounded-2xl border border-slate-100">
            <!-- Left: Score Box -->
            <div class="flex flex-col items-center justify-center p-5 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
              <span class="text-4xl font-extrabold text-slate-800 tracking-tight">{{ reviewsData.average_rating || '0.0' }}</span>
              <!-- Star icons -->
              <div class="flex items-center space-x-1 my-2">
                <Star
                  v-for="star in 5"
                  :key="star"
                  :class="[
                    'w-5 h-5',
                    star <= Math.round(reviewsData.average_rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-slate-100 text-slate-200'
                  ]"
                />
              </div>
              <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Based on {{ reviewsData.total_reviews }} student {{ reviewsData.total_reviews === 1 ? 'review' : 'reviews' }}
              </p>
            </div>

            <!-- Right: Rating Breakdown Bars (Spans 2 columns) -->
            <div class="md:col-span-2 space-y-2.5 flex flex-col justify-center">
              <div v-for="star in [5, 4, 3, 2, 1]" :key="star" class="flex items-center space-x-3 text-xs">
                <span class="w-12 font-bold text-slate-600 flex items-center justify-end">
                  {{ star }} <Star class="w-3.5 h-3.5 fill-amber-400 text-amber-400 ml-1 inline" />
                </span>
                <div class="flex-1 h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    :style="{ width: getStarPercent(star) + '%' }"
                  ></div>
                </div>
                <span class="w-10 text-right font-semibold text-slate-400">
                  {{ reviewsData.rating_breakdown[star] || 0 }}
                </span>
              </div>
            </div>
          </div>

          <!-- Search, Sort & Filter controls -->
          <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 text-left">
            <!-- Sort Pills -->
            <div class="flex items-center space-x-1.5 p-1 bg-slate-100/90 rounded-xl text-xs font-semibold">
              <button 
                @click="reviewSortMode = 'newest'; visibleReviewCount = 3"
                :class="[
                  'px-3.5 py-1.5 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'newest' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Newest Reviews
              </button>
              <button 
                @click="reviewSortMode = 'popular'; visibleReviewCount = 3"
                :class="[
                  'px-3.5 py-1.5 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'popular' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Popular Reviews
              </button>
              <button 
                @click="reviewSortMode = 'lowest'; visibleReviewCount = 3"
                :class="[
                  'px-3.5 py-1.5 rounded-lg transition-all cursor-pointer font-bold',
                  reviewSortMode === 'lowest' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                ]"
              >
                Lowest Rated
              </button>
            </div>

            <!-- Search and Rating Dropdown -->
            <div class="flex items-center space-x-2.5 flex-1 max-w-md">
              <div class="relative flex-1">
                <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  v-model="reviewSearch"
                  type="text"
                  placeholder="Search student reviews..."
                  class="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <select
                v-model="reviewRatingFilter"
                class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
              >
                <option value="all">All Stars</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
              <button
                @click="fetchReviews"
                :disabled="reviewsLoading"
                class="p-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors cursor-pointer"
                title="Refresh Reviews"
              >
                <RefreshCw :class="['w-4 h-4', reviewsLoading ? 'animate-spin' : '']" />
              </button>
            </div>
          </div>

          <!-- Reviews List -->
          <div v-if="reviewsLoading" class="flex justify-center py-12">
            <RefreshCw class="w-8 h-8 text-emerald-600 animate-spin" />
          </div>

          <div v-else-if="filteredReviewsList.length === 0" class="text-center py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <MessageSquare class="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">No student reviews match your selection.</p>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="review in displayedReviewsList"
              :key="review.id"
              class="p-5 rounded-2xl border border-slate-100 hover:border-emerald-100/80 bg-white shadow-sm transition-all text-left space-y-3"
            >
              <div class="flex items-start justify-between">
                <!-- User Info -->
                <div class="flex items-center space-x-3.5">
                  <div class="w-10 h-10 rounded-full overflow-hidden bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm flex-shrink-0">
                    <img v-if="review.user?.profile_picture" :src="`/storage/${review.user.profile_picture}`" class="w-full h-full object-cover" />
                    <span v-else>{{ review.user?.name ? review.user.name.charAt(0).toUpperCase() : 'S' }}</span>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-800 leading-snug">{{ review.user?.name || 'Anonymous Student' }}</h4>
                    <div class="flex items-center space-x-2 text-[10px] font-semibold text-slate-400 mt-0.5">
                      <span v-if="review.user?.crn" class="uppercase">CRN: {{ review.user.crn }}</span>
                      <span v-if="review.user?.ca_level">â€¢ {{ review.user.ca_level }}</span>
                    </div>
                  </div>
                </div>

                <!-- Rating & Date -->
                <div class="text-right">
                  <div class="flex items-center space-x-0.5 justify-end">
                    <Star
                      v-for="s in 5"
                      :key="s"
                      :class="[
                        'w-4 h-4',
                        s <= review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-200'
                      ]"
                    />
                  </div>
                  <span class="text-[10px] font-medium text-slate-400 mt-1 block">
                    {{ new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}
                  </span>
                </div>
              </div>

              <!-- Comment Body -->
              <p class="text-xs text-slate-600 font-normal leading-relaxed pl-1">
                {{ review.comment || 'No written comment provided.' }}
              </p>
            </div>

            <!-- View More Reviews Button -->
            <div v-if="hasMoreReviews" class="pt-4 text-center">
              <button 
                @click="visibleReviewCount += 3"
                class="px-6 py-2.5 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold text-xs rounded-xl border border-slate-200 hover:border-emerald-200 transition-all cursor-pointer inline-flex items-center gap-2 shadow-sm"
              >
                <span>View More Reviews ({{ filteredReviewsList.length - visibleReviewCount }} remaining)</span>
                <ChevronDown class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </template>
    <!-- Map Picker Modal -->
    <div v-if="showMapModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh] md:max-h-[85vh] text-left">
        <!-- Header -->
        <div class="px-6 py-4 bg-gradient-to-r from-emerald-700 to-teal-800 text-white flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <MapPin class="w-5 h-5 text-emerald-350" />
            <h3 class="font-bold text-sm uppercase tracking-wider">Select Location on Map</h3>
          </div>
          <button @click="closeMapModal" class="p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer">
            <X class="w-5 h-5 text-white" />
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-4 flex-grow flex flex-col min-h-0">
          <p class="text-xs text-slate-500 font-medium">Click on the map or drag the marker to pin your library's exact coordinates.</p>
          
          <!-- Search input & Search Button with Live Dropdown -->
          <div class="relative z-[1001]" ref="searchContainerRef">
            <div class="flex items-center gap-2">
              <div class="relative flex-1">
                <input
                  id="picker-search-input"
                  v-model="mapSearchQuery"
                  @input="onSearchInput"
                  @focus="showSearchDropdown = searchResults.length > 0"
                  @keydown.enter.prevent="executeSearchLocation"
                  @keydown.down.prevent="navigateDropdown(1)"
                  @keydown.up.prevent="navigateDropdown(-1)"
                  @keydown.esc="showSearchDropdown = false"
                  type="text"
                  placeholder="Type city, area, or address (e.g. Lahore, Pakistan)..."
                  class="w-full pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-xs text-slate-700 font-semibold bg-slate-50/50"
                  autocomplete="off"
                />
                <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <button
                  v-if="mapSearchQuery"
                  type="button"
                  @click="clearSearch"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  title="Clear search"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                @click="executeSearchLocation"
                :disabled="isSearchingDropdown || mapSearchLoading"
                class="px-4.5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center space-x-1.5 shrink-0 disabled:opacity-50"
              >
                <RefreshCw v-if="isSearchingDropdown || mapSearchLoading" class="w-3.5 h-3.5 animate-spin" />
                <Search v-else class="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </div>

            <!-- Live Location Dropdown Menu -->
            <div
              v-if="showSearchDropdown"
              class="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl shadow-2xl border border-slate-200 z-[1002] overflow-hidden max-h-72 overflow-y-auto text-left"
            >
              <!-- Searching state -->
              <div v-if="isSearchingDropdown || mapSearchLoading" class="p-4 text-center text-xs font-semibold text-slate-500 flex items-center justify-center space-x-2">
                <RefreshCw class="w-4 h-4 animate-spin text-emerald-600" />
                <span>Searching places for "{{ mapSearchQuery }}"...</span>
              </div>

              <!-- Results list -->
              <template v-else-if="searchResults.length > 0">
                <div class="px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Matching Places ({{ searchResults.length }})
                  </span>
                  <span class="text-[10px] text-slate-400">Click a place to position pin</span>
                </div>
                <div
                  v-for="(result, index) in searchResults"
                  :key="index"
                  @mousedown.prevent="selectLocationResult(result)"
                  :class="[
                    'p-3 hover:bg-emerald-50/90 border-b border-slate-50 last:border-none cursor-pointer transition-colors flex items-start space-x-3 group',
                    selectedDropdownIndex === index ? 'bg-emerald-50' : ''
                  ]"
                >
                  <div class="w-7 h-7 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MapPin class="w-3.5 h-3.5" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-bold text-slate-800 truncate group-hover:text-emerald-900">
                      {{ result.display_name.split(',')[0] }}
                    </div>
                    <div class="text-[10px] text-slate-400 font-medium truncate mt-0.5 group-hover:text-slate-600">
                      {{ result.display_name }}
                    </div>
                  </div>
                </div>
              </template>

              <!-- Empty state -->
              <div v-else-if="mapSearchQuery.trim().length >= 2" class="p-5 text-center text-xs text-slate-400">
                <MapPinOff class="w-6 h-6 text-slate-300 mx-auto mb-1.5" />
                <p class="font-bold text-slate-600">No matching places found</p>
                <p class="text-[10px] text-slate-400 mt-0.5">Try searching with a city or country name (e.g. "{{ mapSearchQuery }}, Pakistan")</p>
              </div>
            </div>
          </div>

          <!-- Map Canvas -->
          <div class="relative w-full h-[350px] bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
            <div id="picker-map" style="width: 100%; height: 100%; min-height: 350px;"></div>
          </div>

          <!-- Coordinate Info -->
          <div class="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-700 font-outfit">
            <div class="flex space-x-6">
              <div>
                <span class="text-slate-400 font-medium uppercase tracking-wider block text-[9px] mb-0.5">Latitude</span>
                <span class="font-mono text-sm">{{ tempLatitude !== null ? tempLatitude.toFixed(6) : 'None' }}</span>
              </div>
              <div>
                <span class="text-slate-400 font-medium uppercase tracking-wider block text-[9px] mb-0.5">Longitude</span>
                <span class="font-mono text-sm">{{ tempLongitude !== null ? tempLongitude.toFixed(6) : 'None' }}</span>
              </div>
            </div>
            <button
              type="button"
              @click="detectLocationForMap"
              class="px-3 py-1.5 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 rounded-xl flex items-center space-x-1.5 transition-all text-[11px] cursor-pointer"
            >
              <Navigation class="w-3.5 h-3.5" />
              <span>My Location</span>
            </button>
          </div>
        </div>

        <!-- Actions -->
        <div class="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end space-x-3">
          <button
            @click="closeMapModal"
            class="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold active:scale-98 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            @click="confirmMapLocation"
            class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold active:scale-98 transition-all flex items-center space-x-1.5 shadow-sm shadow-emerald-500/10 cursor-pointer"
          >
            <Save class="w-4 h-4" />
            <span>Confirm Location</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 2D Map Viewer Modal -->
    <Teleport to="body">
      <div 
        v-if="show2DMapModal && currentMapSrc" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 font-outfit"
        @click.self="show2DMapModal = false"
      >
        <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
          <!-- Modal Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
                <Map class="w-5 h-5" />
              </div>
              <div class="text-left">
                <div class="flex items-center space-x-2">
                  <h3 class="text-base font-bold text-slate-800">Library Map</h3>
                  <span 
                    v-if="allDisplayMaps.length > 1"
                    class="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-md font-mono"
                  >
                    Map {{ activeMapIndex + 1 }} of {{ allDisplayMaps.length }}
                  </span>
                </div>
                <p class="text-xs text-slate-500">{{ libraryData.name || 'Library Floor Layout' }}</p>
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
                :href="currentMapSrc" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Open full size in new tab"
                class="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200 bg-white"
              >
                <Maximize2 class="w-4 h-4" />
              </a>
              <button 
                type="button"
                @click="show2DMapModal = false"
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
              v-if="allDisplayMaps.length > 1"
              type="button"
              @click="prevMap"
              class="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 shadow-lg border border-slate-200 transition-all z-10 cursor-pointer"
              title="Previous Map"
            >
              <ChevronLeft class="w-5 h-5" />
            </button>

            <!-- Next Button -->
            <button
              v-if="allDisplayMaps.length > 1"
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
                :src="currentMapSrc" 
                alt="Library 2D Map" 
                class="max-w-full h-auto rounded-xl shadow-md border border-slate-200 select-none object-contain"
              />
            </div>
          </div>

          <!-- Thumbnails Strip (if multiple maps) -->
          <div v-if="allDisplayMaps.length > 1" class="px-6 py-2.5 bg-slate-100/90 border-t border-slate-200 flex items-center space-x-2 overflow-x-auto">
            <span class="text-[11px] font-semibold text-slate-500 mr-1 flex-shrink-0">Maps ({{ allDisplayMaps.length }}):</span>
            <button
              v-for="(item, idx) in allDisplayMaps"
              :key="item.id"
              type="button"
              @click="activeMapIndex = idx; resetZoom();"
              :class="[
                'relative w-12 h-12 rounded-lg border-2 overflow-hidden flex-shrink-0 transition-all cursor-pointer',
                activeMapIndex === idx ? 'border-emerald-600 ring-2 ring-emerald-500/30 scale-105' : 'border-slate-300 opacity-60 hover:opacity-100'
              ]"
              :title="item.title"
            >
              <img :src="item.url" class="w-full h-full object-cover" :alt="item.title" />
              <span class="absolute bottom-0 right-0 px-1 text-[8px] font-bold bg-slate-900/80 text-white rounded-tl">#{{ idx + 1 }}</span>
            </button>
          </div>

          <!-- Modal Footer -->
          <div class="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>2D layout map for desks, zones, and facilities.</span>
            <button 
              type="button"
              @click="show2DMapModal = false"
              class="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue';
import {
  Building2,
  Armchair,
  MapPin,
  MapPinOff,
  Save,
  Wifi,
  Coffee,
  Printer,
  BookOpen,
  Zap,
  Camera,
  RefreshCw,
  Layout,
  Grid,
  Map,
  Wind,
  Lock,
  Info,
  Clock,
  CheckSquare,
  FileText,
  Settings,
  X,
  Navigation,
  Star,
  MessageSquare,
  Search,
  ChevronDown,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Plus,
  Upload
} from 'lucide-vue-next';
import api, { librarianAPI } from '@/shared/services/api';

import { useSwal } from '@/shared/composables/useSwal';
const { showSuccess, showError, showWarning } = useSwal();

const loading = ref(true);
const saving = ref(false);
const activeTab = ref('basic');

const libraryData = ref({
  name: '',
  description: '',
  address: '',
  capacity: 0,
  total_seats: 0,
  current_occupancy: 0,
  latitude: null as number | null,
  longitude: null as number | null,
  seat_layout_mode: 'individual',
  wifi_password: '',
  photo: null as string | null,
  photo_url: null as string | null,
  library_map: null as string | null,
  library_map_url: null as string | null,
  library_map_urls: [] as string[],
  is_sample_map: true
});

const selectedPhoto = ref<File | null>(null);
const photoPreview = ref<string | null>(null);

interface NewMapItem {
  id: string;
  file: File;
  preview: string;
}

const existingMapUrls = ref<string[]>([]);
const newMapFiles = ref<NewMapItem[]>([]);
const show2DMapModal = ref(false);
const mapZoom = ref(1);
const activeMapIndex = ref(0);

const customMapsCount = computed(() => {
  return existingMapUrls.value.length + newMapFiles.value.length;
});

const allDisplayMaps = computed<Array<{ id: string; url: string; isNew: boolean; isSample: boolean; title: string }>>(() => {
  const list: Array<{ id: string; url: string; isNew: boolean; isSample: boolean; title: string }> = [];
  existingMapUrls.value.forEach((url, i) => {
    list.push({
      id: `exist-${i}`,
      url,
      isNew: false,
      isSample: false,
      title: `Map #${i + 1}`
    });
  });
  newMapFiles.value.forEach((item, i) => {
    list.push({
      id: item.id,
      url: item.preview,
      isNew: true,
      isSample: false,
      title: `New Map #${i + 1}`
    });
  });
  return list;
});

const currentActiveMap = computed(() => {
  const list = allDisplayMaps.value;
  if (!list.length) return null;
  return list[activeMapIndex.value] || list[0];
});

const currentMapSrc = computed(() => {
  return currentActiveMap.value ? currentActiveMap.value.url : null;
});

const handleMultipleMapUpload = (event: any) => {
  const files: FileList | null = event.target.files;
  if (!files || files.length === 0) return;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    newMapFiles.value.push({
      id: 'new-' + Math.random().toString(36).substr(2, 9),
      file,
      preview: URL.createObjectURL(file)
    });
  }
  event.target.value = '';
};

const removeExistingMap = (index: number) => {
  existingMapUrls.value.splice(index, 1);
  if (activeMapIndex.value >= allDisplayMaps.value.length) {
    activeMapIndex.value = Math.max(0, allDisplayMaps.value.length - 1);
  }
};

const removeNewMap = (index: number) => {
  const item = newMapFiles.value[index];
  if (item && item.preview) {
    URL.revokeObjectURL(item.preview);
  }
  newMapFiles.value.splice(index, 1);
  if (activeMapIndex.value >= allDisplayMaps.value.length) {
    activeMapIndex.value = Math.max(0, allDisplayMaps.value.length - 1);
  }
};

const open2DMapModal = (index: number = 0) => {
  activeMapIndex.value = Math.max(0, Math.min(index, allDisplayMaps.value.length - 1));
  mapZoom.value = 1;
  show2DMapModal.value = true;
};

const prevMap = () => {
  if (allDisplayMaps.value.length <= 1) return;
  activeMapIndex.value = (activeMapIndex.value - 1 + allDisplayMaps.value.length) % allDisplayMaps.value.length;
  resetZoom();
};

const nextMap = () => {
  if (allDisplayMaps.value.length <= 1) return;
  activeMapIndex.value = (activeMapIndex.value + 1) % allDisplayMaps.value.length;
  resetZoom();
};

const handlePhotoUpload = (event: any) => {
  const file = event.target.files[0];
  if (file) {
    selectedPhoto.value = file;
    photoPreview.value = URL.createObjectURL(file);
  }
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

const contactInfo = ref({
  phone: '',
  email: '',
  website: ''
});

const operatingDays = ref([
  { day: 'Monday', isOpen: true, openTime: '08:00', closeTime: '22:00' },
  { day: 'Tuesday', isOpen: true, openTime: '08:00', closeTime: '22:00' },
  { day: 'Wednesday', isOpen: true, openTime: '08:00', closeTime: '22:00' },
  { day: 'Thursday', isOpen: true, openTime: '08:00', closeTime: '22:00' },
  { day: 'Friday', isOpen: true, openTime: '08:00', closeTime: '22:00' },
  { day: 'Saturday', isOpen: true, openTime: '09:00', closeTime: '20:00' },
  { day: 'Sunday', isOpen: false, openTime: '', closeTime: '' }
]);

const facilitiesList = ref([
  { id: 1, name: 'WiFi', icon: Wifi, available: true },
  { id: 2, name: 'Cafeteria', icon: Coffee, available: false },
  { id: 3, name: 'Printer', icon: Printer, available: true },
  { id: 4, name: 'Reading Room', icon: BookOpen, available: true },
  { id: 5, name: 'Power Outlets', icon: Zap, available: true },
  { id: 6, name: 'Air Conditioning', icon: Wind, available: true },
  { id: 7, name: 'Lockers', icon: Lock, available: false },
  { id: 8, name: 'CCTV', icon: Camera, available: true }
]);

const specialFeatures = ref('');
const rulesText = ref('');
const cancellationPolicy = ref('');

const librarySettings = ref({
  allowBookings: true,
  requireApproval: false,
  allowExtensions: true,
  sendReminders: true,
  allowOverrideRequests: true,
  maxBookingDuration: 4,
  advanceBookingDays: 7,
  minStudyMinutesForStreak: 0
});

const tabs = [
  { value: 'basic', label: 'Basic Info', icon: Info },
  { value: 'hours', label: 'Hours', icon: Clock },
  { value: 'facilities', label: 'Facilities', icon: CheckSquare },
  { value: 'rules', label: 'Rules', icon: FileText },
  { value: 'settings', label: 'Settings', icon: Settings },
  { value: 'reviews', label: 'Reviews & Ratings', icon: Star }
];

const settingsConfig: { key: 'allowBookings' | 'requireApproval' | 'allowExtensions' | 'sendReminders' | 'allowOverrideRequests'; label: string; description: string }[] = [
  { key: 'allowBookings', label: 'Allow Bookings', description: 'Enable students to book seats' },
  { key: 'requireApproval', label: 'Require Approval', description: 'Bookings need librarian approval' },
  { key: 'allowExtensions', label: 'Allow Extensions', description: 'Students can extend their bookings' },
  { key: 'sendReminders', label: 'Send Reminders', description: 'Send booking reminder notifications' },
  { key: 'allowOverrideRequests', label: 'Allow Override Requests', description: 'Enable students to request seat overrides when their level does not match' }
];

const occupancyRate = computed(() => {
  if (!libraryData.value.total_seats) return 0;
  return Math.round((libraryData.value.current_occupancy / libraryData.value.total_seats) * 100);
});

const showMapModal = ref(false);
const tempLatitude = ref<number | null>(null);
const tempLongitude = ref<number | null>(null);
const mapSearchQuery = ref('');
const mapSearchLoading = ref(false);
const searchResults = ref<Array<{ display_name: string; lat: string; lon: string; type?: string }>>([]);
const showSearchDropdown = ref(false);
const isSearchingDropdown = ref(false);
const searchContainerRef = ref<HTMLElement | null>(null);
const selectedDropdownIndex = ref<number>(-1);
let searchDebounceTimer: any = null;

let pickerMap: any = null;
let pickerMarker: any = null;
declare const L: any;

const clearSearch = () => {
  mapSearchQuery.value = '';
  searchResults.value = [];
  showSearchDropdown.value = false;
  selectedDropdownIndex.value = -1;
};

const navigateDropdown = (direction: number) => {
  if (!searchResults.value.length) return;
  showSearchDropdown.value = true;
  const newIndex = selectedDropdownIndex.value + direction;
  if (newIndex >= 0 && newIndex < searchResults.value.length) {
    selectedDropdownIndex.value = newIndex;
  }
};

const searchLocations = async (queryText: string) => {
  const clean = queryText.trim();
  if (clean.length < 2) {
    searchResults.value = [];
    showSearchDropdown.value = false;
    isSearchingDropdown.value = false;
    return;
  }

  isSearchingDropdown.value = true;
  showSearchDropdown.value = true;
  selectedDropdownIndex.value = -1;

  try {
    // 1. Primary: Server-side geocoding proxy (clean, reliable, no CORS issues)
    const response = await api.get('/librarian/library/geocode', {
      params: { q: clean }
    });

    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      searchResults.value = response.data;
      return;
    }
  } catch (backendErr) {
    console.warn('Backend geocode API error, trying client fallbacks:', backendErr);
  }

  // 2. Fallback: Photon by Komoot (OpenStreetMap data with public CORS support)
  try {
    const photonRes = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(clean)}&limit=8`);
    const photonData = await photonRes.json();
    if (photonData?.features && photonData.features.length > 0) {
      searchResults.value = photonData.features.map((f: any) => {
        const p = f.properties || {};
        const coords = f.geometry?.coordinates || [0, 0];
        const name = p.name || '';
        const parts = [name, p.street, p.city || p.county, p.state, p.country].filter(Boolean);
        return {
          display_name: parts.join(', '),
          lat: String(coords[1] || 0),
          lon: String(coords[0] || 0),
          type: p.type || p.osm_value || ''
        };
      });
      return;
    }
  } catch (photonErr) {
    console.warn('Photon fallback error:', photonErr);
  }

  // 3. Fallback: Direct OpenStreetMap Nominatim
  try {
    const nomRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(clean)}&limit=8`);
    const nomData = await nomRes.json();
    if (Array.isArray(nomData)) {
      searchResults.value = nomData;
    }
  } catch (nomErr) {
    console.error('All geocoding services failed:', nomErr);
    searchResults.value = [];
  } finally {
    isSearchingDropdown.value = false;
  }
};

const onSearchInput = () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
  const query = mapSearchQuery.value.trim();

  if (query.length < 2) {
    searchResults.value = [];
    showSearchDropdown.value = false;
    isSearchingDropdown.value = false;
    return;
  }

  searchDebounceTimer = setTimeout(() => {
    searchLocations(query);
  }, 280);
};

const executeSearchLocation = async () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
  const query = mapSearchQuery.value.trim();
  if (!query) {
    showWarning('Search Empty', 'Please enter a city or location to search.');
    return;
  }

  // If user navigated with keyboard arrows and pressed enter
  if (selectedDropdownIndex.value >= 0 && searchResults.value[selectedDropdownIndex.value]) {
    selectLocationResult(searchResults.value[selectedDropdownIndex.value]);
    return;
  }

  mapSearchLoading.value = true;
  await searchLocations(query);
  mapSearchLoading.value = false;

  // Center map on the top result for immediate preview while keeping dropdown list visible
  if (searchResults.value.length > 0) {
    const topResult = searchResults.value[0];
    const lat = parseFloat(topResult.lat);
    const lng = parseFloat(topResult.lon);
    tempLatitude.value = lat;
    tempLongitude.value = lng;
    if (pickerMap && pickerMarker) {
      pickerMap.setView([lat, lng], 15);
      pickerMarker.setLatLng([lat, lng]);
    }
  }
};

const selectLocationResult = (result: { display_name: string; lat: string; lon: string }) => {
  mapSearchQuery.value = result.display_name;
  showSearchDropdown.value = false;

  const lat = parseFloat(result.lat);
  const lng = parseFloat(result.lon);
  tempLatitude.value = lat;
  tempLongitude.value = lng;

  if (pickerMap && pickerMarker) {
    pickerMap.setView([lat, lng], 16);
    pickerMarker.setLatLng([lat, lng]);
  }
  showSuccess('Location Selected', result.display_name.split(',')[0]);
};

const loadLeafletScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof L !== 'undefined') { resolve(); return; }
    
    // Load Leaflet CSS if not present
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Load Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Leaflet map engine'));
    document.head.appendChild(script);
  });
};

const openMapModal = async () => {
  showMapModal.value = true;
  mapSearchQuery.value = '';
  tempLatitude.value = libraryData.value.latitude || 31.5204;
  tempLongitude.value = libraryData.value.longitude || 74.3587;
  await nextTick();
  setTimeout(() => {
    initializePickerMap();
  }, 150);
};

const closeMapModal = () => {
  showMapModal.value = false;
  if (pickerMap) {
    pickerMap.remove();
    pickerMap = null;
  }
  pickerMarker = null;
};

const initializePickerMap = async () => {
  try {
    await loadLeafletScript();
  } catch (error) {
    showError('Map Error', 'Could not load interactive map script.');
    return;
  }
  
  const mapContainer = document.getElementById('picker-map');
  if (!mapContainer) return;

  const initialLat = tempLatitude.value || 31.5204;
  const initialLng = tempLongitude.value || 74.3587;

  if (pickerMap) {
    pickerMap.remove();
    pickerMap = null;
  }

  pickerMap = L.map('picker-map').setView([initialLat, initialLng], 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(pickerMap);

  pickerMarker = L.marker([initialLat, initialLng], {
    draggable: true
  }).addTo(pickerMap);

  pickerMarker.on('dragend', (event: any) => {
    const position = event.target.getLatLng();
    tempLatitude.value = position.lat;
    tempLongitude.value = position.lng;
  });

  pickerMap.on('click', (event: any) => {
    const lat = event.latlng.lat;
    const lng = event.latlng.lng;
    pickerMarker.setLatLng([lat, lng]);
    tempLatitude.value = lat;
    tempLongitude.value = lng;
  });
};

const detectLocationForMap = () => {
  if (!navigator.geolocation) {
    showWarning('Not Supported', 'Geolocation is not supported by your browser');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      tempLatitude.value = lat;
      tempLongitude.value = lng;
      if (pickerMap && pickerMarker) {
        pickerMap.setView([lat, lng], 16);
        pickerMarker.setLatLng([lat, lng]);
      }
      showSuccess('Detected', 'Precise coordinates auto-detected successfully!');
    },
    (error) => {
      console.error('Error getting location:', error);
      showError('Location Error', 'Unable to retrieve your location.');
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
};

const confirmMapLocation = () => {
  if (tempLatitude.value !== null && tempLongitude.value !== null) {
    libraryData.value.latitude = tempLatitude.value;
    libraryData.value.longitude = tempLongitude.value;
    showSuccess('Location Selected', `Coordinates set to ${tempLatitude.value.toFixed(5)}, ${tempLongitude.value.toFixed(5)}`);
    closeMapModal();
  }
};

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    showWarning('Not Supported', 'Geolocation is not supported by your browser');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      libraryData.value.latitude = position.coords.latitude;
      libraryData.value.longitude = position.coords.longitude;
      showSuccess('Success', 'Coordinates auto-detected successfully!');
    },
    (error) => {
      console.error('Error getting location:', error);
      showError('Location Error', 'Unable to retrieve your location. Please enter manually.');
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
};

const fetchLibraryInfo = async () => {
  try {
    loading.value = true;
    const data = await librarianAPI.getLibraryInfo();

    libraryData.value = {
        name: data.name || '',
        description: data.description || '',
        address: data.address || '',
        capacity: data.capacity || 0,
        total_seats: data.total_seats || 0,
        current_occupancy: data.current_occupancy || 0,
        latitude: data.latitude,
        longitude: data.longitude,
        seat_layout_mode: data.seat_layout_mode || 'individual',
        wifi_password: data.wifi_password || '',
        photo: data.photo,
        photo_url: data.photo_url,
        library_map: data.library_map || null,
        library_map_url: data.library_map_url || null,
        library_map_urls: data.library_map_urls || [],
        is_sample_map: !!data.is_sample_map
    };

    if (data.is_sample_map) {
      existingMapUrls.value = [];
    } else if (Array.isArray(data.library_map_urls) && data.library_map_urls.length > 0) {
      existingMapUrls.value = data.library_map_urls.filter((u: string) => !u.includes('sample-library-map'));
    } else if (data.library_map) {
      try {
        const decoded = JSON.parse(data.library_map);
        if (Array.isArray(decoded)) {
          existingMapUrls.value = decoded
            .filter((p: string) => !p.includes('sample-library-map'))
            .map((p: string) => p.startsWith('http') ? p : '/storage/' + p.replace(/^\/?storage\/?/, ''));
        } else if (!data.library_map.includes('sample-library-map')) {
          existingMapUrls.value = ['/storage/' + data.library_map.replace(/^\/?storage\/?/, '')];
        } else {
          existingMapUrls.value = [];
        }
      } catch (e) {
        if (!data.library_map.includes('sample-library-map')) {
          existingMapUrls.value = ['/storage/' + data.library_map.replace(/^\/?storage\/?/, '')];
        } else {
          existingMapUrls.value = [];
        }
      }
    } else {
      existingMapUrls.value = [];
    }

    newMapFiles.value = [];

    if (data.contact_info) {
        contactInfo.value = { ...contactInfo.value, ...data.contact_info };
    }

    if (data.operating_days && Array.isArray(data.operating_days)) {
        operatingDays.value = data.operating_days;
    }

    if (data.facilities && Array.isArray(data.facilities)) {
        facilitiesList.value.forEach(f => {
            f.available = data.facilities.includes(f.name);
        });
    }

    specialFeatures.value = data.special_features?.additional || '';

    if (data.rules) {
        rulesText.value = Array.isArray(data.rules.general) ? data.rules.general.join('\n') : '';
        cancellationPolicy.value = data.rules.cancellation || '';
    }

    if (data.special_features?.settings) {
        librarySettings.value = { ...librarySettings.value, ...data.special_features.settings };
    }

  } catch (error) {
    console.error('Error fetching library info:', error);
    showError('Load Failed', 'Failed to load library information');
  } finally {
    loading.value = false;
  }
};

const saveChanges = async () => {
  try {
    saving.value = true;

    const formData = new FormData();
    formData.append('name', libraryData.value.name);
    formData.append('description', libraryData.value.description || '');
    formData.append('address', libraryData.value.address);
    formData.append('capacity', libraryData.value.capacity.toString());
    if (libraryData.value.latitude) formData.append('latitude', libraryData.value.latitude.toString());
    if (libraryData.value.longitude) formData.append('longitude', libraryData.value.longitude.toString());
    formData.append('seat_layout_mode', libraryData.value.seat_layout_mode);
    formData.append('wifi_password', libraryData.value.wifi_password || '');
    formData.append('contact_info', JSON.stringify(contactInfo.value));
    formData.append('operating_days', JSON.stringify(operatingDays.value));
    formData.append('facilities', JSON.stringify(facilitiesList.value.filter(f => f.available).map(f => f.name)));
    formData.append('rules', JSON.stringify({
        general: rulesText.value.split('\n').filter(r => r.trim()),
        cancellation: cancellationPolicy.value
    }));
    formData.append('special_features', JSON.stringify({
        additional: specialFeatures.value,
        settings: librarySettings.value
    }));

    if (selectedPhoto.value) {
      formData.append('photo', selectedPhoto.value);
    }

    // Retained server maps
    formData.append('existing_maps', JSON.stringify(existingMapUrls.value));

    // Newly added maps
    newMapFiles.value.forEach(item => {
      formData.append('library_maps[]', item.file);
    });

    if (newMapFiles.value.length === 1 && existingMapUrls.value.length === 0) {
      formData.append('library_map', newMapFiles.value[0].file);
    }

    await librarianAPI.updateLibraryInfo(formData);
    localStorage.setItem('smartlib_active_layout_mode', libraryData.value.seat_layout_mode);
    showSuccess('Saved!', 'Library information updated successfully');

    selectedPhoto.value = null;
    photoPreview.value = null;
    newMapFiles.value = [];

    fetchLibraryInfo();
  } catch (error: any) {
    console.error('Error updating library info:', error);
    let msg = 'Failed to update library information';
    if (error.response?.data?.errors) {
      const errList = Object.values(error.response.data.errors).flat().join(' ');
      msg = errList || error.response?.data?.message || msg;
    } else if (error.response?.data?.message) {
      msg = error.response.data.message;
    }
    showError('Save Failed', msg);
  } finally {
    saving.value = false;
  }
};

const reviewsLoading = ref(false);
const reviewsData = ref({
  average_rating: 0,
  total_reviews: 0,
  rating_breakdown: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 } as Record<string | number, number>,
  reviews: [] as any[]
});
const reviewSearch = ref('');
const reviewRatingFilter = ref<string | number>('all');
const reviewSortMode = ref<'newest' | 'popular' | 'lowest'>('newest');
const visibleReviewCount = ref(3);

const getStarPercent = (star: number) => {
  if (!reviewsData.value.total_reviews) return 0;
  const count = reviewsData.value.rating_breakdown[star] || 0;
  return Math.round((count / reviewsData.value.total_reviews) * 100);
};

const fetchReviews = async () => {
  try {
    reviewsLoading.value = true;
    const res = await librarianAPI.getReviews();
    reviewsData.value = {
      average_rating: res.average_rating || 0,
      total_reviews: res.total_reviews || 0,
      rating_breakdown: res.rating_breakdown || { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
      reviews: res.reviews || []
    };
  } catch (err) {
    console.error('Failed to fetch library reviews:', err);
  } finally {
    reviewsLoading.value = false;
  }
};

const filteredReviewsList = computed(() => {
  let list = [...(reviewsData.value.reviews || [])];

  if (reviewRatingFilter.value !== 'all') {
    const targetRating = Number(reviewRatingFilter.value);
    list = list.filter(r => Number(r.rating) === targetRating);
  }

  if (reviewSearch.value) {
    const q = reviewSearch.value.toLowerCase();
    list = list.filter(r => {
      const name = r.user?.name?.toLowerCase() || '';
      const crn = r.user?.crn?.toLowerCase() || '';
      const comment = r.comment?.toLowerCase() || '';
      return name.includes(q) || crn.includes(q) || comment.includes(q);
    });
  }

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

const displayedReviewsList = computed(() => {
  return filteredReviewsList.value.slice(0, visibleReviewCount.value);
});

const hasMoreReviews = computed(() => {
  return visibleReviewCount.value < filteredReviewsList.value.length;
});

watch(activeTab, (newTab) => {
  if (newTab === 'reviews') {
    fetchReviews();
  }
});

const handleClickOutsideSearch = (e: MouseEvent) => {
  if (searchContainerRef.value && !searchContainerRef.value.contains(e.target as Node)) {
    showSearchDropdown.value = false;
  }
};

onMounted(() => {
  fetchLibraryInfo();
  fetchReviews();
  document.addEventListener('click', handleClickOutsideSearch);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutsideSearch);
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

.font-outfit {
  font-family: 'Outfit', sans-serif;
}
</style>

<template>
  <div class="p-6 space-y-6 font-outfit">
    <!-- Top Header Bar: Tabs (Left) & Time Frame Filter (Right) -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <!-- Tab Switcher -->
      <div class="flex items-center space-x-1.5 bg-slate-100 rounded-xl p-1 w-fit">
        <button
          @click="activeSubView = 'bookings'"
          :class="[
            'px-5 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center space-x-2 border border-transparent',
            activeSubView === 'bookings'
              ? 'bg-white text-emerald-700 shadow-sm border-slate-200/40'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          <Armchair class="w-4 h-4" />
          <span>Bookings List</span>
        </button>
        <button
          @click="activeSubView = 'override_requests'"
          :class="[
            'px-5 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center space-x-2 border border-transparent',
            activeSubView === 'override_requests'
              ? 'bg-white text-emerald-700 shadow-sm border-slate-200/40'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          <ShieldAlert class="w-4 h-4" />
          <span>Override Requests</span>
        </button>
      </div>

      <!-- Time Frame Dropdown on Top Right Header -->
      <div class="flex items-center gap-2">
        <TimeFrameSelector
          v-if="activeSubView === 'bookings'"
          v-model="timeRange"
          color="emerald"
          @change="handleTimeRangeChange"
        />
        <TimeFrameSelector
          v-else
          v-model="overrideTimeRange"
          color="emerald"
          @change="handleOverrideTimeRangeChange"
        />

        <!-- Custom Date Inputs (when Custom Range selected) -->
        <div v-if="activeSubView === 'bookings' && timeRange === 'custom'" class="flex items-center gap-1.5">
          <input 
            type="date" 
            v-model="fromDate" 
            @change="fetchBookings(1)" 
            class="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
          />
          <span class="text-xs text-slate-400 font-bold">to</span>
          <input 
            type="date" 
            v-model="toDate" 
            @change="fetchBookings(1)" 
            class="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
          />
        </div>
        <div v-if="activeSubView === 'override_requests' && overrideTimeRange === 'custom'" class="flex items-center gap-1.5">
          <input 
            type="date" 
            v-model="overrideFromDate" 
            @change="fetchOverrideRequests(1)" 
            class="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
          />
          <span class="text-xs text-slate-400 font-bold">to</span>
          <input 
            type="date" 
            v-model="overrideToDate" 
            @change="fetchOverrideRequests(1)" 
            class="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
          />
        </div>

        <!-- Refresh Icon Button -->
        <button
          @click="refreshData"
          class="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer shadow-sm flex items-center justify-center"
          title="Refresh List"
        >
          <RefreshCw :class="['w-4 h-4 text-slate-500', (loading || loadingOverrides) ? 'animate-spin text-emerald-600' : '']" />
        </button>
      </div>
    </div>

    <!-- Bookings List View -->
    <div v-if="activeSubView === 'bookings'" class="space-y-6">
      <!-- Search & Status Filter Header -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div class="flex flex-col sm:flex-row items-center gap-3">
          <!-- Search bar -->
          <div class="relative flex-1 w-full text-left">
            <Search class="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search student by name or CRN..."
              class="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-655 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none placeholder-slate-400"
              @input="debounceSearch"
            />
          </div>

          <!-- Status filter dropdown -->
          <select
            v-model="activeFilter"
            @change="fetchBookings(1)"
            class="w-full sm:w-56 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-655 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none cursor-pointer"
          >
            <option value="all">All Statuses ({{ stats.all || 0 }})</option>
            <option value="active">Active ({{ stats.active || 0 }})</option>
            <option value="pending">Pending ({{ stats.pending || 0 }})</option>
            <option value="completed">Completed ({{ stats.completed || 0 }})</option>
            <option value="cancelled">Cancelled ({{ stats.cancelled || 0 }})</option>
          </select>
        </div>
      </div>

      <!-- Bookings Table Container -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div v-if="loading" class="p-16 flex flex-col items-center justify-center">
          <RefreshCw class="w-10 h-10 text-emerald-600 animate-spin mb-4" />
          <p class="text-slate-500 font-semibold uppercase tracking-wider text-xs animate-pulse">Loading reservations...</p>
        </div>
        <div v-else-if="bookings.length === 0" class="p-16 text-center text-slate-400">
          <Search class="w-10 h-10 text-slate-200 mx-auto mb-4" />
          <p class="text-xs font-bold uppercase tracking-widest text-slate-400">No bookings found for the selected range</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full divide-y divide-gray-100">
            <thead class="bg-gray-50/50">
              <tr>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Student
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Seat & Floor
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Date & Time
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Status
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Activity Logs
                </th>
                <th class="px-6 py-4 text-right text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 bg-white">
              <tr
                v-for="booking in bookings"
                :key="booking.id"
                class="hover:bg-slate-50/50 transition-colors"
              >
                <!-- Student Profile Column -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm">
                      <img 
                        v-if="booking.user?.profile_picture" 
                        :src="getProfilePictureUrl(booking.user.profile_picture)" 
                        class="w-full h-full object-cover rounded-lg" 
                      />
                      <div v-else class="w-full h-full flex items-center justify-center bg-emerald-50 border border-emerald-600 rounded-lg text-emerald-600 font-bold text-sm">
                        {{ booking.user?.name?.charAt(0).toUpperCase() }}
                      </div>
                    </div>
                    <div class="text-left">
                      <div class="text-sm font-medium text-slate-700">{{ booking.user?.name }}</div>
                      <div class="text-[10px] text-slate-400 font-semibold tracking-wide mt-0.5 uppercase">CRN: {{ booking.user?.crn || 'N/A' }}</div>
                    </div>
                  </div>
                </td>

                <!-- Seat & Floor Location Column -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <div class="flex items-center space-x-2 text-xs font-semibold text-slate-600">
                    <MapPin class="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span class="font-semibold text-slate-800">Seat {{ booking.seat?.seat_number }}</span>
                    <span class="text-[10px] text-slate-400 font-semibold bg-slate-50 px-2 py-0.5 border border-gray-200 rounded-md">
                      {{ booking.seat?.floor?.name }}
                    </span>
                  </div>
                </td>

                <!-- Date & Time Window Column -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <div class="text-xs font-semibold text-slate-800">{{ formatDate(booking.booking_time) }}</div>
                  <div class="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider">
                    {{ formatTime(booking.booking_time) }} - {{ formatTime(booking.scheduled_end_time) }}
                  </div>
                </td>

                <!-- Status Column -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <span
                    :class="[
                      'px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1.5 uppercase',
                      getStatusClass(booking.status)
                    ]"
                  >
                    <span :class="[
                      'w-1.5 h-1.5 rounded-full',
                      booking.status === 'checked_in' ? 'bg-green-500' :
                      booking.status === 'booked' ? 'bg-orange-500' :
                      booking.status === 'checked_out' ? 'bg-blue-500' : 'bg-red-500'
                    ]"></span>
                    {{ formatStatus(booking.status) }}
                  </span>
                </td>

                <!-- Activity Logs (Duration / Expiry) -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <div v-if="booking.status === 'checked_in'" class="text-xs font-bold text-slate-700 flex items-center space-x-1">
                    <UserCheck class="w-4 h-4 text-emerald-600" />
                    <span>Checked-in at {{ formatTime(booking.check_in_time) }}</span>
                  </div>
                  <div v-else-if="booking.status === 'checked_out'" class="text-xs font-bold text-slate-700 flex items-center space-x-1">
                    <LogOut class="w-4 h-4 text-red-600" />
                    <span>Checked-out at {{ formatTime(booking.check_out_time) }}</span>
                  </div>
                  <div v-else-if="booking.status === 'booked'" class="text-xs font-bold text-slate-500 flex items-center space-x-1">
                    <Calendar class="w-4 h-4 text-amber-500" />
                    <span>Reserved for {{ formatTime(booking.booking_time) }}</span>
                  </div>
                  <div v-else class="text-xs font-semibold text-slate-400">
                    --
                  </div>
                </td>

                <!-- Action Button Column -->
                <td class="px-6 py-4 whitespace-nowrap text-right text-xs font-medium">
                  <div class="flex items-center justify-end space-x-2.5">
                    <button
                      @click="viewBookingDetails(booking)"
                      class="p-2 text-slate-655 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50/50 rounded-xl transition-all border border-slate-100 cursor-pointer shadow-sm"
                      title="View Details"
                    >
                      <Eye class="w-4 h-4" />
                    </button>
                    <button
                      v-if="booking.status === 'booked'"
                      @click="handleCheckIn(booking.id)"
                      class="p-2 text-slate-655 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50/50 rounded-xl transition-all border border-slate-100 cursor-pointer shadow-sm"
                      title="Check In"
                    >
                      <UserCheck class="w-4 h-4" />
                    </button>
                    <button
                      v-if="booking.status === 'checked_in'"
                      @click="handleCheckOut(booking.id)"
                      class="p-2 text-slate-655 hover:text-red-700 bg-slate-50 hover:bg-red-100/50 rounded-xl transition-all border border-slate-100 cursor-pointer shadow-sm"
                      title="Check Out"
                    >
                      <LogOut class="w-4 h-4" />
                    </button>
                    <button
                      v-if="booking.status === 'booked'"
                      @click="handleCancel(booking.id)"
                      class="p-2 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-100/50 rounded-xl shadow-sm transition-all cursor-pointer"
                      title="Cancel Booking"
                    >
                      <XCircle class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <!-- Pagination controls with Per Page Select -->
        <div v-if="pagination.total > 0" class="px-6 py-4 bg-gray-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 font-outfit text-xs font-semibold text-slate-500">
          <div class="flex items-center space-x-3">
            <span>Showing {{ pagination.from || 0 }} to {{ pagination.to || 0 }} of {{ pagination.total }} entries</span>
            
            <!-- Items per page dropdown -->
            <div class="relative flex items-center space-x-1.5 border-l border-slate-200 pl-3">
              <span class="text-slate-400 font-medium">Show</span>
              <select
                v-model="perPage"
                @change="fetchBookings(1)"
                class="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none cursor-pointer shadow-2xs"
              >
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span class="text-slate-400 font-medium">per page</span>
            </div>
          </div>

          <div class="flex items-center space-x-2">
            <button
              @click="fetchBookings(pagination.current_page - 1)"
              :disabled="pagination.current_page === 1"
              class="px-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
            >
              Previous
            </button>

            <!-- Page Number Buttons -->
            <div class="flex items-center space-x-1">
              <button
                v-for="p in visiblePages"
                :key="p"
                @click="typeof p === 'number' && fetchBookings(p)"
                :disabled="typeof p !== 'number'"
                :class="[
                  'px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer',
                  p === pagination.current_page
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : typeof p === 'number'
                    ? 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    : 'bg-transparent text-slate-400 cursor-default'
                ]"
              >
                {{ p }}
              </button>
            </div>

            <button
              @click="fetchBookings(pagination.current_page + 1)"
              :disabled="pagination.current_page === pagination.last_page"
              class="px-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Override Requests View -->
    <div v-else-if="activeSubView === 'override_requests'" class="space-y-6 animate-fade-in">
      <!-- Override Requests Master Control Card -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center space-x-3.5 text-left w-full sm:w-auto">
          <div :class="[
            'w-11 h-11 rounded-2xl flex items-center justify-center transition-colors flex-shrink-0',
            overrideRequestsEnabled ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
          ]">
            <ShieldAlert class="w-5 h-5" />
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <h3 class="text-sm font-bold text-slate-800">Seat Override Requests</h3>
              <span :class="[
                'text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider',
                overrideRequestsEnabled ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
              ]">
                {{ overrideRequestsEnabled ? 'ON / Active' : 'OFF / Disabled' }}
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5">
              {{ overrideRequestsEnabled 
                  ? 'Students can request seat overrides when their level seats are occupied (enforced within matching gender sections only).' 
                  : 'Override requests are turned OFF. Students cannot submit override requests via web or mobile app.' }}
            </p>
          </div>
        </div>

        <div class="flex items-center space-x-3 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <span class="text-xs font-bold text-slate-600">{{ overrideRequestsEnabled ? 'Enabled' : 'Disabled' }}</span>
          <label class="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              :checked="overrideRequestsEnabled" 
              @change="toggleOverrideFeature" 
              :disabled="togglingOverride" 
              class="sr-only peer"
            >
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600 peer-disabled:opacity-50"></div>
          </label>
        </div>
      </div>

      <!-- Search & Status Filter Header for Override Requests -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div class="flex flex-col sm:flex-row items-center gap-3">
          <!-- Search bar -->
          <div class="relative flex-1 w-full text-left">
            <Search class="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              v-model="overrideSearchQuery"
              type="text"
              placeholder="Search override request by student..."
              class="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-655 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none placeholder-slate-400"
              @input="debounceOverrideSearch"
            />
          </div>

          <!-- Status filter dropdown -->
          <select
            v-model="overrideStatusFilter"
            @change="fetchOverrideRequests(1)"
            class="w-full sm:w-56 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-655 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <!-- Table Container for Override Requests -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden text-left">
        <div v-if="loadingOverrides" class="p-16 flex flex-col items-center justify-center">
          <RefreshCw class="w-10 h-10 text-emerald-600 animate-spin mb-4" />
          <p class="text-slate-500 font-semibold uppercase tracking-wider text-xs animate-pulse">Loading override requests...</p>
        </div>
        <div v-else-if="overrideRequests.length === 0" class="p-16 text-center text-slate-400">
          <ShieldAlert class="w-10 h-10 text-slate-200 mx-auto mb-4" />
          <p class="text-xs font-bold uppercase tracking-widest text-slate-400">No override requests found for the selected range</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full divide-y divide-gray-100">
            <thead class="bg-gray-50/50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Student</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Student Level</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Target Seat</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Seat Level</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Requested Date</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Status</th>
                <th class="px-6 py-4 text-right text-xs font-semibold text-slate-400 uppercase tracking-widest font-bold">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 bg-white">
              <tr v-for="req in overrideRequests" :key="req.id" class="hover:bg-slate-50/50 transition-colors">
                <!-- Student Details -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm">
                      <img v-if="req.user?.profile_picture" :src="getProfilePictureUrl(req.user.profile_picture)" class="w-full h-full object-cover rounded-lg" />
                      <div v-else class="w-full h-full flex items-center justify-center bg-emerald-50 border border-emerald-600 rounded-lg text-emerald-600 font-bold text-sm">
                        {{ req.user?.name?.charAt(0).toUpperCase() }}
                      </div>
                    </div>
                    <div class="text-left">
                      <div class="text-sm font-medium text-slate-700">{{ req.user?.name }}</div>
                      <div class="text-[10px] text-slate-400 font-semibold tracking-wide mt-0.5 uppercase">CRN: {{ req.user?.crn || 'N/A' }}</div>
                    </div>
                  </div>
                </td>
                <!-- Student Academic Level -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <span class="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-50 border border-blue-100 text-blue-700">
                    {{ req.user?.ca_level || req.user_level || 'N/A' }}
                  </span>
                </td>
                <!-- Target Seat & Section -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <div class="space-y-0.5">
                    <div class="flex items-center space-x-2 text-xs font-semibold text-slate-600">
                      <MapPin class="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span class="font-semibold text-slate-800">Seat {{ req.seat?.seat_number }}</span>
                      <span class="text-[10px] text-slate-400 font-semibold bg-slate-50 px-2 py-0.5 border border-gray-200 rounded-md">
                        {{ req.seat?.floor?.name }}
                      </span>
                    </div>
                    <div class="text-[11px] text-slate-500 font-medium pl-6">
                      <span class="font-semibold text-slate-700">{{ req.seat?.seat_section?.name || 'Section N/A' }}</span>
                      <span v-if="req.seat?.seat_subsection?.name" class="text-slate-400 font-normal">
                        • {{ req.seat?.seat_subsection?.name }}
                      </span>
                    </div>
                  </div>
                </td>
                <!-- Restricted Seat Academic Level -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <span class="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 border border-purple-100 text-purple-700">
                    {{ req.seat?.seat_subsection?.academic_level && req.seat?.seat_subsection?.academic_level !== 'all' ? req.seat.seat_subsection.academic_level : (req.seat?.seat_section?.academic_level || 'All Levels') }}
                  </span>
                </td>
                <!-- Requested date -->
                <td class="px-6 py-4 whitespace-nowrap text-left text-xs font-semibold text-slate-600">
                  {{ formatDate(req.created_at) }}
                </td>
                <!-- Status -->
                <td class="px-6 py-4 whitespace-nowrap text-left">
                  <span :class="[
                    'px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border inline-flex items-center gap-1',
                    req.status === 'approved' ? 'bg-green-50 border-green-100 text-green-700' :
                    req.status === 'rejected' ? 'bg-red-50 border-red-100 text-red-700' :
                    'bg-amber-50 border-amber-100 text-amber-700'
                  ]">
                    <span :class="['w-1.5 h-1.5 rounded-full', req.status === 'approved' ? 'bg-green-500' : req.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500']"></span>
                    {{ req.status }}
                  </span>
                </td>
                <!-- Actions -->
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div v-if="req.status === 'pending'" class="flex items-center justify-end space-x-2">
                    <button
                      @click="handleOverrideAction(req.id, 'approve')"
                      class="px-3 py-1.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm cursor-pointer transition-all"
                    >
                      Approve
                    </button>
                    <button
                      @click="handleOverrideAction(req.id, 'reject')"
                      class="px-3 py-1.5 text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-150 rounded-lg shadow-sm cursor-pointer transition-all"
                    >
                      Reject
                    </button>
                  </div>
                  <div v-else class="text-xs text-slate-400 font-bold uppercase italic pr-4">
                    Processed
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Override Requests Pagination controls with Per Page Select -->
        <div v-if="overridePagination.total > 0" class="px-6 py-4 bg-gray-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 font-outfit text-xs font-semibold text-slate-500">
          <div class="flex items-center space-x-3">
            <span>Showing {{ overridePagination.from || 0 }} to {{ overridePagination.to || 0 }} of {{ overridePagination.total }} entries</span>
            
            <!-- Items per page dropdown -->
            <div class="relative flex items-center space-x-1.5 border-l border-slate-200 pl-3">
              <span class="text-slate-400 font-medium">Show</span>
              <select
                v-model="overridePerPage"
                @change="fetchOverrideRequests(1)"
                class="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none cursor-pointer shadow-2xs"
              >
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span class="text-slate-400 font-medium">per page</span>
            </div>
          </div>

          <div class="flex items-center space-x-2">
            <button
              @click="fetchOverrideRequests(overridePagination.current_page - 1)"
              :disabled="overridePagination.current_page === 1"
              class="px-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
            >
              Previous
            </button>

            <!-- Page Number Buttons -->
            <div class="flex items-center space-x-1">
              <button
                v-for="p in overrideVisiblePages"
                :key="p"
                @click="typeof p === 'number' && fetchOverrideRequests(p)"
                :disabled="typeof p !== 'number'"
                :class="[
                  'px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer',
                  p === overridePagination.current_page
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : typeof p === 'number'
                    ? 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    : 'bg-transparent text-slate-400 cursor-default'
                ]"
              >
                {{ p }}
              </button>
            </div>

            <button
              @click="fetchOverrideRequests(overridePagination.current_page + 1)"
              :disabled="overridePagination.current_page === overridePagination.last_page"
              class="px-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-2xs cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Booking Details Dialog -->
    <div v-if="selectedBooking" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 border border-gray-200">
        <!-- Dialog Header -->
        <div class="p-6 border-b border-gray-100 flex items-center justify-between text-left">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100/50 flex-shrink-0">
              <Calendar class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-base font-bold text-slate-800 leading-snug">Booking Details</h2>
              <p class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Booking identification #{{ selectedBooking.id }}</p>
            </div>
          </div>
          <button @click="selectedBooking = null" class="p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
            <X class="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <!-- Dialog Body Content -->
        <div class="p-6 space-y-5 text-left font-outfit text-slate-700">
          <!-- Student Profile Details -->
          <div class="flex items-center space-x-3.5 pb-4 border-b border-gray-100">
            <div class="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm">
              <img v-if="selectedBooking.user?.profile_picture" :src="getProfilePictureUrl(selectedBooking.user.profile_picture)" class="w-full h-full object-cover rounded-xl" />
              <div v-else class="w-full h-full flex items-center justify-center bg-emerald-50 border border-emerald-600 rounded-xl text-emerald-600 font-bold text-base">
                {{ selectedBooking.user?.name?.charAt(0).toUpperCase() }}
              </div>
            </div>
            <div>
              <h4 class="font-bold text-slate-700 text-sm leading-snug">{{ selectedBooking.user?.name || 'N/A' }}</h4>
              <p class="text-[11px] text-slate-400 font-semibold mt-0.5">{{ selectedBooking.user?.email || 'N/A' }}</p>
              <p class="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5 uppercase">CRN: {{ selectedBooking.user?.crn || 'N/A' }}</p>
            </div>
          </div>

          <!-- Seat Assignment Details -->
          <div class="grid grid-cols-2 gap-4 pb-4 border-b border-gray-100">
            <div>
              <span class="text-slate-400 font-semibold block text-[9px] uppercase tracking-wider">Seat Assigned</span>
              <span class="font-bold text-slate-700 text-sm">Seat {{ selectedBooking.seat?.seat_number || 'N/A' }}</span>
            </div>
            <div>
              <span class="text-slate-400 font-semibold block text-[9px] uppercase tracking-wider">Location</span>
              <span class="font-semibold text-slate-700 text-xs">{{ selectedBooking.seat?.floor?.name || 'N/A' }}</span>
            </div>
          </div>

          <!-- Reservation Dates & Hours -->
          <div class="pb-4 border-b border-gray-100 space-y-2">
            <div>
              <span class="text-slate-400 font-semibold block text-[9px] uppercase tracking-wider">Reservation Date</span>
              <span class="font-semibold text-slate-700 text-xs">{{ formatDate(selectedBooking.booking_time) }}</span>
            </div>
            <div>
              <span class="text-slate-400 font-semibold block text-[9px] uppercase tracking-wider">Scheduled Window</span>
              <span class="font-semibold text-slate-700 text-xs">
                {{ formatTime(selectedBooking.booking_time) }} - {{ formatTime(selectedBooking.scheduled_end_time) }}
              </span>
            </div>
          </div>

          <!-- Check-in Activity & Status Timings -->
          <div class="space-y-2.5 pb-1">
            <span class="text-slate-400 font-semibold block text-[9px] uppercase tracking-wider">Status & Timings</span>
            <div>
              <span :class="[
                'text-[9px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border bg-white',
                selectedBooking.status === 'checked_in' ? 'bg-green-50 text-green-700 border-green-200' :
                selectedBooking.status === 'booked' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                selectedBooking.status === 'checked_out' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                selectedBooking.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                'bg-slate-50 border-slate-200 text-slate-505'
              ]">
                {{ formatStatus(selectedBooking.status) }}
              </span>
            </div>
            <div class="text-[11px] text-slate-500 font-semibold space-y-1.5 pt-1">
              <p v-if="selectedBooking.check_in_time">Checked In: <span class="font-bold text-slate-700">{{ formatTime(selectedBooking.check_in_time) }}</span></p>
              <p v-if="selectedBooking.check_out_time">Checked Out: <span class="font-bold text-slate-700">{{ formatTime(selectedBooking.check_out_time) }}</span></p>
            </div>
          </div>

          <!-- Quick Action buttons in Details -->
          <div class="pt-4 flex items-center space-x-3 border-t border-gray-100">
            <button
              v-if="selectedBooking.status === 'booked'"
              @click="handleCheckIn(selectedBooking.id); selectedBooking = null"
              class="flex-1 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
            >
              Check In Student
            </button>
            <button
              v-if="selectedBooking.status === 'checked_in'"
              @click="handleCheckOut(selectedBooking.id); selectedBooking = null"
              class="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-750 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
            >
              Check Out Student
            </button>
            <button
              type="button"
              @click="selectedBooking = null"
              class="flex-1 px-4 py-2.5 border border-slate-200 text-slate-505 font-bold rounded-xl hover:bg-slate-50 transition-colors text-xs cursor-pointer text-center"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import {
  Search,
  MapPin,
  UserCheck,
  LogOut,
  Eye,
  XCircle,
  X,
  Calendar,
  ChevronDown,
  RefreshCw,
  Armchair,
  ShieldAlert
} from 'lucide-vue-next';
import { librarianAPI } from '@/shared/services/api';
import TimeFrameSelector from '@/shared/components/TimeFrameSelector.vue';
import { format } from 'date-fns';
import { useSwal } from '@/shared/composables/useSwal';

const { showError, showSuccess, showConfirm } = useSwal();
const route = useRoute();

interface BookingStats {
  [key: string]: number;
  all: number;
  active: number;
  pending: number;
  completed: number;
  cancelled: number;
}

interface Booking {
  id: number;
  user?: {
    name?: string;
    profile_picture?: string;
    crn?: string;
    email?: string;
  };
  seat?: {
    seat_number?: string | number;
    floor?: {
      name?: string;
    };
  };
  booking_time: string;
  scheduled_end_time: string;
  status: string;
  check_in_time?: string;
  check_out_time?: string;
}

const todayStr = format(new Date(), 'yyyy-MM-dd');

const loading = ref(false);
const activeSubView = ref<'bookings' | 'override_requests'>('bookings');
const overrideRequests = ref<any[]>([]);
const loadingOverrides = ref(false);
const bookings = ref<Booking[]>([]);
const stats = ref<BookingStats>({
  all: 0,
  active: 0,
  pending: 0,
  completed: 0,
  cancelled: 0
});

// Bookings Filters & Pagination
const activeFilter = ref('all');
const searchQuery = ref('');
const timeRange = ref('today');
const fromDate = ref(todayStr);
const toDate = ref(todayStr);
const perPage = ref('20');
const selectedBooking = ref<any>(null);

const getTimeRangeLabel = (val: string) => {
  const map: Record<string, string> = {
    today: 'Today',
    yesterday: 'Yesterday',
    this_month: 'This Month',
    last_month: 'Last Month',
    this_year: 'This Year',
    custom: 'Custom Range',
    all: 'All Time'
  };
  return map[val] || 'Today';
};

const pagination = ref({
  current_page: 1,
  last_page: 1,
  total: 0,
  from: 0,
  to: 0
});

// Override Requests Filters & Pagination
const overrideRequestsEnabled = ref(true);
const togglingOverride = ref(false);
const overrideSearchQuery = ref('');
const overrideTimeRange = ref('today');
const overrideFromDate = ref(todayStr);
const overrideToDate = ref(todayStr);
const overrideStatusFilter = ref('all');
const overridePerPage = ref('20');

const overridePagination = ref({
  current_page: 1,
  last_page: 1,
  total: 0,
  from: 0,
  to: 0
});

const handleTimeRangeChange = () => {
  fetchBookings(1);
};

const handleOverrideTimeRangeChange = () => {
  fetchOverrideRequests(1);
};

const refreshData = () => {
  if (activeSubView.value === 'override_requests') {
    fetchOverrideRequests(overridePagination.value.current_page);
  } else {
    fetchBookings(pagination.value.current_page);
    fetchStats();
  }
};

const fetchBookings = async (page = 1) => {
  loading.value = true;
  try {
    const params: any = {
      page,
      status: activeFilter.value,
      search: searchQuery.value,
      time_range: timeRange.value,
      per_page: perPage.value
    };
    if (timeRange.value === 'custom' && fromDate.value && toDate.value) {
      params.from_date = fromDate.value;
      params.to_date = toDate.value;
    }
    const response = await librarianAPI.getBookings(params);
    bookings.value = response.data || [];
    pagination.value = {
      current_page: response.current_page || 1,
      last_page: response.last_page || 1,
      total: response.total || 0,
      from: response.from || 0,
      to: response.to || 0
    };
  } catch (error) {
    console.error('Error fetching bookings:', error);
  } finally {
    loading.value = false;
  }
};

const fetchStats = async () => {
  try {
    stats.value = await librarianAPI.getBookingStats();
  } catch (error) {
    console.error('Error fetching booking stats:', error);
  }
};

let searchTimeout: any = null;
const debounceSearch = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    fetchBookings(1);
  }, 400);
};

let overrideSearchTimeout: any = null;
const debounceOverrideSearch = () => {
  if (overrideSearchTimeout) clearTimeout(overrideSearchTimeout);
  overrideSearchTimeout = setTimeout(() => {
    fetchOverrideRequests(1);
  }, 400);
};

const visiblePages = computed(() => {
  const total = pagination.value.last_page;
  const current = pagination.value.current_page;
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | string)[] = [1];
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
});

const overrideVisiblePages = computed(() => {
  const total = overridePagination.value.last_page;
  const current = overridePagination.value.current_page;
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | string)[] = [1];
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
});

const changePage = (page: number) => {
  if (page >= 1 && page <= pagination.value.last_page) {
    fetchBookings(page);
  }
};

const changeOverridePage = (page: number) => {
  if (page >= 1 && page <= overridePagination.value.last_page) {
    fetchOverrideRequests(page);
  }
};

const handleCheckIn = async (id: number) => {
  if (!await showConfirm('Check In', 'Are you sure you want to check in this student?', 'Yes, Check In')) return;
  try {
    await librarianAPI.checkInBooking(id);
    showSuccess('Checked In', 'Student checked in successfully.');
    await fetchBookings(pagination.value.current_page);
    await fetchStats();
  } catch (error) {
    console.error('Error checking in:', error);
    showError('Failed', 'Failed to check in. Please try again.');
  }
};

const handleCheckOut = async (id: number) => {
  if (!await showConfirm('Check Out', 'Are you sure you want to check out this student?', 'Yes, Check Out')) return;
  try {
    await librarianAPI.checkOutBooking(id);
    showSuccess('Checked Out', 'Student checked out successfully.');
    await fetchBookings(pagination.value.current_page);
    await fetchStats();
  } catch (error) {
    console.error('Error checking out:', error);
    showError('Failed', 'Failed to check out. Please try again.');
  }
};

const handleCancel = async (id: number) => {
  if (!await showConfirm('Cancel Booking', 'Are you sure you want to cancel this booking?', 'Yes, Cancel')) return;
  try {
    await librarianAPI.cancelBooking(id);
    showSuccess('Cancelled', 'Booking cancelled successfully.');
    await fetchBookings(pagination.value.current_page);
    await fetchStats();
  } catch (error) {
    console.error('Error cancelling booking:', error);
    showError('Failed', 'Failed to cancel booking. Please try again.');
  }
};

const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return format(new Date(dateString), 'MMM dd, yyyy');
};

const formatTime = (dateString?: string) => {
  if (!dateString) return 'N/A';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return 'N/A';
  return format(d, 'hh:mm a');
};

const formatStatus = (status: string) => {
  if (status === 'checked_in') return 'Active';
  if (status === 'booked') return 'Pending';
  if (status === 'checked_out') return 'Completed';
  return status;
};

const getStatusClass = (status: string) => {
  switch (status) {
    case 'checked_in': return 'bg-green-50 border-green-200 text-green-700';
    case 'booked': return 'bg-orange-50 border-orange-100 text-orange-700';
    case 'checked_out': return 'bg-blue-50 border-blue-100 text-blue-700';
    case 'cancelled': return 'bg-red-50 border-red-200 text-red-700';
    case 'no_show': return 'bg-gray-50 border-slate-200 text-gray-550';
    default: return 'bg-gray-50 border-slate-200 text-gray-550';
  }
};

const viewBookingDetails = (booking: any) => {
  selectedBooking.value = booking;
};

const getProfilePictureUrl = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `/storage/${path}`;
};

const fetchOverrideRequests = async (page = 1) => {
  loadingOverrides.value = true;
  try {
    const params: any = {
      page,
      status: overrideStatusFilter.value,
      search: overrideSearchQuery.value,
      time_range: overrideTimeRange.value,
      per_page: overridePerPage.value
    };
    if (overrideTimeRange.value === 'custom' && overrideFromDate.value && overrideToDate.value) {
      params.from_date = overrideFromDate.value;
      params.to_date = overrideToDate.value;
    }
    const response = await librarianAPI.getOverrideRequests(params);
    if (response && response.allow_override_requests !== undefined) {
      overrideRequestsEnabled.value = !!response.allow_override_requests;
    }
    if (response && response.data) {
      overrideRequests.value = response.data;
      overridePagination.value = {
        current_page: response.current_page || 1,
        last_page: response.last_page || 1,
        total: response.total || 0,
        from: response.from || 0,
        to: response.to || 0
      };
    } else {
      overrideRequests.value = Array.isArray(response) ? response : [];
      overridePagination.value = {
        current_page: 1,
        last_page: 1,
        total: overrideRequests.value.length,
        from: overrideRequests.value.length ? 1 : 0,
        to: overrideRequests.value.length
      };
    }
  } catch (error) {
    console.error('Error fetching override requests:', error);
  } finally {
    loadingOverrides.value = false;
  }
};

const handleOverrideAction = async (id: number, action: 'approve' | 'reject') => {
  const confirmMsg = action === 'approve' 
    ? 'Are you sure you want to approve this override request?' 
    : 'Are you sure you want to reject this override request?';
  const confirmBtn = action === 'approve' ? 'Yes, Approve' : 'Yes, Reject';
  
  if (!await showConfirm(action === 'approve' ? 'Approve Request' : 'Reject Request', confirmMsg, confirmBtn)) return;
  
  try {
    if (action === 'approve') {
      await librarianAPI.approveOverrideRequest(id);
      showSuccess('Approved!', 'Override request has been approved.');
    } else {
      await librarianAPI.rejectOverrideRequest(id);
      showSuccess('Rejected', 'Override request has been rejected.');
    }
    await fetchOverrideRequests(overridePagination.value.current_page);
  } catch (error) {
    console.error('Error processing override action:', error);
    showError('Error', 'Failed to process request.');
  }
};

const toggleOverrideFeature = async () => {
  togglingOverride.value = true;
  try {
    const res = await librarianAPI.toggleOverrideRequests(!overrideRequestsEnabled.value);
    overrideRequestsEnabled.value = !!res.allow_override_requests;
    showSuccess('Settings Updated', res.message || 'Override requests status updated.');
  } catch (err: any) {
    showError('Update Failed', err.response?.data?.message || 'Failed to update override requests status.');
  } finally {
    togglingOverride.value = false;
  }
};

watch(activeSubView, (newVal) => {
  if (newVal === 'override_requests') {
    fetchOverrideRequests(1);
  } else {
    fetchBookings(1);
    fetchStats();
  }
});

onMounted(() => {
  if (route.query.tab === 'override_requests') {
    activeSubView.value = 'override_requests';
    fetchOverrideRequests(1);
  } else {
    fetchBookings(1);
    fetchStats();
  }
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

.font-outfit {
  font-family: 'Outfit', sans-serif;
}
.text-slate-550 {
  color: #64748b;
}
.w-8\.5 {
  width: 2.125rem;
}
.h-8\.5 {
  height: 2.125rem;
}
</style>

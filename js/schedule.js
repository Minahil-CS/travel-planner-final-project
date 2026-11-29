/* ===== WANDERLY DAY-WISE SCHEDULE SCRIPT ===== */
(function () {
  'use strict';

  const STORAGE_KEY = 'schedule_itinerary_v1';

  const CATEGORIES = {
    Sightseeing: { icon: '🏛️', badgeClass: 'schedule-cat-sightseeing' },
    Food:        { icon: '🍽️', badgeClass: 'schedule-cat-food' },
    Travel:      { icon: '🚗', badgeClass: 'schedule-cat-travel' },
    Rest:        { icon: '🌿', badgeClass: 'schedule-cat-rest' },
    Adventure:   { icon: '🏄', badgeClass: 'schedule-cat-adventure' },
    Shopping:    { icon: '🛍️', badgeClass: 'schedule-cat-shopping' }
  };

  // DOM References
  const tripTitleDisplay = document.getElementById('scheduleTripTitleDisplay');
  const daysBadge = document.getElementById('scheduleDaysBadge');
  const dateRangeEl = document.getElementById('scheduleDateRange');
  const overallTextEl = document.getElementById('scheduleOverallText');
  const overallFillEl = document.getElementById('scheduleOverallFill');
  const overallTrackEl = document.getElementById('scheduleOverallTrack');

  const setupForm = document.getElementById('scheduleSetupForm');
  const tripNameInput = document.getElementById('scheduleTripName');
  const startDateInput = document.getElementById('scheduleStartDate');
  const numDaysInput = document.getElementById('scheduleNumDays');

  const dayTabsEl = document.getElementById('scheduleDayTabs');
  const formDayBadge = document.getElementById('scheduleFormDayBadge');
  const activeDayHeading = document.getElementById('scheduleActiveDayHeading');
  const activeDayDateEl = document.getElementById('scheduleActiveDayDate');
  const dayTotalEl = document.getElementById('scheduleDayTotal');
  const dayCompletedEl = document.getElementById('scheduleDayCompleted');
  const dayProgressFill = document.getElementById('scheduleDayProgressFill');
  const dayPercentEl = document.getElementById('scheduleDayPercent');

  const activityForm = document.getElementById('scheduleActivityForm');
  const actTimeInput = document.getElementById('scheduleActTime');
  const actCategoryInput = document.getElementById('scheduleActCategory');
  const actTitleInput = document.getElementById('scheduleActTitle');
  const actLocationInput = document.getElementById('scheduleActLocation');
  const actNotesInput = document.getElementById('scheduleActNotes');

  const timelineListEl = document.getElementById('scheduleTimelineList');
  const categoryLegendEl = document.getElementById('scheduleCategoryLegend');
  const emptyStateEl = document.getElementById('scheduleEmptyState');
  const printViewEl = document.getElementById('schedulePrintView');

  const sampleBtn = document.getElementById('scheduleSampleBtn');
  const printBtn = document.getElementById('schedulePrintBtn');
  const resetAllBtn = document.getElementById('scheduleResetAllBtn');
  const sortBtn = document.getElementById('scheduleSortBtn');
  const clearDayBtn = document.getElementById('scheduleClearDayBtn');

  const editDialog = document.getElementById('scheduleEditDialog');
  const editForm = document.getElementById('scheduleEditForm');
  const editCloseBtn = document.getElementById('scheduleEditCloseBtn');
  const editCancelBtn = document.getElementById('scheduleEditCancelBtn');
  const editIdInput = document.getElementById('scheduleEditId');
  const editDaySelect = document.getElementById('scheduleEditDay');
  const editTimeInput = document.getElementById('scheduleEditTime');
  const editCategoryInput = document.getElementById('scheduleEditCategory');
  const editTitleInput = document.getElementById('scheduleEditTitleInput');
  const editLocationInput = document.getElementById('scheduleEditLocation');
  const editNotesInput = document.getElementById('scheduleEditNotes');

  const liveRegion = document.getElementById('scheduleLiveRegion');
  const toastEl = document.getElementById('scheduleToast');
  let toastTimer = null;
  let announceTimer = null;

  // Date & formatting helpers
  function getTodayString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDaysToDateStr(dateStr, offsetDays) {
    const parts = (dateStr || getTodayString()).split('-');
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + offsetDays);
    return dt;
  }

  function formatShortDate(dateObj) {
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function formatFullDate(dateObj) {
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function formatTripDateRange() {
    const startObj = addDaysToDateStr(state.startDate, 0);
    const endObj = addDaysToDateStr(state.startDate, state.numDays - 1);
    if (state.numDays === 1) return formatFullDate(startObj);
    const fmtOpts = { month: 'short', day: 'numeric', year: 'numeric' };
    return `${startObj.toLocaleDateString('en-US', fmtOpts)} – ${endObj.toLocaleDateString('en-US', fmtOpts)}`;
  }

  function initCategoryControls() {
    const names = Object.keys(CATEGORIES);
    const optionsHtml = names.map(cat => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('');
    if (actCategoryInput) actCategoryInput.innerHTML = optionsHtml;
    if (editCategoryInput) editCategoryInput.innerHTML = optionsHtml;
    if (categoryLegendEl) {
      categoryLegendEl.innerHTML = names
        .map(cat => `<span class="schedule-legend-chip ${CATEGORIES[cat].badgeClass}">${escapeHtml(cat)}</span>`)
        .join('');
    }
  }

  function formatTime12h(time24) {
    if (!time24) return '';
    const [hStr, mStr] = time24.split(':');
    let h = parseInt(hStr, 10);
    const period = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${String(h).padStart(2, '0')}:${mStr} ${period}`;
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateId() {
    return 'act_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  }

  // Default & sample state builders
  function createEmptyState() {
    return {
      tripName: 'My Travel Itinerary',
      startDate: getTodayString(),
      numDays: 3,
      activeDay: 1,
      days: { '1': [], '2': [], '3': [] }
    };
  }

  function createSampleState() {
    const today = getTodayString();
    return {
      tripName: 'Goa 3-Day Getaway',
      startDate: today,
      numDays: 3,
      activeDay: 1,
      days: {
        '1': [
          {
            id: generateId() + '_1',
            time: '09:00',
            title: 'Arrive at Goa & Hotel Check-in',
            location: 'Calangute, North Goa',
            category: 'Travel',
            notes: 'Freshen up and collect rental scooter keys from reception.',
            done: true
          },
          {
            id: generateId() + '_2',
            time: '12:30',
            title: 'Goan Fish Thali Lunch',
            location: 'Panaji City Center',
            category: 'Food',
            notes: 'Try local coastal curry and kokum cooler.',
            done: true
          },
          {
            id: generateId() + '_3',
            time: '16:00',
            title: 'Sunset Walk at Chapora Fort',
            location: 'Vagator Hilltop',
            category: 'Sightseeing',
            notes: 'Great sea view over Vagator Beach; carry water.',
            done: false
          },
          {
            id: generateId() + '_4',
            time: '20:00',
            title: 'Relax & Dinner Near Beach Shack',
            location: 'Baga Lane',
            category: 'Rest',
            notes: 'Unwind by the sea and turn in early for Day 2.',
            done: false
          }
        ],
        '2': [
          {
            id: generateId() + '_5',
            time: '08:30',
            title: 'Parasailing & Jet Ski Session',
            location: 'Baga Beach Water Sports',
            category: 'Adventure',
            notes: 'Book morning slot before wind picks up.',
            done: false
          },
          {
            id: generateId() + '_6',
            time: '13:00',
            title: 'Cafe Lunch & Coffee Break',
            location: 'Assagao Village',
            category: 'Food',
            notes: 'Quiet garden seating and fresh baked desserts.',
            done: false
          },
          {
            id: generateId() + '_7',
            time: '17:30',
            title: 'Browse Handicrafts & Flea Stalls',
            location: 'Anjuna Market',
            category: 'Shopping',
            notes: 'Pick up spices, cashew packs, and beach souvenirs.',
            done: false
          }
        ],
        '3': [
          {
            id: generateId() + '_8',
            time: '09:30',
            title: 'Visit Basilica of Bom Jesus',
            location: 'Old Goa Heritage Zone',
            category: 'Sightseeing',
            notes: 'Explore historic churches and nearby gardens.',
            done: false
          },
          {
            id: generateId() + '_9',
            time: '14:00',
            title: 'Afternoon Rest & Packing',
            location: 'Hotel Room',
            category: 'Rest',
            notes: 'Double check chargers, ID cards, and souvenirs.',
            done: false
          },
          {
            id: generateId() + '_10',
            time: '18:30',
            title: 'Airport / Station Drop',
            location: 'Dabolim / Madgaon',
            category: 'Travel',
            notes: 'Leave 2 hours early for smooth check-in.',
            done: false
          }
        ]
      }
    };
  }

  // Load and Save localStorage
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.days) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Could not load schedule:', err);
    }
    return createEmptyState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Could not save schedule:', err);
    }
  }

  let state = loadState();

  function sortDayByTime(dayKey) {
    const list = state.days[dayKey];
    if (!Array.isArray(list)) return;
    list.sort((a, b) => a.time.localeCompare(b.time));
  }

  function hasAnyActivities() {
    return Object.keys(state.days).some(k => Array.isArray(state.days[k]) && state.days[k].length > 0);
  }

  // UI feedback helpers
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('schedule-toast-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('schedule-toast-show');
    }, 2600);
  }

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      liveRegion.textContent = msg;
    }, 80);
  }

  // Render Overview Progress & Setup Inputs
  function renderOverview() {
    let total = 0;
    let done = 0;

    for (let d = 1; d <= state.numDays; d++) {
      const items = state.days[String(d)] || [];
      total += items.length;
      done += items.filter(item => item.done).length;
    }

    const percent = total > 0 ? Math.round((done / total) * 100) : 0;

    if (tripTitleDisplay) tripTitleDisplay.textContent = state.tripName || 'My Travel Itinerary';
    if (daysBadge) daysBadge.textContent = `${state.numDays} ${state.numDays === 1 ? 'Day' : 'Days'} Planned`;

    if (dateRangeEl) {
      dateRangeEl.textContent = formatTripDateRange();
    }

    if (overallTextEl) overallTextEl.textContent = `${done} / ${total} activities completed (${percent}%)`;
    if (overallFillEl) overallFillEl.style.width = `${percent}%`;
    if (overallTrackEl) overallTrackEl.setAttribute('aria-valuenow', String(percent));

    if (tripNameInput) tripNameInput.value = state.tripName;
    if (startDateInput) startDateInput.value = state.startDate;
    if (numDaysInput) numDaysInput.value = state.numDays;
  }

  // Render Day Tabs
  function renderDayTabs() {
    if (!dayTabsEl) return;

    const tabsHtml = [];
    for (let d = 1; d <= state.numDays; d++) {
      const dateObj = addDaysToDateStr(state.startDate, d - 1);
      const count = (state.days[String(d)] || []).length;
      const isSelected = state.activeDay === d;

      tabsHtml.push(`
        <button
          type="button"
          role="tab"
          class="schedule-day-tab"
          data-day="${d}"
          aria-selected="${isSelected ? 'true' : 'false'}"
        >
          <span class="schedule-tab-title">Day ${d}</span>
          <span class="schedule-tab-date">${formatShortDate(dateObj)}</span>
          <span class="schedule-tab-count">${count} ${count === 1 ? 'item' : 'items'}</span>
        </button>
      `);
    }

    dayTabsEl.innerHTML = tabsHtml.join('');
  }

  // Build "Move to Day" dropdown options
  function buildMoveOptions(currentDay) {
    const opts = ['<option value="">Move to...</option>'];
    for (let d = 1; d <= state.numDays; d++) {
      if (d !== currentDay) {
        const shortDate = formatShortDate(addDaysToDateStr(state.startDate, d - 1));
        opts.push(`<option value="${d}">Day ${d} (${shortDate})</option>`);
      }
    }
    return opts.join('');
  }

  // Render Active Day Summary & Timeline
  function renderActiveDay() {
    const dayKey = String(state.activeDay);
    const items = state.days[dayKey] || [];
    const total = items.length;
    const completed = items.filter(i => i.done).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const activeDate = addDaysToDateStr(state.startDate, state.activeDay - 1);

    if (formDayBadge) formDayBadge.textContent = `Day ${state.activeDay}`;
    if (activeDayHeading) activeDayHeading.textContent = `Day ${state.activeDay}`;
    if (activeDayDateEl) activeDayDateEl.textContent = formatFullDate(activeDate);
    if (dayTotalEl) dayTotalEl.textContent = String(total);
    if (dayCompletedEl) dayCompletedEl.textContent = String(completed);
    if (dayProgressFill) dayProgressFill.style.width = `${percent}%`;
    if (dayPercentEl) dayPercentEl.textContent = `${percent}%`;

    if (sortBtn) sortBtn.disabled = total < 2;
    if (clearDayBtn) clearDayBtn.disabled = total === 0;

    if (!timelineListEl || !emptyStateEl) return;

    if (total === 0) {
      timelineListEl.innerHTML = '';
      timelineListEl.style.display = 'none';
      emptyStateEl.style.display = 'block';
      return;
    }

    timelineListEl.style.display = 'flex';
    emptyStateEl.style.display = 'none';

    const moveOpts = buildMoveOptions(state.activeDay);

    timelineListEl.innerHTML = items.map((item, idx) => {
      const catMeta = CATEGORIES[item.category] || CATEGORIES.Sightseeing;
      const doneClass = item.done ? 'schedule-done' : '';
      const isFirst = idx === 0;
      const isLast = idx === total - 1;

      return `
        <article class="schedule-item ${doneClass}" data-id="${escapeHtml(item.id)}" role="listitem">
          <div class="schedule-cat-icon ${catMeta.badgeClass}" aria-hidden="true">
            ${catMeta.icon}
          </div>

          <div class="schedule-item-top">
            <div class="schedule-item-badges">
              <span class="schedule-time-pill">${formatTime12h(item.time)}</span>
              <span class="schedule-cat-pill ${catMeta.badgeClass}">${escapeHtml(item.category)}</span>
            </div>

            <div class="schedule-reorder-controls">
              <button
                type="button"
                class="schedule-drag-handle"
                aria-label="Drag to reorder ${escapeHtml(item.title)}"
                title="Drag to reorder or drop onto a day tab"
              >&#8942;&#8942;</button>
              <button
                type="button"
                class="schedule-order-btn"
                data-action="up"
                data-id="${escapeHtml(item.id)}"
                aria-label="Move ${escapeHtml(item.title)} up"
                ${isFirst ? 'disabled' : ''}
              >&#9650;</button>
              <button
                type="button"
                class="schedule-order-btn"
                data-action="down"
                data-id="${escapeHtml(item.id)}"
                aria-label="Move ${escapeHtml(item.title)} down"
                ${isLast ? 'disabled' : ''}
              >&#9660;</button>
            </div>
          </div>

          <div class="schedule-item-main">
            <input
              type="checkbox"
              class="schedule-done-checkbox"
              data-action="toggle-done"
              data-id="${escapeHtml(item.id)}"
              aria-label="Mark ${escapeHtml(item.title)} as done"
              ${item.done ? 'checked' : ''}
            >
            <div class="schedule-item-content">
              <div class="schedule-item-title-row">
                <h3 class="schedule-item-title">${escapeHtml(item.title)}</h3>
                <span class="schedule-done-badge">&#10003; Done</span>
              </div>
              ${item.location ? `<p class="schedule-item-location">📍 ${escapeHtml(item.location)}</p>` : ''}
              ${item.notes ? `<p class="schedule-item-notes">${escapeHtml(item.notes)}</p>` : ''}
            </div>
          </div>

          <div class="schedule-item-footer">
            <div class="schedule-move-wrap">
              ${state.numDays > 1 ? `
                <label for="move-${escapeHtml(item.id)}">Move:</label>
                <select id="move-${escapeHtml(item.id)}" class="schedule-move-select" data-action="move-day" data-id="${escapeHtml(item.id)}">
                  ${moveOpts}
                </select>
              ` : ''}
            </div>

            <div class="schedule-item-actions">
              <button type="button" class="schedule-action-btn" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>
              <button type="button" class="schedule-action-btn schedule-action-delete" data-action="delete" data-id="${escapeHtml(item.id)}">Delete</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Render hidden Print Layout containing all days cleanly
  function renderPrintView() {
    if (!printViewEl) return;

    const rangeText = formatTripDateRange();

    const daySections = [];
    for (let d = 1; d <= state.numDays; d++) {
      const items = state.days[String(d)] || [];
      const dayDate = formatFullDate(addDaysToDateStr(state.startDate, d - 1));

      if (items.length === 0) {
        daySections.push(`
          <div class="schedule-print-day">
            <h2 class="schedule-print-day-title">Day ${d} — ${dayDate}</h2>
            <p style="font-size:0.85rem;color:#6B7280;">No activities planned for this day.</p>
          </div>
        `);
        continue;
      }

      const rows = items.map(item => `
        <tr>
          <td style="white-space:nowrap;">${formatTime12h(item.time)}</td>
          <td class="${item.done ? 'schedule-print-done' : ''}">
            <strong>${escapeHtml(item.title)}</strong>
            ${item.notes ? `<div style="font-size:0.8rem;color:#4B5563;">${escapeHtml(item.notes)}</div>` : ''}
          </td>
          <td>${escapeHtml(item.category)}</td>
          <td>${escapeHtml(item.location || '-')}</td>
          <td>${item.done ? 'Done' : 'Pending'}</td>
        </tr>
      `).join('');

      daySections.push(`
        <div class="schedule-print-day">
          <h2 class="schedule-print-day-title">Day ${d} — ${dayDate}</h2>
          <table class="schedule-print-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Activity &amp; Notes</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `);
    }

    printViewEl.innerHTML = `
      <div class="schedule-print-header">
        <h1>${escapeHtml(state.tripName)} — Day-wise Itinerary</h1>
        <p class="schedule-print-meta">Wanderly Trip Schedule • ${rangeText} (${state.numDays} ${state.numDays === 1 ? 'Day' : 'Days'})</p>
      </div>
      ${daySections.join('')}
    `;
  }

  function renderAll() {
    renderOverview();
    renderDayTabs();
    renderActiveDay();
    renderPrintView();
  }

  // ===== EVENT HANDLERS =====

  // Trip Setup Form (Generate Days)
  if (setupForm) {
    setupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = tripNameInput.value.trim() || 'My Travel Itinerary';
      const newDate = startDateInput.value || getTodayString();
      let newDays = parseInt(numDaysInput.value, 10);
      if (isNaN(newDays) || newDays < 1) newDays = 1;
      if (newDays > 30) newDays = 30;

      // Confirm only if shrinking cuts off days with existing activities
      if (newDays < state.numDays) {
        let lostCount = 0;
        for (let d = newDays + 1; d <= state.numDays; d++) {
          lostCount += (state.days[String(d)] || []).length;
        }
        if (lostCount > 0) {
          const ok = confirm(`Reducing to ${newDays} day(s) will remove ${lostCount} existing activity item(s) from later days. Continue?`);
          if (!ok) {
            numDaysInput.value = state.numDays;
            return;
          }
        }
      }

      const updatedDays = {};
      for (let d = 1; d <= newDays; d++) {
        updatedDays[String(d)] = state.days[String(d)] || [];
      }

      state.tripName = newName;
      state.startDate = newDate;
      state.numDays = newDays;
      state.days = updatedDays;
      if (state.activeDay > newDays) state.activeDay = newDays;

      saveState();
      renderAll();
      showToast(`Updated trip schedule (${newDays} ${newDays === 1 ? 'day' : 'days'}).`);
    });
  }

  // Day Tab Selection
  if (dayTabsEl) {
    dayTabsEl.addEventListener('click', (e) => {
      const tab = e.target.closest('.schedule-day-tab');
      if (!tab) return;
      const dayNum = Number(tab.getAttribute('data-day'));
      if (dayNum && dayNum !== state.activeDay) {
        state.activeDay = dayNum;
        saveState();
        renderDayTabs();
        renderActiveDay();
      }
    });
  }

  // Add Activity Form
  if (activityForm) {
    activityForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const time = actTimeInput.value || '09:00';
      const title = actTitleInput.value.trim();
      const location = actLocationInput.value.trim();
      const category = actCategoryInput.value || 'Sightseeing';
      const notes = actNotesInput.value.trim();

      if (!title) return;

      const dayKey = String(state.activeDay);
      if (!Array.isArray(state.days[dayKey])) state.days[dayKey] = [];

      state.days[dayKey].push({
        id: generateId(),
        time,
        title,
        location,
        category,
        notes,
        done: false
      });

      sortDayByTime(dayKey);
      saveState();
      renderAll();

      actTitleInput.value = '';
      actLocationInput.value = '';
      actNotesInput.value = '';
      actTitleInput.focus();

      showToast(`Added "${title}" to Day ${state.activeDay}.`);
    });
  }

  // Move activity to another day
  function moveActivityToDay(activityId, targetDayNum) {
    const srcKey = String(state.activeDay);
    const dstKey = String(targetDayNum);
    if (srcKey === dstKey) return;

    const srcList = state.days[srcKey] || [];
    const idx = srcList.findIndex(item => item.id === activityId);
    if (idx === -1) return;

    const [movedItem] = srcList.splice(idx, 1);
    if (!Array.isArray(state.days[dstKey])) state.days[dstKey] = [];
    state.days[dstKey].push(movedItem);
    sortDayByTime(dstKey);

    saveState();
    renderAll();
    showToast(`Moved "${movedItem.title}" to Day ${targetDayNum}.`);
  }

  // Open Edit Modal
  function openEditDialog(activityId) {
    const items = state.days[String(state.activeDay)] || [];
    const item = items.find(i => i.id === activityId);
    if (!item || !editDialog) return;

    editDaySelect.innerHTML = '';
    for (let d = 1; d <= state.numDays; d++) {
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = `Day ${d} (${formatShortDate(addDaysToDateStr(state.startDate, d - 1))})`;
      if (d === state.activeDay) opt.selected = true;
      editDaySelect.appendChild(opt);
    }

    editIdInput.value = item.id;
    editTimeInput.value = item.time;
    editCategoryInput.value = item.category;
    editTitleInput.value = item.title;
    editLocationInput.value = item.location || '';
    editNotesInput.value = item.notes || '';

    editDialog.showModal();
  }

  if (editCloseBtn) editCloseBtn.addEventListener('click', () => editDialog.close());
  if (editCancelBtn) editCancelBtn.addEventListener('click', () => editDialog.close());

  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = editIdInput.value;
      const targetDay = Number(editDaySelect.value);
      const newTime = editTimeInput.value;
      const newCat = editCategoryInput.value;
      const newTitle = editTitleInput.value.trim();
      const newLoc = editLocationInput.value.trim();
      const newNotes = editNotesInput.value.trim();

      if (!newTitle) return;

      const srcKey = String(state.activeDay);
      const srcList = state.days[srcKey] || [];
      const idx = srcList.findIndex(item => item.id === id);
      if (idx === -1) return;

      const existing = srcList[idx];
      const timeChanged = existing.time !== newTime;
      const dayChanged = targetDay !== state.activeDay;

      const updated = {
        ...existing,
        time: newTime,
        category: newCat,
        title: newTitle,
        location: newLoc,
        notes: newNotes
      };

      if (dayChanged) {
        srcList.splice(idx, 1);
        const dstKey = String(targetDay);
        if (!Array.isArray(state.days[dstKey])) state.days[dstKey] = [];
        state.days[dstKey].push(updated);
        sortDayByTime(dstKey);
      } else {
        srcList[idx] = updated;
        if (timeChanged) sortDayByTime(srcKey);
      }

      saveState();
      editDialog.close();
      renderAll();
      showToast(dayChanged ? `Updated and moved to Day ${targetDay}.` : 'Activity updated.');
    });
  }

  // Light-dismiss fallback for native <dialog closedby="any">
  if (editDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const outsideDialog = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    editDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outsideDialog(e, editDialog);
    });
    editDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outsideDialog(e, editDialog)) {
        editDialog.close();
      }
    });
  }

  // Up/Down reorder preserving focus cleanly on the active or fallback button
  function moveItemWithinDay(activityId, direction, triggerBtnClass) {
    const dayKey = String(state.activeDay);
    const list = state.days[dayKey] || [];
    const idx = list.findIndex(item => item.id === activityId);
    if (idx === -1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const [moved] = list.splice(idx, 1);
    list.splice(targetIdx, 0, moved);

    saveState();
    renderActiveDay();
    renderPrintView();

    const movedCard = timelineListEl.querySelector(`.schedule-item[data-id="${CSS.escape(activityId)}"]`);
    if (movedCard) {
      movedCard.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const preferredAction = direction === 'up' && targetIdx === 0 ? 'down'
        : direction === 'down' && targetIdx === list.length - 1 ? 'up'
        : direction;
      const focusTarget = movedCard.querySelector(`.schedule-order-btn[data-action="${preferredAction}"]`) || movedCard.querySelector(`.${triggerBtnClass}`);
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }

    announce(`Moved ${moved.title} to position ${targetIdx + 1} of ${list.length}`);
  }

  // Timeline event delegation (Checkbox, Up, Down, Edit, Delete, Move to Day)
  if (timelineListEl) {
    timelineListEl.addEventListener('change', (e) => {
      const target = e.target;
      const action = target.getAttribute('data-action');
      const id = target.getAttribute('data-id');
      if (!action || !id) return;

      if (action === 'toggle-done') {
        const list = state.days[String(state.activeDay)] || [];
        const item = list.find(i => i.id === id);
        if (item) {
          item.done = target.checked;
          saveState();
          renderAll();
          announce(item.done ? `${item.title} marked as done` : `${item.title} marked as not done`);
        }
      } else if (action === 'move-day') {
        const destDay = Number(target.value);
        if (destDay) moveActivityToDay(id, destDay);
      }
    });

    timelineListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');

      if (action === 'up') {
        moveItemWithinDay(id, 'up', 'schedule-order-btn');
      } else if (action === 'down') {
        moveItemWithinDay(id, 'down', 'schedule-order-btn');
      } else if (action === 'edit') {
        openEditDialog(id);
      } else if (action === 'delete') {
        const dayKey = String(state.activeDay);
        const list = state.days[dayKey] || [];
        const item = list.find(i => i.id === id);
        if (item && confirm(`Delete "${item.title}" from Day ${state.activeDay}?`)) {
          state.days[dayKey] = list.filter(i => i.id !== id);
          saveState();
          renderAll();
          showToast('Activity deleted.');
        }
      }
    });
  }

  // ===== POINTER DRAG-AND-DROP (Reorder + Drop onto Day Tab) =====
  let dragState = null;

  function clearDropHighlights() {
    if (timelineListEl) {
      delete timelineListEl.dataset.drop;
      timelineListEl.style.removeProperty('--drop-x');
      timelineListEl.style.removeProperty('--drop-y');
      timelineListEl.style.removeProperty('--drop-w');
    }
    if (dayTabsEl) {
      dayTabsEl.querySelectorAll('.schedule-drop-hover').forEach(tab => tab.classList.remove('schedule-drop-hover'));
    }
  }

  function findDropIndex(clientY) {
    const cards = Array.from(timelineListEl.querySelectorAll('.schedule-item'));
    const containerRect = timelineListEl.getBoundingClientRect();
    const listOffsetY = clientY - containerRect.top + timelineListEl.scrollTop;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const mid = card.offsetTop + card.offsetHeight / 2;
      if (listOffsetY < mid) {
        return i;
      }
    }
    return cards.length;
  }

  function updateDropMarker(dropIndex) {
    const cards = Array.from(timelineListEl.querySelectorAll('.schedule-item'));
    const draggedIdx = cards.indexOf(dragState.card);

    // Hide marker when dropping back into the item's own slot
    if (dropIndex === draggedIdx || dropIndex === draggedIdx + 1) {
      delete timelineListEl.dataset.drop;
      return;
    }

    let markerY;
    const referenceCard = cards[dropIndex];
    if (referenceCard) {
      markerY = referenceCard.getBoundingClientRect().top - 8;
    } else if (cards.length > 0) {
      markerY = cards[cards.length - 1].getBoundingClientRect().bottom + 8;
    } else {
      return;
    }

    const restingCard = cards.find(c => c !== dragState.card) || dragState.card;
    const sampleRect = restingCard.getBoundingClientRect();
    timelineListEl.dataset.drop = 'active';
    timelineListEl.style.setProperty('--drop-x', `${sampleRect.left}px`);
    timelineListEl.style.setProperty('--drop-y', `${markerY}px`);
    timelineListEl.style.setProperty('--drop-w', `${sampleRect.width}px`);
  }

  function finishDrag(cancelled) {
    if (!dragState) return;
    const current = dragState;
    dragState = null;

    const { card, handle, pointerId, activityId, dropDayTab, dropIndex, startIdx } = current;

    document.documentElement.classList.remove('schedule-is-dragging');
    card.classList.remove('schedule-dragging');
    card.style.transform = '';
    clearDropHighlights();

    if (handle && handle.hasPointerCapture && handle.hasPointerCapture(pointerId)) {
      try {
        handle.releasePointerCapture(pointerId);
      } catch (err) {}
    }

    if (cancelled) {
      announce('Reordering cancelled.');
      return;
    }

    if (dropDayTab) {
      const targetDay = Number(dropDayTab.getAttribute('data-day'));
      if (targetDay && targetDay !== state.activeDay) {
        moveActivityToDay(activityId, targetDay);
        return;
      }
    }

    if (dropIndex !== null && dropIndex !== startIdx && dropIndex !== startIdx + 1) {
      const dayKey = String(state.activeDay);
      const list = state.days[dayKey] || [];
      const adjustedIdx = dropIndex > startIdx ? dropIndex - 1 : dropIndex;
      const [moved] = list.splice(startIdx, 1);
      list.splice(adjustedIdx, 0, moved);
      saveState();
      renderActiveDay();
      renderPrintView();
      announce(`Moved ${moved.title} to position ${adjustedIdx + 1} of ${list.length}`);
    }
  }

  if (timelineListEl) {
    timelineListEl.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('.schedule-drag-handle');
      if (!handle || e.button !== 0 || dragState) return;

      const card = handle.closest('.schedule-item');
      if (!card) return;

      const cards = Array.from(timelineListEl.querySelectorAll('.schedule-item'));
      const startIdx = cards.indexOf(card);
      const activityId = card.getAttribute('data-id');

      handle.setPointerCapture(e.pointerId);
      document.documentElement.classList.add('schedule-is-dragging');
      card.classList.add('schedule-dragging');

      dragState = {
        pointerId: e.pointerId,
        handle,
        card,
        activityId,
        startY: e.clientY,
        startIdx,
        dropIndex: startIdx,
        dropDayTab: null
      };
    });

    timelineListEl.addEventListener('lostpointercapture', (e) => {
      if (dragState && e.pointerId === dragState.pointerId) {
        finishDrag(true);
      }
    });

    document.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;

      const dy = e.clientY - dragState.startY;
      dragState.card.style.transform = `translate3d(0, ${dy}px, 0) scale(1.01)`;

      // Check if pointer is hovering over a day tab to allow cross-day drag
      const elUnder = document.elementFromPoint(e.clientX, e.clientY);
      const hoveredTab = elUnder ? elUnder.closest('.schedule-day-tab') : null;

      if (dayTabsEl) {
        dayTabsEl.querySelectorAll('.schedule-drop-hover').forEach(t => t.classList.remove('schedule-drop-hover'));
      }

      if (hoveredTab && Number(hoveredTab.getAttribute('data-day')) !== state.activeDay) {
        hoveredTab.classList.add('schedule-drop-hover');
        dragState.dropDayTab = hoveredTab;
        delete timelineListEl.dataset.drop;
      } else {
        dragState.dropDayTab = null;
        const dropIndex = findDropIndex(e.clientY);
        dragState.dropIndex = dropIndex;
        updateDropMarker(dropIndex);
      }
    });

    document.addEventListener('pointerup', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      finishDrag(false);
    });

    document.addEventListener('pointercancel', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      finishDrag(true);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dragState) {
        finishDrag(true);
      }
    });
  }

  // Toolbar & Action Buttons
  if (sortBtn) {
    sortBtn.addEventListener('click', () => {
      sortDayByTime(String(state.activeDay));
      saveState();
      renderActiveDay();
      renderPrintView();
      showToast(`Day ${state.activeDay} sorted by time.`);
    });
  }

  if (clearDayBtn) {
    clearDayBtn.addEventListener('click', () => {
      const dayKey = String(state.activeDay);
      const list = state.days[dayKey] || [];
      if (list.length === 0) return;

      if (confirm(`Clear all ${list.length} activity item(s) from Day ${state.activeDay}?`)) {
        state.days[dayKey] = [];
        saveState();
        renderAll();
        showToast(`Cleared Day ${state.activeDay}.`);
      }
    });
  }

  if (sampleBtn) {
    sampleBtn.addEventListener('click', () => {
      if (hasAnyActivities()) {
        if (!confirm('Loading the sample 3-day itinerary will replace your current schedule. Continue?')) {
          return;
        }
      }
      state = createSampleState();
      saveState();
      renderAll();
      showToast('Sample 3-day Goa itinerary loaded.');
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      if (!confirm('Reset the entire trip schedule and remove all saved activities?')) {
        return;
      }
      localStorage.removeItem(STORAGE_KEY);
      state = createEmptyState();
      saveState();
      renderAll();
      showToast('All schedule data reset.');
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      renderPrintView();
      window.print();
    });
  }

  // Initial render
  initCategoryControls();
  renderAll();
})();

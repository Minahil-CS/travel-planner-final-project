(function () {
  var FALLBACK_IMAGE = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
    '<rect width="800" height="500" fill="#F0FDF4"/>' +
    '<rect x="0" y="0" width="800" height="500" fill="#86EFAC" opacity="0.25"/>' +
    '<text x="400" y="260" font-family="Poppins, sans-serif" font-size="42" fill="#0B6E4F" text-anchor="middle">Wanderly Stay</text>' +
    '</svg>'
  );

  var hotelsData = [
    { id: 1, name: "Marina Bay Residency", city: "Chennai", pricePerNight: 3200, rating: 4.3, stars: 4, type: "Hotel", amenities: ["WiFi", "AC", "Parking", "Breakfast"], image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80&auto=format&fit=crop", description: "A comfortable city hotel close to Marina Beach with warm hospitality and easy access to the business district." },
    { id: 2, name: "Coastal Palms Resort", city: "Chennai", pricePerNight: 7800, rating: 4.6, stars: 5, type: "Resort", amenities: ["WiFi", "Pool", "Spa", "Breakfast", "AC"], image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&auto=format&fit=crop", description: "A premium beachfront resort offering private pools, a full-service spa and sweeping views of the Bay of Bengal." },
    { id: 3, name: "Backpackers Nest Chennai", city: "Chennai", pricePerNight: 950, rating: 4.0, stars: 2, type: "Hostel", amenities: ["WiFi", "AC"], image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80&auto=format&fit=crop", description: "A budget-friendly hostel with clean dorms and private rooms, popular with solo travellers and students." },
    { id: 4, name: "Garden City Grand", city: "Bengaluru", pricePerNight: 4500, rating: 4.4, stars: 4, type: "Hotel", amenities: ["WiFi", "Gym", "Parking", "Breakfast", "AC"], image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80&auto=format&fit=crop", description: "A modern hotel in the heart of Bengaluru with a well-equipped gym and quick access to tech parks." },
    { id: 5, name: "Whitefield Heritage Villa", city: "Bengaluru", pricePerNight: 9200, rating: 4.7, stars: 5, type: "Villa", amenities: ["WiFi", "Pool", "Parking", "AC", "Breakfast"], image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format&fit=crop", description: "A spacious private villa surrounded by greenery, ideal for families and small group getaways." },
    { id: 6, name: "Koramangala Cozy Homestay", city: "Bengaluru", pricePerNight: 1800, rating: 4.2, stars: 3, type: "Homestay", amenities: ["WiFi", "Breakfast", "AC"], image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80&auto=format&fit=crop", description: "A homely stay run by a local family, serving authentic South Indian breakfast every morning." },
    { id: 7, name: "Candolim Beach Resort", city: "Goa", pricePerNight: 11000, rating: 4.8, stars: 5, type: "Resort", amenities: ["WiFi", "Pool", "Spa", "Breakfast", "Parking", "AC"], image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80&auto=format&fit=crop", description: "A luxurious beachfront resort in Candolim with an infinity pool and candle-lit seaside dining." },
    { id: 8, name: "Baga Sands Hotel", city: "Goa", pricePerNight: 5200, rating: 4.3, stars: 4, type: "Hotel", amenities: ["WiFi", "Pool", "Parking", "AC"], image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80&auto=format&fit=crop", description: "A lively hotel a short walk from Baga Beach, with a rooftop pool and easy access to nightlife." },
    { id: 9, name: "Anjuna Surf Hostel", city: "Goa", pricePerNight: 1100, rating: 4.1, stars: 2, type: "Hostel", amenities: ["WiFi", "Pool"], image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80&auto=format&fit=crop", description: "A laid-back hostel near Anjuna Beach with a shared pool, popular among backpackers and surfers." },
    { id: 10, name: "Marine Drive Suites", city: "Mumbai", pricePerNight: 8600, rating: 4.5, stars: 5, type: "Hotel", amenities: ["WiFi", "Gym", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80&auto=format&fit=crop", description: "An elegant hotel overlooking Marine Drive with skyline views and a well-appointed fitness centre." },
    { id: 11, name: "Andheri Business Inn", city: "Mumbai", pricePerNight: 3900, rating: 4.0, stars: 3, type: "Hotel", amenities: ["WiFi", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80&auto=format&fit=crop", description: "A practical business hotel close to Andheri station, convenient for airport transfers and meetings." },
    { id: 12, name: "Juhu Seaview Villa", city: "Mumbai", pricePerNight: 15000, rating: 4.9, stars: 5, type: "Villa", amenities: ["WiFi", "Pool", "Spa", "Breakfast", "Parking", "AC", "Gym"], image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop", description: "An exclusive private villa on Juhu with a personal pool, sea views and dedicated concierge service." },
    { id: 13, name: "Pink City Palace Hotel", city: "Jaipur", pricePerNight: 6400, rating: 4.6, stars: 5, type: "Hotel", amenities: ["WiFi", "Pool", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80&auto=format&fit=crop", description: "A heritage-style hotel inspired by Rajasthani architecture, minutes from the City Palace and Hawa Mahal." },
    { id: 14, name: "Heritage Haveli Homestay", city: "Jaipur", pricePerNight: 2600, rating: 4.4, stars: 3, type: "Homestay", amenities: ["WiFi", "Breakfast", "AC"], image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80&auto=format&fit=crop", description: "A restored haveli offering a personal glimpse into Rajasthani hospitality and home-style thalis." },
    { id: 15, name: "Nilgiri Hills Resort", city: "Ooty", pricePerNight: 7200, rating: 4.5, stars: 4, type: "Resort", amenities: ["WiFi", "Breakfast", "Parking", "AC"], image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80&auto=format&fit=crop", description: "A hillside resort surrounded by tea estates, with bonfire evenings and misty morning views." },
    { id: 16, name: "Tea Garden Cottage", city: "Ooty", pricePerNight: 2200, rating: 4.3, stars: 3, type: "Homestay", amenities: ["WiFi", "Breakfast", "Parking"], image: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=800&q=80&auto=format&fit=crop", description: "A cosy cottage set amid tea gardens, perfect for a quiet weekend away from the city." },
    { id: 17, name: "Hitech City Comfort Inn", city: "Hyderabad", pricePerNight: 4100, rating: 4.2, stars: 4, type: "Hotel", amenities: ["WiFi", "Gym", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80&auto=format&fit=crop", description: "A comfortable stay close to HITEC City, geared towards business travellers and long stays." },
    { id: 18, name: "Banjara Hills Luxury Villa", city: "Hyderabad", pricePerNight: 13500, rating: 4.8, stars: 5, type: "Villa", amenities: ["WiFi", "Pool", "Spa", "Gym", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80&auto=format&fit=crop", description: "An upscale villa in Banjara Hills with a private pool, spa suite and attentive in-house staff." },
    { id: 19, name: "Fort Kochi Heritage Hotel", city: "Kochi", pricePerNight: 5000, rating: 4.5, stars: 4, type: "Hotel", amenities: ["WiFi", "Breakfast", "AC", "Parking"], image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80&auto=format&fit=crop", description: "A colonial-era hotel in Fort Kochi, steps away from the Chinese fishing nets and old spice markets." },
    { id: 20, name: "Backwater Bliss Resort", city: "Kochi", pricePerNight: 9800, rating: 4.7, stars: 5, type: "Resort", amenities: ["WiFi", "Pool", "Spa", "Breakfast", "AC"], image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=800&q=80&auto=format&fit=crop", description: "A tranquil resort on the backwaters with houseboat tours, Ayurvedic spa treatments and a lagoon pool." }
  ];

  var WISHLIST_KEY = "hotels-wishlist";
  var SEARCH_PREFS_KEY = "hotels-search-prefs";
  var BOOKINGS_KEY = "hotel_bookings";

  var state = {
    city: "all",
    checkIn: "",
    checkOut: "",
    guests: 2,
    rooms: 1,
    maxPrice: 20000,
    stars: [],
    types: [],
    amenities: [],
    sort: "default"
  };

  var selectedHotelId = null;
  var currencyFormatter = new Intl.NumberFormat("en-IN");

  function formatCurrency(amount) {
    return "\u20B9" + currencyFormatter.format(amount);
  }

  function safeGetItem(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function getWishlist() {
    var stored = safeGetItem(WISHLIST_KEY);
    return Array.isArray(stored) ? stored : [];
  }

  function setWishlist(list) {
    safeSetItem(WISHLIST_KEY, list);
  }

  function toggleWishlist(hotelId) {
    var list = getWishlist();
    var index = list.indexOf(hotelId);
    if (index === -1) {
      list.push(hotelId);
    } else {
      list.splice(index, 1);
    }
    setWishlist(list);
    renderHotels();
  }

  function getBookings() {
    var stored = safeGetItem(BOOKINGS_KEY);
    return Array.isArray(stored) ? stored : [];
  }

  function setBookings(list) {
    safeSetItem(BOOKINGS_KEY, list);
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split("-");
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    return new Date(y, m - 1, d);
  }

  function todayDateOnly() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function nightsBetween(checkInStr, checkOutStr) {
    var checkIn = parseDate(checkInStr);
    var checkOut = parseDate(checkOutStr);
    if (!checkIn || !checkOut) return 0;
    var msPerDay = 24 * 60 * 60 * 1000;
    var diff = Math.round((checkOut.getTime() - checkIn.getTime()) / msPerDay);
    return diff > 0 ? diff : 0;
  }

  function generateBookingId() {
    var random = Math.floor(10000 + Math.random() * 89999);
    return "WANDER" + random;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  var searchForm = document.getElementById("hotelsSearchForm");
  var cityInput = document.getElementById("hotelsCity");
  var checkInInput = document.getElementById("hotelsCheckIn");
  var checkOutInput = document.getElementById("hotelsCheckOut");
  var guestsInput = document.getElementById("hotelsGuests");
  var roomsInput = document.getElementById("hotelsRooms");
  var checkInError = document.getElementById("hotelsCheckInError");
  var checkOutError = document.getElementById("hotelsCheckOutError");
  var guestsError = document.getElementById("hotelsGuestsError");
  var roomsError = document.getElementById("hotelsRoomsError");
  var nightsSummary = document.getElementById("hotelsNightsSummary");

  var priceRange = document.getElementById("hotelsPriceRange");
  var priceRangeValue = document.getElementById("hotelsPriceRangeValue");
  var starFiltersWrap = document.getElementById("hotelsStarFilters");
  var typeFiltersWrap = document.getElementById("hotelsTypeFilters");
  var amenityFiltersWrap = document.getElementById("hotelsAmenityFilters");
  var clearFiltersBtn = document.getElementById("hotelsClearFilters");
  var emptyClearFiltersBtn = document.getElementById("hotelsEmptyClearFilters");

  var sortSelect = document.getElementById("hotelsSort");
  var resultCountEl = document.getElementById("hotelsResultCount");
  var hotelsGrid = document.getElementById("hotelsGrid");
  var emptyState = document.getElementById("hotelsEmptyState");

  var mobileFilterToggle = document.getElementById("hotelsMobileFilterToggle");
  var filterSidebar = document.getElementById("hotelsFilterSidebar");

  var bookingsList = document.getElementById("hotelsBookingsList");
  var bookingsEmptyState = document.getElementById("hotelsBookingsEmptyState");

  var detailsModal = document.getElementById("hotelsDetailsModal");
  var detailsModalBody = document.getElementById("hotelsDetailsModalBody");
  var detailsModalClose = document.getElementById("hotelsDetailsModalClose");

  var bookingModal = document.getElementById("hotelsBookingModal");
  var bookingModalBody = document.getElementById("hotelsBookingModalBody");
  var bookingModalClose = document.getElementById("hotelsBookingModalClose");

  function maxHotelPrice() {
    var max = 0;
    hotelsData.forEach(function (hotel) {
      if (hotel.pricePerNight > max) max = hotel.pricePerNight;
    });
    return max;
  }

  function initPriceRange() {
    var max = Math.ceil(maxHotelPrice() / 500) * 500;
    priceRange.max = max;
    priceRange.value = max;
    state.maxPrice = max;
    priceRangeValue.textContent = formatCurrency(max);
  }

  function restoreSearchPrefs() {
    var prefs = safeGetItem(SEARCH_PREFS_KEY);
    if (!prefs) return;
    if (prefs.city) {
      state.city = prefs.city;
      cityInput.value = prefs.city;
    }
    if (prefs.guests) {
      state.guests = prefs.guests;
      guestsInput.value = prefs.guests;
    }
    if (prefs.rooms) {
      state.rooms = prefs.rooms;
      roomsInput.value = prefs.rooms;
    }
  }

  function saveSearchPrefs() {
    safeSetItem(SEARCH_PREFS_KEY, {
      city: state.city,
      guests: state.guests,
      rooms: state.rooms
    });
  }

  function clearFieldErrors() {
    checkInError.textContent = "";
    checkOutError.textContent = "";
    guestsError.textContent = "";
    roomsError.textContent = "";
  }

  function validateSearchForm() {
    clearFieldErrors();
    var valid = true;
    var checkInVal = checkInInput.value;
    var checkOutVal = checkOutInput.value;
    var guestsVal = parseInt(guestsInput.value, 10);
    var roomsVal = parseInt(roomsInput.value, 10);

    if (checkInVal) {
      var checkInDate = parseDate(checkInVal);
      if (checkInDate && checkInDate.getTime() < todayDateOnly().getTime()) {
        checkInError.textContent = "Check-in cannot be in the past.";
        valid = false;
      }
    }

    if (checkInVal && checkOutVal) {
      var nights = nightsBetween(checkInVal, checkOutVal);
      if (nights <= 0) {
        checkOutError.textContent = "Check-out must be later than check-in.";
        valid = false;
      }
    }

    if (isNaN(guestsVal) || guestsVal < 1) {
      guestsError.textContent = "Guests must be at least 1.";
      valid = false;
    }

    if (isNaN(roomsVal) || roomsVal < 1) {
      roomsError.textContent = "Rooms must be at least 1.";
      valid = false;
    }

    return valid;
  }

  function updateNightsSummary() {
    var nights = nightsBetween(checkInInput.value, checkOutInput.value);
    if (checkInInput.value && checkOutInput.value && nights > 0) {
      nightsSummary.textContent = nights + (nights === 1 ? " night selected" : " nights selected");
    } else {
      nightsSummary.textContent = "";
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    if (!validateSearchForm()) return;
    state.city = cityInput.value;
    state.checkIn = checkInInput.value;
    state.checkOut = checkOutInput.value;
    state.guests = parseInt(guestsInput.value, 10);
    state.rooms = parseInt(roomsInput.value, 10);
    saveSearchPrefs();
    updateNightsSummary();
    renderHotels();
  }

  function collectCheckboxValues(wrap) {
    var values = [];
    wrap.querySelectorAll("input[type='checkbox']:checked").forEach(function (box) {
      values.push(box.value);
    });
    return values;
  }

  function handleFilterChange() {
    state.stars = collectCheckboxValues(starFiltersWrap).map(function (v) { return parseInt(v, 10); });
    state.types = collectCheckboxValues(typeFiltersWrap);
    state.amenities = collectCheckboxValues(amenityFiltersWrap);
    state.maxPrice = parseInt(priceRange.value, 10);
    priceRangeValue.textContent = formatCurrency(state.maxPrice);
    renderHotels();
  }

  function clearAllFilters() {
    starFiltersWrap.querySelectorAll("input[type='checkbox']").forEach(function (box) { box.checked = false; });
    typeFiltersWrap.querySelectorAll("input[type='checkbox']").forEach(function (box) { box.checked = false; });
    amenityFiltersWrap.querySelectorAll("input[type='checkbox']").forEach(function (box) { box.checked = false; });
    state.stars = [];
    state.types = [];
    state.amenities = [];
    initPriceRange();
    cityInput.value = "all";
    state.city = "all";
    saveSearchPrefs();
    renderHotels();
  }

  function getFilteredHotels() {
    return hotelsData.filter(function (hotel) {
      if (state.city !== "all" && hotel.city !== state.city) return false;
      if (hotel.pricePerNight > state.maxPrice) return false;
      if (state.stars.length && state.stars.indexOf(hotel.stars) === -1) return false;
      if (state.types.length && state.types.indexOf(hotel.type) === -1) return false;
      if (state.amenities.length) {
        var hasAll = state.amenities.every(function (amenity) {
          return hotel.amenities.indexOf(amenity) !== -1;
        });
        if (!hasAll) return false;
      }
      return true;
    });
  }

  function sortHotels(list) {
    var sorted = list.slice();
    switch (state.sort) {
      case "price-asc":
        sorted.sort(function (a, b) { return a.pricePerNight - b.pricePerNight; });
        break;
      case "price-desc":
        sorted.sort(function (a, b) { return b.pricePerNight - a.pricePerNight; });
        break;
      case "rating-desc":
        sorted.sort(function (a, b) { return b.rating - a.rating; });
        break;
      case "name-asc":
        sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
        break;
      default:
        break;
    }
    return sorted;
  }

  function starString(stars) {
    var filled = "\u2605".repeat(stars);
    var empty = "\u2606".repeat(5 - stars);
    return filled + empty;
  }

  function buildHotelCard(hotel) {
    var wishlist = getWishlist();
    var isWishlisted = wishlist.indexOf(hotel.id) !== -1;

    var card = el("div", "hotels-hotel-card");
    card.setAttribute("data-hotel-id", hotel.id);

    var imageWrap = el("div", "hotels-card-image-wrap");
    var img = document.createElement("img");
    img.src = hotel.image;
    img.alt = hotel.name + " in " + hotel.city;
    img.loading = "lazy";
    img.onerror = function () {
      img.onerror = null;
      img.src = FALLBACK_IMAGE;
    };
    imageWrap.appendChild(img);

    var typeBadge = el("span", "hotels-card-type-badge", hotel.type);
    imageWrap.appendChild(typeBadge);

    var wishlistBtn = el("button", "hotels-wishlist-button" + (isWishlisted ? " hotels-wishlist-active" : ""));
    wishlistBtn.type = "button";
    wishlistBtn.setAttribute("aria-label", isWishlisted ? "Remove from wishlist" : "Add to wishlist");
    wishlistBtn.textContent = isWishlisted ? "\u2665" : "\u2661";
    wishlistBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      toggleWishlist(hotel.id);
    });
    imageWrap.appendChild(wishlistBtn);

    card.appendChild(imageWrap);

    var body = el("div", "hotels-card-body");

    var topRow = el("div", "hotels-card-top-row");
    var nameWrap = document.createElement("div");
    nameWrap.appendChild(el("h4", "hotels-card-name", hotel.name));
    nameWrap.appendChild(el("p", "hotels-card-city", hotel.city));
    topRow.appendChild(nameWrap);
    topRow.appendChild(el("span", "hotels-card-rating", hotel.rating.toFixed(1) + " \u2605"));
    body.appendChild(topRow);

    body.appendChild(el("div", "hotels-card-stars", starString(hotel.stars)));

    var amenitiesWrap = el("div", "hotels-card-amenities");
    hotel.amenities.slice(0, 4).forEach(function (amenity) {
      amenitiesWrap.appendChild(el("span", "hotels-amenity-icon", amenity));
    });
    body.appendChild(amenitiesWrap);

    var bottomRow = el("div", "hotels-card-bottom-row");
    var priceEl = el("div", "hotels-card-price");
    priceEl.appendChild(document.createTextNode(formatCurrency(hotel.pricePerNight)));
    priceEl.appendChild(el("span", null, " / night"));
    bottomRow.appendChild(priceEl);

    var actions = el("div", "hotels-card-actions");
    var detailsBtn = el("button", "hotels-btn-details", "View Details");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", function () { openDetailsModal(hotel.id); });
    var bookBtn = el("button", "hotels-btn-book", "Book Now");
    bookBtn.type = "button";
    bookBtn.addEventListener("click", function () { openBookingModal(hotel.id); });
    actions.appendChild(detailsBtn);
    actions.appendChild(bookBtn);
    bottomRow.appendChild(actions);

    body.appendChild(bottomRow);
    card.appendChild(body);

    return card;
  }

  function renderHotels() {
    var filtered = getFilteredHotels();
    var sorted = sortHotels(filtered);

    hotelsGrid.innerHTML = "";

    if (sorted.length === 0) {
      emptyState.hidden = false;
      hotelsGrid.hidden = true;
    } else {
      emptyState.hidden = true;
      hotelsGrid.hidden = false;
      sorted.forEach(function (hotel) {
        hotelsGrid.appendChild(buildHotelCard(hotel));
      });
    }

    resultCountEl.textContent = "Showing " + sorted.length + " of " + hotelsData.length + " stays";
  }

  function findHotelById(id) {
    for (var i = 0; i < hotelsData.length; i++) {
      if (hotelsData[i].id === id) return hotelsData[i];
    }
    return null;
  }

  function lockScroll(locked) {
    document.body.style.overflow = locked ? "hidden" : "";
  }

  function openDetailsModal(hotelId) {
    var hotel = findHotelById(hotelId);
    if (!hotel) return;

    detailsModalBody.innerHTML = "";

    var img = document.createElement("img");
    img.src = hotel.image;
    img.alt = hotel.name + " in " + hotel.city;
    img.className = "hotels-details-image";
    img.onerror = function () {
      img.onerror = null;
      img.src = FALLBACK_IMAGE;
    };
    detailsModalBody.appendChild(img);

    var title = el("h2", "hotels-details-title", hotel.name);
    title.id = "hotelsDetailsModalTitle";
    detailsModalBody.appendChild(title);

    var metaWrap = el("div", "hotels-details-meta");
    metaWrap.appendChild(el("span", null, hotel.city));
    metaWrap.appendChild(el("span", null, starString(hotel.stars)));
    metaWrap.appendChild(el("span", null, hotel.rating.toFixed(1) + " customer rating"));
    metaWrap.appendChild(el("span", null, hotel.type));
    detailsModalBody.appendChild(metaWrap);

    detailsModalBody.appendChild(el("p", "hotels-details-description", hotel.description));

    detailsModalBody.appendChild(el("p", "hotels-details-amenities-title", "Amenities"));
    var amenitiesWrap = el("div", "hotels-card-amenities");
    hotel.amenities.forEach(function (amenity) {
      amenitiesWrap.appendChild(el("span", "hotels-amenity-icon", amenity));
    });
    detailsModalBody.appendChild(amenitiesWrap);

    var priceRow = el("div", "hotels-details-price-row");
    var priceEl = el("div", "hotels-details-price", formatCurrency(hotel.pricePerNight) + " / night");
    priceRow.appendChild(priceEl);
    var bookBtn = el("button", "hotels-btn-book", "Book Now");
    bookBtn.type = "button";
    bookBtn.addEventListener("click", function () {
      closeDetailsModal();
      openBookingModal(hotel.id);
    });
    priceRow.appendChild(bookBtn);
    detailsModalBody.appendChild(priceRow);

    detailsModal.hidden = false;
    lockScroll(true);
    detailsModalClose.focus();
  }

  function closeDetailsModal() {
    detailsModal.hidden = true;
    lockScroll(false);
  }

  function buildBookingForm(hotel) {
    var wrap = el("div", "hotels-booking-form");
    var title = el("h2", null, "Book " + hotel.name);
    title.id = "hotelsBookingModalTitle";
    wrap.appendChild(title);

    var errorBanner = el("p", "hotels-error-message", "");
    errorBanner.id = "hotelsBookingFormError";

    var grid = el("div", "hotels-booking-grid");

    function field(labelText, inputId, type, value, attrs) {
      var label = el("label", null, labelText);
      label.htmlFor = inputId;
      var input = document.createElement("input");
      input.type = type;
      input.id = inputId;
      input.value = value;
      if (attrs) {
        Object.keys(attrs).forEach(function (key) { input.setAttribute(key, attrs[key]); });
      }
      label.appendChild(input);
      return label;
    }

    var nameField = field("Full Name", "hotelsBookingName", "text", "");
    var emailField = field("Email", "hotelsBookingEmail", "email", "");
    var phoneField = field("Phone Number", "hotelsBookingPhone", "tel", "");
    var checkInField = field("Check-in", "hotelsBookingCheckIn", "date", state.checkIn || "");
    var checkOutField = field("Check-out", "hotelsBookingCheckOut", "date", state.checkOut || "");
    var guestsField = field("Guests", "hotelsBookingGuests", "number", state.guests || 2, { min: "1", max: "10" });
    var roomsField = field("Rooms", "hotelsBookingRooms", "number", state.rooms || 1, { min: "1", max: "5" });

    grid.appendChild(nameField);
    grid.appendChild(emailField);
    grid.appendChild(phoneField);
    grid.appendChild(checkInField);
    grid.appendChild(checkOutField);
    grid.appendChild(guestsField);
    grid.appendChild(roomsField);

    wrap.appendChild(grid);
    wrap.appendChild(errorBanner);

    var summary = el("div", "hotels-booking-summary");
    var summaryHotel = el("div", null, "Hotel: " + hotel.name + " (" + hotel.city + ")");
    var summaryPrice = el("div", null, "Price per night: " + formatCurrency(hotel.pricePerNight));
    var summaryNights = el("div", null, "Nights: 0");
    var summaryTotal = el("div", "hotels-booking-summary-total", "Total: " + formatCurrency(0));
    summary.appendChild(summaryHotel);
    summary.appendChild(summaryPrice);
    summary.appendChild(summaryNights);
    summary.appendChild(summaryTotal);
    wrap.appendChild(summary);

    var confirmBtn = el("button", "hotels-confirm-booking-button", "Confirm Booking");
    confirmBtn.type = "button";
    wrap.appendChild(confirmBtn);

    function recalculate() {
      var checkInVal = document.getElementById("hotelsBookingCheckIn").value;
      var checkOutVal = document.getElementById("hotelsBookingCheckOut").value;
      var roomsVal = parseInt(document.getElementById("hotelsBookingRooms").value, 10) || 0;
      var nights = nightsBetween(checkInVal, checkOutVal);
      var total = nights > 0 && roomsVal > 0 ? hotel.pricePerNight * nights * roomsVal : 0;
      summaryNights.textContent = "Nights: " + nights;
      summaryTotal.textContent = "Total: " + formatCurrency(total);
      return { checkInVal: checkInVal, checkOutVal: checkOutVal, nights: nights, total: total, roomsVal: roomsVal };
    }

    document.getElementById("hotelsBookingCheckIn").addEventListener("change", recalculate);
    document.getElementById("hotelsBookingCheckOut").addEventListener("change", recalculate);
    document.getElementById("hotelsBookingRooms").addEventListener("input", recalculate);

    confirmBtn.addEventListener("click", function () {
      errorBanner.textContent = "";
      var nameVal = document.getElementById("hotelsBookingName").value.trim();
      var emailVal = document.getElementById("hotelsBookingEmail").value.trim();
      var phoneVal = document.getElementById("hotelsBookingPhone").value.trim();
      var guestsVal = parseInt(document.getElementById("hotelsBookingGuests").value, 10);
      var calc = recalculate();

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phonePattern = /^[0-9]{10}$/;

      if (!nameVal) {
        errorBanner.textContent = "Please enter your name.";
        return;
      }
      if (!emailPattern.test(emailVal)) {
        errorBanner.textContent = "Please enter a valid email address.";
        return;
      }
      if (!phonePattern.test(phoneVal)) {
        errorBanner.textContent = "Please enter a valid 10-digit phone number.";
        return;
      }
      if (!calc.checkInVal || !calc.checkOutVal) {
        errorBanner.textContent = "Please enter valid check-in and check-out dates.";
        return;
      }
      if (calc.nights <= 0) {
        errorBanner.textContent = "Check-out must be after check-in.";
        return;
      }
      if (isNaN(guestsVal) || guestsVal < 1) {
        errorBanner.textContent = "Guests must be at least 1.";
        return;
      }
      if (calc.roomsVal < 1) {
        errorBanner.textContent = "Rooms must be at least 1.";
        return;
      }

      var booking = {
        bookingId: generateBookingId(),
        hotelId: hotel.id,
        hotelName: hotel.name,
        city: hotel.city,
        customerName: nameVal,
        email: emailVal,
        phone: phoneVal,
        checkIn: calc.checkInVal,
        checkOut: calc.checkOutVal,
        nights: calc.nights,
        guests: guestsVal,
        rooms: calc.roomsVal,
        pricePerNight: hotel.pricePerNight,
        totalPrice: calc.total,
        status: "Confirmed",
        bookingDate: new Date().toISOString()
      };

      var bookings = getBookings();
      bookings.push(booking);
      setBookings(bookings);
      renderBookingSuccess(booking);
      renderBookingsList();
    });

    recalculate();

    return wrap;
  }

  function renderBookingSuccess(booking) {
    bookingModalBody.innerHTML = "";
    var wrap = el("div", "hotels-booking-success");
    wrap.appendChild(el("div", "hotels-booking-success-icon", "\u2713"));
    wrap.appendChild(el("h2", null, "Booking Confirmed"));
    wrap.appendChild(el("p", null, "Your stay at " + booking.hotelName + " has been booked successfully."));

    var details = el("div", "hotels-booking-success-details");
    details.appendChild(el("div", null, "Booking ID: " + booking.bookingId));
    details.appendChild(el("div", null, "Hotel: " + booking.hotelName));
    details.appendChild(el("div", null, "City: " + booking.city));
    details.appendChild(el("div", null, "Check-in: " + booking.checkIn));
    details.appendChild(el("div", null, "Check-out: " + booking.checkOut));
    details.appendChild(el("div", null, "Nights: " + booking.nights));
    details.appendChild(el("div", null, "Total Amount: " + formatCurrency(booking.totalPrice)));
    wrap.appendChild(details);

    var closeBtn = el("button", "hotels-booking-success-close", "Close");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeBookingModal);
    wrap.appendChild(closeBtn);

    bookingModalBody.appendChild(wrap);
  }

  function openBookingModal(hotelId) {
    var hotel = findHotelById(hotelId);
    if (!hotel) return;
    selectedHotelId = hotelId;
    bookingModalBody.innerHTML = "";
    bookingModalBody.appendChild(buildBookingForm(hotel));
    bookingModal.hidden = false;
    lockScroll(true);
    bookingModalClose.focus();
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
    lockScroll(false);
    selectedHotelId = null;
  }

  function renderBookingsList() {
    var bookings = getBookings();
    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
      bookingsEmptyState.hidden = false;
      bookingsList.hidden = true;
      return;
    }

    bookingsEmptyState.hidden = true;
    bookingsList.hidden = false;

    bookings.slice().reverse().forEach(function (booking) {
      var card = el("div", "hotels-booking-card");

      var info = el("div", "hotels-booking-card-info");
      info.appendChild(el("span", "hotels-booking-card-id", booking.bookingId));
      info.appendChild(el("span", "hotels-booking-card-hotel", booking.hotelName + " \u2014 " + booking.city));
      info.appendChild(el("span", "hotels-booking-card-meta", booking.customerName + " \u00b7 " + booking.checkIn + " to " + booking.checkOut + " \u00b7 " + booking.nights + " nights \u00b7 " + booking.guests + " guests \u00b7 " + booking.rooms + " rooms"));
      info.appendChild(el("span", "hotels-booking-card-meta", formatCurrency(booking.pricePerNight) + " / night"));
      card.appendChild(info);

      var right = el("div", "hotels-booking-card-right");
      right.appendChild(el("div", "hotels-booking-card-total", formatCurrency(booking.totalPrice)));

      var statusClass = booking.status === "Cancelled" ? "hotels-booking-status hotels-booking-status-cancelled" : "hotels-booking-status hotels-booking-status-confirmed";
      right.appendChild(el("span", statusClass, booking.status));

      var cancelBtn = el("button", "hotels-cancel-booking-button", booking.status === "Cancelled" ? "Cancelled" : "Cancel");
      cancelBtn.type = "button";
      if (booking.status === "Cancelled") {
        cancelBtn.disabled = true;
      } else {
        cancelBtn.addEventListener("click", function () {
          var confirmed = window.confirm("Are you sure you want to cancel this booking?");
          if (!confirmed) return;
          var allBookings = getBookings();
          var target = allBookings.filter(function (item) { return item.bookingId === booking.bookingId; })[0];
          if (target) {
            target.status = "Cancelled";
            setBookings(allBookings);
            renderBookingsList();
          }
        });
      }
      right.appendChild(cancelBtn);

      card.appendChild(right);
      bookingsList.appendChild(card);
    });
  }

  function bindEvents() {
    searchForm.addEventListener("submit", handleSearchSubmit);
    checkInInput.addEventListener("change", updateNightsSummary);
    checkOutInput.addEventListener("change", updateNightsSummary);

    priceRange.addEventListener("input", handleFilterChange);
    starFiltersWrap.addEventListener("change", handleFilterChange);
    typeFiltersWrap.addEventListener("change", handleFilterChange);
    amenityFiltersWrap.addEventListener("change", handleFilterChange);

    clearFiltersBtn.addEventListener("click", clearAllFilters);
    emptyClearFiltersBtn.addEventListener("click", clearAllFilters);

    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      renderHotels();
    });

    mobileFilterToggle.addEventListener("click", function () {
      var isOpen = filterSidebar.classList.toggle("hotels-filter-sidebar-open");
      mobileFilterToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    detailsModalClose.addEventListener("click", closeDetailsModal);
    detailsModal.addEventListener("click", function (event) {
      if (event.target === detailsModal) closeDetailsModal();
    });

    bookingModalClose.addEventListener("click", closeBookingModal);
    bookingModal.addEventListener("click", function (event) {
      if (event.target === bookingModal) closeBookingModal();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (!detailsModal.hidden) closeDetailsModal();
        if (!bookingModal.hidden) closeBookingModal();
      }
    });
  }

  function init() {
    initPriceRange();
    restoreSearchPrefs();
    updateNightsSummary();
    bindEvents();
    renderHotels();
    renderBookingsList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

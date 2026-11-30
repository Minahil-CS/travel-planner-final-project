// ===== WANDERLY DESTINATION EXPLORER =====

const IMG = '../assets/images/';

const destinations = [
  { id: 1, name: 'Goa', country: 'India', category: 'Beach', bestSeason: 'Nov - Feb', rating: 4.6, cost: 3500, image: IMG + 'goa.jpg',
    desc: 'Golden beaches, Portuguese heritage, seafood shacks and a lively nightlife.',
    attractions: ['Baga Beach', 'Basilica of Bom Jesus', 'Fort Aguada', 'Dudhsagar Falls'] },
  { id: 2, name: 'Manali', country: 'India', category: 'Mountain', bestSeason: 'Mar - Jun', rating: 4.7, cost: 3000, image: IMG + 'manali.jpg',
    desc: 'A Himalayan hill town with snow peaks, pine forests and adventure sports.',
    attractions: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Old Manali Cafes'] },
  { id: 3, name: 'Jaipur', country: 'India', category: 'Heritage', bestSeason: 'Oct - Mar', rating: 4.5, cost: 3200, image: IMG + 'jaipur.jpg',
    desc: 'The Pink City, famous for royal palaces, forts and colorful bazaars.',
    attractions: ['Hawa Mahal', 'Amber Fort', 'City Palace', 'Jantar Mantar'] },
  { id: 4, name: 'Kerala', country: 'India', category: 'Nature', bestSeason: 'Sep - Mar', rating: 4.8, cost: 3800, image: IMG + 'kerala.jpg',
    desc: 'Peaceful backwaters, houseboats, spice gardens and green hills.',
    attractions: ['Alleppey Backwaters', 'Kumarakom', 'Periyar Wildlife Sanctuary', 'Kovalam Beach'] },
  { id: 5, name: 'Paris', country: 'France', category: 'City', bestSeason: 'Apr - Jun', rating: 4.7, cost: 12000, image: IMG + 'paris.jpg',
    desc: 'The city of art, fashion, cafes and the iconic Eiffel Tower.',
    attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Seine River Cruise'] },
  { id: 6, name: 'Maldives', country: 'Maldives', category: 'Beach', bestSeason: 'Nov - Apr', rating: 4.9, cost: 15000, image: IMG + 'maldives.jpg',
    desc: 'Crystal clear lagoons, white sand and overwater villas.',
    attractions: ['Overwater Villas', 'Snorkeling at Coral Reefs', 'Sunset Cruise', 'Male City'] },
  { id: 7, name: 'Andaman', country: 'India', category: 'Adventure', bestSeason: 'Oct - May', rating: 4.6, cost: 5000, image: IMG + 'andaman.jpg',
    desc: 'Turquoise water, coral reefs and some of the best diving in India.',
    attractions: ['Radhanagar Beach', 'Scuba Diving at Havelock', 'Cellular Jail', 'Neil Island'] },
  { id: 8, name: 'Ooty', country: 'India', category: 'Mountain', bestSeason: 'Oct - Jun', rating: 4.4, cost: 2800, image: IMG + 'ooty.jpg',
    desc: 'A cool Nilgiri hill station with tea gardens and a toy train.',
    attractions: ['Botanical Gardens', 'Ooty Lake', 'Nilgiri Mountain Railway', 'Doddabetta Peak'] },
  { id: 9, name: 'Varanasi', country: 'India', category: 'Heritage', bestSeason: 'Oct - Mar', rating: 4.5, cost: 2500, image: IMG + 'varanasi.jpg',
    desc: 'One of the oldest living cities, known for its ghats and evening aarti.',
    attractions: ['Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Sarnath', 'Boat Ride on the Ganga'] },
  { id: 10, name: 'Tokyo', country: 'Japan', category: 'City', bestSeason: 'Mar - May', rating: 4.8, cost: 11000, image: IMG + 'tokyo.jpg',
    desc: 'A modern city that mixes technology, temples, food and culture.',
    attractions: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Skytree', 'Meiji Shrine'] },
  { id: 11, name: 'Rishikesh', country: 'India', category: 'Adventure', bestSeason: 'Sep - Nov', rating: 4.6, cost: 2600, image: IMG + 'rishikesh.jpg',
    desc: 'The yoga capital of the world, with white water rafting on the Ganga.',
    attractions: ['River Rafting', 'Laxman Jhula', 'Triveni Ghat Aarti', 'Bungee Jumping'] },
  { id: 12, name: 'Munnar', country: 'India', category: 'Nature', bestSeason: 'Sep - Mar', rating: 4.7, cost: 3000, image: IMG + 'munnar.jpg',
    desc: 'Rolling tea plantations, misty hills and waterfalls.',
    attractions: ['Tea Plantations', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station'] }
];

// ---------- State ----------
let activeCat = 'All';
let searchText = '';
let sortBy = 'rating';
let favOnly = false;
let favorites = loadFavorites();

const grid = document.getElementById('destGrid');
const emptyMsg = document.getElementById('destEmpty');
const countText = document.getElementById('destCount');
const searchInput = document.getElementById('destSearch');
const sortSelect = document.getElementById('destSort');
const favToggle = document.getElementById('destFavToggle');
const filterBox = document.getElementById('destFilters');

// ---------- Favorites storage ----------
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem('destinations_favs')) || [];
  } catch (e) {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem('destinations_favs', JSON.stringify(favorites));
  } catch (e) {}
}

// ---------- Icons (SVG, no emoji) ----------
const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-9.7-10C1.2 7.7 3.2 5 6.2 5c2 0 3.5 1.1 4.3 2.5h3c.8-1.4 2.3-2.5 4.3-2.5 3 0 5 2.7 3.9 6C20 15.8 12 21 12 21z"/></svg>';
const starSvg = '<svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';

// ---------- Filter, sort, render ----------
function getVisible() {
  const q = searchText.trim().toLowerCase();

  let list = destinations.filter(function (d) {
    const text = (d.name + ' ' + d.country + ' ' + d.category + ' ' + d.attractions.join(' ')).toLowerCase();
    const matchSearch = q === '' || text.indexOf(q) !== -1;
    const matchCat = activeCat === 'All' || d.category === activeCat;
    const matchFav = !favOnly || favorites.indexOf(d.id) !== -1;
    return matchSearch && matchCat && matchFav;
  });

  list.sort(function (a, b) {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'costLow') return a.cost - b.cost;
    if (sortBy === 'costHigh') return b.cost - a.cost;
    return a.name.localeCompare(b.name);
  });

  return list;
}

function render(highlightId) {
  const list = getVisible();
  grid.innerHTML = '';

  list.forEach(function (d) {
    const isFav = favorites.indexOf(d.id) !== -1;
    const card = document.createElement('div');
    card.className = 'card dest-card' + (d.id === highlightId ? ' dest-highlight' : '');
    card.id = 'dest-' + d.id;
    card.innerHTML =
      '<div class="dest-card-img" style="background-image:url(\'' + d.image + '\')">' +
        '<span class="dest-tag">' + d.category + '</span>' +
        '<button class="dest-fav' + (isFav ? ' active' : '') + '" data-id="' + d.id + '" aria-label="Add to favorites">' + heartSvg + '</button>' +
      '</div>' +
      '<div class="dest-card-body">' +
        '<h3>' + d.name + '</h3>' +
        '<p class="dest-country">' + d.country + ' | Best time: ' + d.bestSeason + '</p>' +
        '<p class="dest-rating">' + starSvg + d.rating.toFixed(1) + '</p>' +
        '<p class="dest-cost">From <span>Rs. ' + d.cost.toLocaleString('en-IN') + '</span> per day</p>' +
        '<button class="btn btn-primary dest-view" data-id="' + d.id + '">View Details</button>' +
      '</div>';
    grid.appendChild(card);
  });

  countText.textContent = 'Showing ' + list.length + ' of ' + destinations.length + ' destinations';
  emptyMsg.style.display = list.length === 0 ? 'block' : 'none';
}

// ---------- Modal ----------
const modal = document.getElementById('destModal');

function openModal(id) {
  const d = destinations.find(function (x) { return x.id === id; });
  if (!d) return;

  document.getElementById('destModalImg').style.backgroundImage = "url('" + d.image + "')";
  document.getElementById('destModalName').textContent = d.name;
  document.getElementById('destModalMeta').textContent = d.country + ' | ' + d.category;
  document.getElementById('destModalDesc').textContent = d.desc;
  document.getElementById('destModalFacts').innerHTML =
    '<div class="dest-fact"><strong>' + d.rating.toFixed(1) + ' / 5</strong>Rating</div>' +
    '<div class="dest-fact"><strong>' + d.bestSeason + '</strong>Best Season</div>' +
    '<div class="dest-fact"><strong>Rs. ' + d.cost.toLocaleString('en-IN') + '</strong>Per Day</div>';

  const list = document.getElementById('destModalList');
  list.innerHTML = '';
  d.attractions.forEach(function (a) {
    const li = document.createElement('li');
    li.textContent = a;
    list.appendChild(li);
  });

  modal.classList.add('open');
}

function closeModal() {
  modal.classList.remove('open');
}

document.getElementById('destModalClose').addEventListener('click', closeModal);
modal.addEventListener('click', function (e) {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// ---------- Events ----------
searchInput.addEventListener('input', function () {
  searchText = searchInput.value;
  render();
});

sortSelect.addEventListener('change', function () {
  sortBy = sortSelect.value;
  render();
});

filterBox.addEventListener('click', function (e) {
  const btn = e.target.closest('.dest-filter-btn');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  document.querySelectorAll('.dest-filter-btn').forEach(function (b) {
    b.classList.toggle('active', b === btn);
  });
  render();
});

favToggle.addEventListener('click', function () {
  favOnly = !favOnly;
  favToggle.classList.toggle('active', favOnly);
  render();
});

grid.addEventListener('click', function (e) {
  const favBtn = e.target.closest('.dest-fav');
  const viewBtn = e.target.closest('.dest-view');

  if (favBtn) {
    const id = parseInt(favBtn.dataset.id, 10);
    const index = favorites.indexOf(id);
    if (index === -1) {
      favorites.push(id);
    } else {
      favorites.splice(index, 1);
    }
    saveFavorites();
    render();
  }

  if (viewBtn) {
    openModal(parseInt(viewBtn.dataset.id, 10));
  }
});

// ---------- Start: read ?search= from the Home page ----------
(function init() {
  const params = new URLSearchParams(window.location.search);
  const q = (params.get('search') || '').trim();
  const exact = destinations.find(function (d) {
    return d.name.toLowerCase() === q.toLowerCase();
  });

  if (exact) {
    // Explore button: show ALL destinations, highlight and open the chosen one
    render(exact.id);
    const card = document.getElementById('dest-' + exact.id);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    openModal(exact.id);
    setTimeout(function () {
      if (card) card.classList.remove('dest-highlight');
    }, 5000);
  } else {
    // Normal search text from the Home search bar
    searchText = q;
    searchInput.value = q;
    render();
  }
})();

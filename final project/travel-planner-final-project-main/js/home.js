// ===== WANDERLY HOME PAGE SCRIPT =====

// 1. HERO SEARCH -> goes to Destination Explorer with the search text
const searchForm = document.getElementById('homeSearchForm');
const searchInput = document.getElementById('homeSearchInput');

searchForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = searchInput.value.trim();
  if (text) {
    window.location.href = 'pages/destinations.html?search=' + encodeURIComponent(text);
  }
});

// 2. ANIMATED COUNTERS (start when scrolled into view)
const counters = document.querySelectorAll('.home-counter');

function runCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target).toLocaleString() + '+';
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(function (entries, observer) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(function (c) {
  counterObserver.observe(c);
});

// 3. TESTIMONIALS SLIDER (auto-rotate + Previous/Next buttons)
const testimonials = [
  { text: 'Wanderly made planning our Goa trip so easy. The budget tool saved us a lot!', name: 'Aarav, Chennai' },
  { text: 'I loved the day-wise schedule. Our family trip was perfectly organized.', name: 'Meera, Bengaluru' },
  { text: 'The checklist helped me pack everything. Nothing was forgotten this time!', name: 'Rohit, Hyderabad' },
  { text: 'Finding hotels was super quick with the filters. Highly recommended.', name: 'Sneha, Mumbai' }
];

let slideIndex = 0;
const slideText = document.getElementById('homeSlideText');
const slideName = document.getElementById('homeSlideName');

function showSlide(i) {
  slideIndex = (i + testimonials.length) % testimonials.length;
  slideText.textContent = '"' + testimonials[slideIndex].text + '"';
  slideName.textContent = '- ' + testimonials[slideIndex].name;
}

document.getElementById('homePrev').addEventListener('click', function () {
  showSlide(slideIndex - 1);
  resetTimer();
});

document.getElementById('homeNext').addEventListener('click', function () {
  showSlide(slideIndex + 1);
  resetTimer();
});

let slideTimer = setInterval(function () {
  showSlide(slideIndex + 1);
}, 4000);

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(function () {
    showSlide(slideIndex + 1);
  }, 4000);
}

showSlide(0);

// 4. NEWSLETTER FORM (email validation + success message)
const newsForm = document.getElementById('homeNewsForm');
const newsEmail = document.getElementById('homeNewsEmail');
const newsMsg = document.getElementById('homeNewsMsg');

newsForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const email = newsEmail.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    newsMsg.textContent = 'Please enter a valid email address.';
    newsMsg.style.color = '#DC2626';
    return;
  }

  newsMsg.textContent = 'Thank you for subscribing! Check your inbox soon.';
  newsMsg.style.color = '#0B6E4F';
  newsForm.reset();
});

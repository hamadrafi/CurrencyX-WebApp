// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Utility function to check if element is in viewport
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top >= 0 && rect.top <= (window.innerHeight || document.documentElement.clientHeight);
}

// Animate Feature Cards
function animateFeatureCards() {
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    if (isInViewport(card) && !card.classList.contains('in-view')) {
      setTimeout(() => card.classList.add('in-view'), index * 200);
    }
  });
}

// Animate Why Choose Us Cards
function animateBenefitCards() {
  document.querySelectorAll('.benefit-card').forEach((card, index) => {
    if (isInViewport(card) && !card.classList.contains('in-view')) {
      setTimeout(() => card.classList.add('in-view'), index * 300);
    }
  });
}

// Animate Currency Converter Card
function animateConverterCard() {
  const card = document.querySelector('#currency-converter .card');
  if (isInViewport(card) && !card.classList.contains('in-view')) {
    setTimeout(() => card.classList.add('in-view'), 300); // Single card, no stagger
  }
}

// Handle scroll and load events
function handleScroll() {
  animateFeatureCards();
  animateBenefitCards();
  animateConverterCard();
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);
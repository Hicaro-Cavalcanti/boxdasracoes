document.addEventListener("DOMContentLoaded", function () {
  // --- Carrossel Moderno ---
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let current = 0;
  let autoInterval;

  function updateCarousel() {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === current);
    });
    // Move o track para centralizar o slide ativo
    const offset = -current * (slides[0].offsetWidth + 32);
    track.style.transform = `translateX(${offset}px)`;
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    updateCarousel();
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  function resetAuto() {
    clearInterval(autoInterval);
    autoInterval = setInterval(nextSlide, 5000);
  }

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetAuto();
  });

  nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetAuto();
  });

  window.addEventListener('resize', updateCarousel);

  // Inicialização do carrossel
  updateCarousel();
  autoInterval = setInterval(nextSlide, 5000);

  // --- Sidebars (Favoritos e Carrinho) ---
  const favBtn = document.getElementById("fav-btn");
  const cartBtn = document.getElementById("cart-btn");
  const favSidebar = document.getElementById("fav-sidebar");
  const cartSidebar = document.getElementById("cart-sidebar");
  let overlay = document.querySelector(".overlay");
  const closeBtns = document.querySelectorAll('.sidebar .close-btn');

  // Cria overlay se não existir
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.classList.add("overlay");
    document.body.appendChild(overlay);
  }

  function closeSidebars() {
    favSidebar?.classList.remove("open");
    cartSidebar?.classList.remove("open");
    overlay.classList.remove("show");
  }

  favBtn?.addEventListener("click", () => {
    const isOpen = favSidebar.classList.contains("open");
    closeSidebars();
    if (!isOpen) {
      favSidebar.classList.add("open");
      overlay.classList.add("show");
    }
  });

  cartBtn?.addEventListener("click", () => {
    const isOpen = cartSidebar.classList.contains("open");
    closeSidebars();
    if (!isOpen) {
      cartSidebar.classList.add("open");
      overlay.classList.add("show");
    }
  });

  overlay.addEventListener("click", closeSidebars);
  closeBtns.forEach(btn => btn.addEventListener("click", closeSidebars));

  // Acessibilidade: fecha sidebars com ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebars();
  });

  // --- Efeito de rolagem para o cabeçalho do logo ---
  const logoHeader = document.getElementById('logo-header');
  let lastScroll = window.scrollY;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 80 && window.scrollY > lastScroll) {
      logoHeader.classList.add('minimized');
    } else if (window.scrollY < lastScroll || window.scrollY <= 10) {
      logoHeader.classList.remove('minimized');
    }
    lastScroll = window.scrollY;
  });
});
/* =============================================
   MODVEST — script.js
   ============================================= */

// ── Product Data ──────────────────────────────
const products = [
  {
    id: 1, name: "All-Stars Hoodie", category: "Martin", price: 399000,
    badge: "Best Seller", filter: "Trend",
    img: "https://pbs.twimg.com/media/HCuDOQ_aUAgx1tK?format=jpg&name=4096x4096"
  },
  {
    id: 2, name: "Parachute Jacket", category: "Keonho", price: 265000, oldPrice: 350000,
    badge: "Sport Collection", filter: "sport",
    img: "https://pbs.twimg.com/media/HIld3FvbgAAv6n5?format=jpg&name=large"
  },
  {
    id: 3, name: "Shawl", category: "Seonghyeon", price: 165000,
    badge: "Winter Collection", filter: "winter",
    img: "https://pbs.twimg.com/media/HDETREOaMAA4t1N?format=jpg&name=medium"
  },
  {
    id: 4, name: "Jersey", category: "Seonghyeon", price: 150000, oldPrice: 285000,
    badge: "Sport Collection", filter: "sport",
    img: "https://pbs.twimg.com/media/HCuPSL2aUAYISke?format=jpg&name=large"
  },
  {
    id: 5, name: "T-Shirt", category: "Martin", price: 125000,
    badge: null, filter: "all",
    img: "https://pbs.twimg.com/media/HGH0yKxbwAAtQh8?format=jpg&name=large"
  },
  {
    id: 6, name: "Cap", category: "Keonho", price: 150000,
    badge: "New", filter: "new",
    img: "https://pbs.twimg.com/media/HIExReZawAAekzR?format=jpg&name=large"
  },
  {
    id: 7, name: "Jacket", category: "Seonghyeon", price: 180000, oldPrice: 240000,
    badge: "Sale", filter: "sale",
    img: "https://pbs.twimg.com/media/HDQtY85boAAVGRP?format=jpg&name=large"
  },
  {
    id: 8, name: "Jeans", category: "Martin", price: 480000,
    badge: "New Arival", filter: "new",
    img: "https://pbs.twimg.com/media/HFYbFb-acAAwY7R?format=jpg&name=medium"
  },
];

// ── Format currency ───────────────────────────
function formatRupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

// ── Render products ───────────────────────────
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const filtered = filter === "all"
    ? products
    : products.filter(p => p.filter === filter);

  grid.innerHTML = "";
  filtered.forEach((p, i) => {
    const badge = p.badge
      ? `<div class="product-badge${p.badge === 'Sale' ? ' sale' : ''}">${p.badge}</div>`
      : "";
    const oldPrice = p.oldPrice
      ? `<span class="old">${formatRupiah(p.oldPrice)}</span>`
      : "";

    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${badge}
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.category}</div>
        <div class="product-footer">
          <div class="product-price">${oldPrice}${formatRupiah(p.price)}</div>
          <button class="add-cart" onclick="addToCart(${p.id})" title="Add to cart">+</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── Add to cart toast ─────────────────────────
function addToCart(id) {
  const toast = document.getElementById("cartToast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// ── Filter buttons ────────────────────────────
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });
}

// ── Navigation ────────────────────────────────
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  // Show target page
  const target = document.getElementById("page-" + page);
  if (target) target.classList.add("active");

  // Update nav links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.dataset.page === page) link.classList.add("active");
  });

  // Show/hide footer (not on auth page)
  const footer = document.getElementById("mainFooter");
  if (footer) footer.style.display = page === "signin" ? "none" : "block";

  // Close mobile menu
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Nav link click handlers ───────────────────
function initNavLinks() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });
}

// ── Hamburger menu ────────────────────────────
function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
}

// ── Navbar scroll effect ──────────────────────
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// ── Scroll to products ────────────────────────
function scrollToProducts() {
  navigateTo("home");
  setTimeout(() => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// ── Contact form ──────────────────────────────
function initContactForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    success.classList.add("show");
  });
}

// ── Newsletter form ───────────────────────────
function initNewsletter() {
  const form = document.querySelector(".newsletter-form");
  if (!form) return;
  const btn = form.querySelector("button");
  const input = form.querySelector("input");

  btn.addEventListener("click", () => {
    if (input.value.trim() && input.value.includes("@")) {
      btn.textContent = "✓ Subscribed!";
      btn.style.background = "#4CAF50";
      input.value = "";
      setTimeout(() => {
        btn.textContent = "Subscribe";
        btn.style.background = "";
      }, 3000);
    }
  });
}

// ── Auth tabs ─────────────────────────────────
function switchAuth(type) {
  document.querySelectorAll(".auth-form").forEach(f => f.classList.remove("active"));
  document.getElementById("tabSignin").classList.remove("active");
  document.getElementById("tabSignup").classList.remove("active");

  if (type === "signin") {
    document.getElementById("formSignin").classList.add("active");
    document.getElementById("tabSignin").classList.add("active");
  } else {
    document.getElementById("formSignup").classList.add("active");
    document.getElementById("tabSignup").classList.add("active");
  }
}

function handleSignin(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.textContent = "Signing in...";
  btn.disabled = true;
  setTimeout(() => {
    navigateTo("home");
    btn.textContent = "Sign In";
    btn.disabled = false;
  }, 1200);
}

function handleSignup(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.textContent = "Creating account...";
  btn.disabled = true;
  setTimeout(() => {
    navigateTo("home");
    btn.textContent = "Create Account";
    btn.disabled = false;
  }, 1400);
}

// ── Toggle password visibility ────────────────
function togglePass(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// ── Intersection Observer (animate on scroll) ─
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".testi-card, .value-card, .team-card, .cat-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// ── INIT ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderProducts("all");
  initFilters();
  initNavLinks();
  initHamburger();
  initNavbarScroll();
  initContactForm();
  initNewsletter();

  // Delay scroll animations slightly
  setTimeout(initScrollAnimations, 300);
});

/**
 * clients.js
 * Data-driven client showcase for clients.html.
 * To add or remove a client, simply edit the CLIENTS array below.
 * Each entry may include an optional `image` path (relative to site root)
 * which will be displayed instead of the Material icon.
 */

const CLIENTS = [
  // ── Logistics & Supply Chain ─────────────────────────
  { name: 'Rightways Air Logistics Pvt. Ltd.', icon: 'local_shipping',       category: 'Logistics',    image: 'pics/logo-rightways.png' },
  { name: 'Swamis Kitchen',                    icon: 'restaurant',           category: 'F&B',          image: 'pics/swami.jpeg' },
  { name: 'Manipsis Packaging Pvt. Ltd.',      icon: 'inventory_2',          category: 'Manufacturing', image: 'pics/maniyal.png' },

  // ── Education & Research ─────────────────────────────
  { name: 'DPU – Dr. D.Y. Patil Infotech Society',             icon: 'school',    category: 'Education', image: 'pics/DY Patil_PT/dpu.png' },
  { name: 'DPU – Dr. D.Y. Patil College of Management',        icon: 'school',    category: 'Education', image: 'pics/DY Patil_PT/dpu-ref.png' },
  { name: 'DPU – Dr. D.Y. Patil Vidyapeeth, Pune',             icon: 'school',    category: 'Education', image: 'pics/DY Patil_PT/dypatil-ayurved.png' },
  { name: 'JSPM R',                                            icon: 'school',    category: 'Education', image: 'pics/JSPM/JSPM-logo.jpeg' },
  { name: 'The Learning Hub',                                  icon: 'menu_book', category: 'Education', image: 'pics/logo-thelearninghub.png' },
  { name: 'Menon Political Research And Analytics Pvt. Ltd.',  icon: 'analytics', category: 'Research',  image: 'pics/menon-verma.png' },

  // ── Legal & Finance ──────────────────────────────────
  { name: 'Menon Verma LLP – Advocates & Solutions', icon: 'gavel',           category: 'Legal',   image: 'pics/logo-menon-verma.png' },
  { name: 'Phenix Bay Legal',                        icon: 'balance',         category: 'Legal',   image: 'pics/pbl.png' },
  { name: 'SS Gholap & Associates',                  icon: 'account_balance', category: 'Finance', image: 'pics/gholap.png' },

  // ── Media & Content ──────────────────────────────────
  { name: 'Professional Times', icon: 'newspaper',  category: 'Media',   image: 'pics/DY Patil_PT/pt logo.png' },
  { name: 'Kontent Karton',     icon: 'article',    category: 'Content', image: 'pics/Kontent-karton.png' },
  { name: '22gramss',           icon: 'storefront', category: 'Retail',  image: 'pics/logo-22gramss.png' },

  // ── Technology & IT ──────────────────────────────────
  { name: 'RSOOE',                   icon: 'precision_manufacturing', category: 'Technology', image: 'pics/JSPM/RSCOE_logo_latest-removebg-preview.png' },
  { name: 'RecruitInflux',           icon: 'work',                   category: 'HR Tech',    image: 'pics/recruit.png' },
  { name: 'Swift In IT Consulting',  icon: 'terminal',               category: 'IT',         image: 'pics/swift.png' },
  { name: 'Microstep',               icon: 'memory',                 category: 'Technology', image: 'pics/microstep.jpeg' },
  { name: 'Truly Virtually',         icon: 'view_in_ar',             category: 'Technology', image: 'pics/trully.png' },
  { name: 'Alpas',                   icon: 'lock',                   category: 'Technology', image: 'pics/logo-alpas-studio.png' },
  { name: 'Tuberoscope',             icon: 'sensors',                category: 'Technology', image: 'pics/tubescope.png' },
  { name: 'Jleb!',                   icon: 'bolt',                   category: 'Technology', image: 'pics/jalebiwalla.png' },

  // ── Healthcare & Wellness ────────────────────────────
  { name: 'preheal – India Ka Total Health', icon: 'health_and_safety', category: 'Healthcare', image: 'pics/preheal.jpg' },

  // ── Finance / Advisory ───────────────────────────────
  { name: 'Margdarshak',     icon: 'support_agent', category: 'Advisory', image: 'pics/logo-margdarshk.jpg' },
  { name: 'The Middle Road', icon: 'route',         category: 'Advisory', image: 'pics/middle road.png' },

  // ── Trading ──────────────────────────────────────────
  { name: 'Enzo Trading', icon: 'trending_up', category: 'Trading', image: 'pics/enzo.jpeg' },

  // ── Education (classes) ──────────────────────────────
  { name: 'Kuldeep Classes', icon: 'class', category: 'Education', image: 'pics/kk class.png' },
];

/** Returns unique category list for the filter buttons */
function getCategories() {
  const cats = CLIENTS.map(c => c.category);
  return ['All', ...new Set(cats)];
}

/**
 * Fallback: called when a logo image fails to load.
 * Replaces the broken <img> with the Material icon instead.
 */
window.clientLogoFallback = function(img, iconName) {
  const wrap = img.parentElement;
  wrap.className = 'client-icon-wrap';
  wrap.innerHTML = `<span class="material-symbols-outlined text-primary-custom">${iconName}</span>`;
};

/** Builds a single client card element */
function buildClientCard(client) {
  const card = document.createElement('div');
  card.className = 'col-6 col-sm-4 col-md-3 col-lg-2 client-card-col';
  card.dataset.category = client.category;

  // Show logo image if available, otherwise fall back to Material icon
  const logoHtml = client.image
    ? `<div class="client-logo-wrap">
         <img src="${client.image}"
              alt="${client.name} logo"
              class="client-logo-img"
              loading="lazy"
              onerror="clientLogoFallback(this, '${client.icon}')" />
       </div>`
    : `<div class="client-icon-wrap">
         <span class="material-symbols-outlined text-primary-custom">${client.icon}</span>
       </div>`;

  card.innerHTML = `
    <div class="card glass-card hover-elevate h-100 p-3 border shadow-sm text-center client-card">
      <div class="card-body d-flex flex-column align-items-center justify-content-center gap-2 p-1">
        ${logoHtml}
        <p class="client-name fw-semibold mb-0">${client.name}</p>
        <span class="badge client-badge">${client.category}</span>
      </div>
    </div>`;

  return card;
}

/** Renders (or re-renders) the client grid, optionally filtered by category */
function renderClients(filter = 'All') {
  const grid = document.getElementById('clients-grid');
  if (!grid) return;

  grid.innerHTML = '';

  const filtered = filter === 'All'
    ? CLIENTS
    : CLIENTS.filter(c => c.category === filter);

  filtered.forEach(client => grid.appendChild(buildClientCard(client)));
}

/** Renders the category filter pill buttons */
function renderCategoryFilters() {
  const container = document.getElementById('clients-filter');
  if (!container) return;

  getCategories().forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `btn btn-sm rounded-pill px-3 py-1 fw-medium filter-btn ${cat === 'All' ? 'active' : ''}`;
    btn.textContent = cat;
    btn.dataset.filter = cat;

    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderClients(cat);
    });

    container.appendChild(btn);
  });
}

/** Animates the client count up to the real number */
function animateCounter() {
  const el = document.getElementById('client-count');
  if (!el) return;
  const target = CLIENTS.length;
  let count = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count + '+';
    if (count >= target) clearInterval(interval);
  }, 30);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategoryFilters();
  renderClients();
  animateCounter();
});

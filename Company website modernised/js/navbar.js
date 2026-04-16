/**
 * navbar.js
 * Renders the site-wide navigation bar into #site-navbar.
 * Supports hover dropdowns — see initHoverDropdowns().
 */

const NAV_ITEMS = [
  { href: 'index.html#why-shardeen', label: 'Why Us' },
  { href: 'mvp.html',                label: 'Get MVP', icon: 'star' },
  {
    label: 'Products',
    href:  'products.html',   // clicking label itself navigates here
    dropdown: [
      { href: 'product-sip2.html',        label: 'SIP2 (Standard Interchange Protocol Version 2.00) Server' },
      { href: 'product-logistics.html',   label: 'Logistics Solution' },
      { href: 'product-clique.html',      label: 'Clique For Excel To Tally' },
      { href: 'product-clique-api.html',  label: 'Clique API For Tally Integration' },
      { href: 'products.html', label: 'View All', viewAll: true },
    ],
  },
  { href: 'services.html',  label: 'Services' },
  { href: 'workshops.html', label: 'Workshops' },
  { href: 'clients.html',   label: 'Clients' },
];

/** Returns the bare filename of the current page (e.g. "products.html") */
function getCurrentPage() {
  const path = window.location.pathname;
  return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
}

/** True if this nav item's page matches the current page */
function isActive(item) {
  const currentPage = getCurrentPage();
  // For dropdown parents, check if any child matches OR the parent href matches
  if (item.dropdown) {
    const parentPage = item.href ? item.href.split('#')[0] : '';
    if (parentPage === currentPage) return true;
    return item.dropdown.some(child => child.href.split('#')[0] === currentPage);
  }
  if (item.href) return item.href.split('#')[0] === currentPage;
  return false;
}

/** Builds a single <li> nav item, with optional icon and dropdown support */
function buildNavItem(item) {
  const active = isActive(item) ? ' active' : '';

  // ── Dropdown ──────────────────────────────────────────────────────
  if (item.dropdown) {
    const dropdownLinks = item.dropdown.map(child => {
      if (child.viewAll) {
        return `<li><hr class="dropdown-divider my-1"></li>
                <li>
                  <a class="dropdown-item dropdown-view-all fw-bold d-flex align-items-center gap-1" href="${child.href}">
                    <span class="material-symbols-outlined" style="font-size:16px;">apps</span>
                    ${child.label}
                  </a>
                </li>`;
      }
      return `<li><a class="dropdown-item" href="${child.href}">${child.label}</a></li>`;
    }).join('\n');

    return `
      <li class="nav-item dropdown nav-hover-dropdown">
        <a class="nav-link text-secondary dropdown-toggle${active}"
           href="${item.href || '#'}"
           data-bs-toggle="dropdown"
           data-bs-auto-close="outside"
           aria-expanded="false">
          ${item.label}
        </a>
        <ul class="dropdown-menu dropdown-menu-nav shadow-lg border-0">
          ${dropdownLinks}
        </ul>
      </li>`;
  }

  // ── Standard item ─────────────────────────────────────────────────
  const iconHtml = item.icon
    ? `<span class="material-symbols-outlined" style="font-size:18px; font-variation-settings: 'FILL' 1;">${item.icon}</span>`
    : '';
  const linkClass = `nav-link text-secondary${item.icon ? ' d-flex align-items-center gap-1' : ''}${active}`;

  return `
    <li class="nav-item">
      <a class="${linkClass}" href="${item.href}">${iconHtml}${item.label}</a>
    </li>`;
}

/**
 * Wires hover open/close on desktop for all .nav-hover-dropdown elements.
 * On mobile (collapsed navbar) Bootstrap click-toggle still works normally.
 */
function initHoverDropdowns() {
  const isMobile = () => window.innerWidth < 992; // lg breakpoint

  document.querySelectorAll('.nav-hover-dropdown').forEach(li => {
    const toggle = li.querySelector('[data-bs-toggle="dropdown"]');
    if (!toggle) return;

    li.addEventListener('mouseenter', () => {
      if (isMobile()) return;
      bootstrap.Dropdown.getOrCreateInstance(toggle).show();
    });

    li.addEventListener('mouseleave', () => {
      if (isMobile()) return;
      bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
    });

    // Prevent click from navigating if menu was just opened via hover on desktop
    toggle.addEventListener('click', (e) => {
      if (!isMobile() && toggle.getAttribute('aria-expanded') === 'true') {
        e.preventDefault();
        window.location.href = toggle.getAttribute('href');
      }
    });
  });
}

/** Injects the full navbar HTML into #site-navbar, then inits hover behaviour */
function renderNavbar() {
  const target = document.getElementById('site-navbar');
  if (!target) return;

  const navItemsHtml = NAV_ITEMS.map(buildNavItem).join('\n');

  target.innerHTML = `
    <nav class="navbar navbar-expand-lg fixed-top glass-nav py-3">
      <div class="container-fluid px-4 px-lg-5">
        <a class="navbar-brand font-headline fw-bold text-primary-custom fs-4" href="index.html">
          Shardeen IT Solutions
        </a>
        <button class="navbar-toggler border-0" type="button"
                data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="material-symbols-outlined">menu</span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-3 fw-medium">
            ${navItemsHtml}
          </ul>
          <div class="d-flex align-items-center gap-3">
            <a href="#" class="text-decoration-none text-secondary fw-medium" data-bs-toggle="modal" data-bs-target="#contactModal">Support</a>
            <button id="btn-request-demo"
                    class="btn btn-purple-glow rounded-pill px-4 py-2 font-headline fw-bold hover-elevate"
                    data-bs-toggle="modal" data-bs-target="#contactModal">
              Request Product Demo
            </button>
          </div>
        </div>
      </div>
    </nav>

    <style>
      /* ── Dropdown menu styling ───────────────────────────────── */
      .dropdown-menu-nav {
        border-radius: 14px;
        padding: 0.5rem 0;
        min-width: 320px;
        background: rgba(255,255,255,0.98);
        backdrop-filter: blur(14px);
        animation: dropdownFade 0.18s ease;
      }

      @keyframes dropdownFade {
        from { opacity: 0; transform: translateY(-6px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .dropdown-menu-nav .dropdown-item {
        padding: 0.6rem 1.25rem;
        font-size: 0.87rem;
        color: #4b5563;
        transition: color 0.15s, background 0.15s;
        white-space: normal;          /* allow long product names to wrap */
        line-height: 1.4;
      }

      .dropdown-menu-nav .dropdown-item:hover,
      .dropdown-menu-nav .dropdown-item:focus {
        background: rgba(99,102,241,0.07);
        color: var(--color-primary, #6366f1);
      }

      .dropdown-menu-nav .dropdown-view-all {
        color: var(--color-primary, #6366f1);
      }

      .dropdown-menu-nav .dropdown-view-all:hover {
        background: rgba(99,102,241,0.1);
      }

      .dropdown-menu-nav .dropdown-divider {
        border-color: #f0f0f0;
      }
    </style>`;

  // Wire hover behaviour after HTML is in the DOM
  initHoverDropdowns();
}

document.addEventListener('DOMContentLoaded', renderNavbar);

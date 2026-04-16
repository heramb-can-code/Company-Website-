/**
 * products.js
 * Data-driven product cards for products.html.
 * To add/edit a product, update the PRODUCTS array below.
 */

const PRODUCTS = [
  // ── Core Products (appear in navbar dropdown) ──────────────────
  {
    id: 'sip2',
    name: 'SIP2 Server',
    fullName: 'SIP2 (Standard Interchange Protocol Version 2.00) Server',
    icon: 'dns',
    gradient: ['#5b21b6', '#7c3aed'],
    description: 'SIP is a messaging protocol in which requests to perform operations are sent over a connection, and responses are sent in return. Our SIP2 Server enables seamless self-service transactions for libraries and retail environments.',
    url: 'product-sip2.html',
  },
  {
    id: 'logistics',
    name: 'Logistic Management',
    fullName: 'Shardeen Logistics Solution',
    icon: 'local_shipping',
    gradient: ['#1d4ed8', '#4f46e5'],
    description: 'An easy to operate, secure, scalable and highly customizable logistics solution. We have created solutions that connect co-workers with each other and companies with their customers.',
    url: 'product-logistics.html',
  },
  {
    id: 'clique',
    name: 'Clique',
    fullName: 'Clique — For Excel To Tally',
    icon: 'integration_instructions',
    gradient: ['#0f766e', '#0891b2'],
    description: 'CLIQUE provides a simple user interface to tackle the tedious job of integrating your custom business solution directly to Tally — without a CLIQUE INTERFACE.',
    url: 'product-clique.html',
  },
  {
    id: 'clique-api',
    name: 'Clique API',
    fullName: 'Clique API — For Tally Integration',
    icon: 'api',
    gradient: ['#7c3aed', '#a855f7'],
    description: 'CLIQUE API provides two-way communication with Tally, making integration more efficient while handling export and import seamlessly.',
    url: 'product-clique-api.html',
  },

  // ── MVP Plugins ────────────────────────────────────────────────
  {
    id: 'project-management',
    name: 'Project Management',
    fullName: 'Project Management',
    icon: 'task',
    gradient: ['#b45309', '#d97706'],
    description: 'Project management is the use of specific knowledge, skills, tools and techniques to deliver something of value to people — on time and within budget.',
  },
  {
    id: 'freight-management',
    name: 'Freight Management',
    fullName: 'Freight Management',
    icon: 'inventory_2',
    gradient: ['#be123c', '#e11d48'],
    description: 'Freight management refers to the entire process of organising inbound and outbound goods for transport — covering planning, routing, and tracking.',
  },
  {
    id: 'task-management',
    name: 'Task Management',
    fullName: 'Task Management',
    icon: 'add_task',
    gradient: ['#0369a1', '#0284c7'],
    description: "Task management is the process of monitoring your project's tasks through their various stages from start to finish, ensuring nothing slips through the cracks.",
  },
  {
    id: 'document-management',
    name: 'Document Management',
    fullName: 'Document Management',
    icon: 'description',
    gradient: ['#4338ca', '#6366f1'],
    description: 'A document management system (DMS) is a system used to receive, track, manage and store documents, and reduce paper — making compliance and audits effortless.',
  },
  {
    id: 'tracking',
    name: 'Tracking Project & Tasks',
    fullName: 'Tracking Project & Tasks',
    icon: 'route',
    gradient: ['#065f46', '#059669'],
    description: 'The goal is to make corrective actions as soon as you spot deviations (or occurrences that may lead to deviations), keeping projects on track in real time.',
  },
  {
    id: 'blog-management',
    name: 'Blog Management',
    fullName: 'Blog Management',
    icon: 'article',
    gradient: ['#9d174d', '#db2777'],
    description: 'Blog management is the process of ensuring that your content marketing is in line with your bigger marketing strategy — schedule, publish and track with ease.',
  },
  {
    id: 'order-management',
    name: 'Order Management',
    fullName: 'Order Management',
    icon: 'shopping_cart',
    gradient: ['#1e3a5f', '#1d4ed8'],
    description: 'Order management refers to the process of receiving, tracking, and fulfilling customer orders from the moment a purchase is placed to delivery confirmation.',
  },
  {
    id: 'invoice-management',
    name: 'Invoice Management',
    fullName: 'Invoice Management',
    icon: 'receipt_long',
    gradient: ['#6d28d9', '#9333ea'],
    description: 'Good invoice management encourages regular cash flow, eases accounting woes, and saves you time — with automated reminders, reconciliation and reporting.',
  },
];

/** Builds one product card element */
function buildProductCard(product, index) {
  const col = document.createElement('div');
  col.className = 'col-md-6 product-card-col';
  col.style.animationDelay = `${index * 0.07}s`;
  // AOS scroll animation with staggered delay
  col.setAttribute('data-aos', 'fade-up');
  col.setAttribute('data-aos-delay', String((index % 4) * 100));

  const isEven = index % 2 === 0;

  const thumbHtml = `
      <div class="product-thumb" style="background: linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]});">
        <span class="material-symbols-outlined text-white"
              style="font-variation-settings: 'FILL' 1, 'wght' 400; font-size: 3rem;">${product.icon}</span>
      </div>`;

  const infoHtml = `
      <div class="product-info flex-grow-1 d-flex flex-column h-100 p-4 bg-white">
        <h3 class="product-title mb-2" style="color: ${product.gradient[0]}; font-size: 1.25rem;">${product.name}</h3>
        <p class="product-desc mb-3" style="font-size: 0.85rem; color: #4b5563;">${product.description}</p>
        <div class="mt-auto text-end">
          <a href="${product.url ? product.url : '#' + product.id}" class="product-read-more text-muted" style="font-size: 0.85rem; font-weight: 500; text-decoration: none;">
            Read More
          </a>
        </div>
      </div>`;

  col.innerHTML = `
    <div class="product-card h-100 shadow-sm border overflow-hidden" id="${product.id}" data-tilt style="border-radius: 12px;">
      <div class="d-flex flex-row h-100">
        ${isEven ? thumbHtml + infoHtml : infoHtml + thumbHtml}
      </div>
    </div>`;

  return col;
}

/** Renders all product cards into #products-grid */
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  PRODUCTS.forEach((product, i) => {
    grid.appendChild(buildProductCard(product, i));
  });

  // Refresh AOS so it picks up the newly injected cards
  if (typeof AOS !== 'undefined') AOS.refresh();

  // Init tilt on the newly injected product cards
  if (typeof VanillaTilt !== 'undefined') {
    const tiltEls = grid.querySelectorAll('[data-tilt]');
    VanillaTilt.init(tiltEls, { max: 6, speed: 400, glare: true, 'max-glare': 0.1, scale: 1.02 });
  }
}

document.addEventListener('DOMContentLoaded', renderProducts);

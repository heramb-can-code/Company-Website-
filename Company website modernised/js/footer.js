/**
 * footer.js – Shardeen IT Solutions
 * Renders a rich, dark site-wide footer into #site-footer.
 * Update this file and every page inherits the changes.
 */

const FOOTER_CONFIG = {
  companyName: 'Shardeen IT Solutions',
  tagline:     'Your Business. Your Requirement. Your Personalised Solution.',
  copyright:   '© 2024 Shardeen IT Solutions. Pune Head Office.',
  email:       'support@shardeen.com',
  phone:       '+91 8380077200',

  columns: [
    {
      heading: 'Products',
      links: [
        { href: 'product-sip2.html',       label: 'SIP2 Server' },
        { href: 'product-logistics.html',  label: 'Logistics Solution' },
        { href: 'product-clique.html',     label: 'Clique (Excel → Tally)' },
        { href: 'product-clique-api.html', label: 'Clique API' },
        { href: 'products.html',           label: 'View All Products' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { href: 'index.html#why-shardeen', label: 'Why Shardeen' },
        { href: 'services.html',           label: 'Services' },
        { href: 'workshops.html',          label: 'Workshops' },
        { href: 'clients.html',            label: 'Our Clients' },
        { href: 'mvp.html',                label: 'Get MVP' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { href: '#', label: 'Privacy Policy' },
        { href: '#', label: 'Terms of Service' },
        { href: '#', label: 'Cookie Settings' },
        { href: '#', label: 'Refund Policy' },
      ],
    },
  ],

  socials: [
    {
      href:  'https://linkedin.com',
      label: 'LinkedIn',
      icon:  `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>`,
    },
    {
      href:  'https://twitter.com',
      label: 'Twitter/X',
      icon:  `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>`,
    },
    {
      href:  'mailto:support@shardeen.com',
      label: 'Email',
      icon:  `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>`,
    },
  ],
};

function renderFooter() {
  const target = document.getElementById('site-footer');
  if (!target) return;

  const { companyName, tagline, copyright, email, phone, columns, socials } = FOOTER_CONFIG;

  const colsHtml = columns.map(col => `
    <div class="col-6 col-md-3 col-lg-2">
      <p class="footer-heading">${col.heading}</p>
      ${col.links.map(l => `<a class="footer-link" href="${l.href}">${l.label}</a>`).join('\n')}
    </div>
  `).join('\n');

  const socialsHtml = socials.map(s => `
    <a href="${s.href}" class="footer-social-btn" aria-label="${s.label}" target="_blank" rel="noopener">
      ${s.icon}
    </a>
  `).join('\n');

  target.innerHTML = `
    <!-- Wave top divider -->
    <div class="wave-divider" style="background:var(--background, #f8f9fa);">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style="height:60px;">
        <path d="M0,30 C360,80 1080,-20 1440,30 L1440,60 L0,60 Z" fill="#0d0914"/>
      </svg>
    </div>

    <footer class="site-footer-dark py-5">
      <div class="container px-4 px-lg-5 position-relative z-1">

        <!-- Top row: brand + columns -->
        <div class="row gy-5 mb-5">

          <!-- Brand column -->
          <div class="col-12 col-md-6 col-lg-4">
            <a href="index.html" class="footer-brand d-inline-block text-decoration-none mb-3">
              Shardeen IT Solutions
            </a>
            <p style="color:rgba(255,255,255,0.5); font-size:0.875rem; max-width:300px; line-height:1.7;">
              ${tagline}
            </p>
            <div class="d-flex gap-2 mt-4">
              ${socialsHtml}
            </div>
            <div class="mt-4">
              <a href="mailto:${email}" class="footer-link" style="display:inline;">
                ${email}
              </a><br/>
              <a href="tel:${phone.replace(/\s/g,'')}" class="footer-link" style="display:inline;">
                ${phone}
              </a>
            </div>
          </div>

          <!-- Nav columns -->
          <div class="col-12 col-md-6 col-lg-8">
            <div class="row gy-4">
              ${colsHtml}
            </div>
          </div>
        </div>

        <hr class="footer-divider my-0"/>

        <!-- Bottom bar -->
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-3">
          <p class="footer-copyright mb-0">${copyright}</p>
          <p class="footer-copyright mb-0">
            Crafted with <span style="color:#a855f7;">♥</span> in Pune, India
          </p>
        </div>

      </div>
    </footer>
    
    <!-- Floating Contact Button -->
    <button class="floating-contact-btn hover-elevate" data-bs-toggle="modal" data-bs-target="#contactModal" title="Contact Us">
      <span class="material-symbols-outlined" style="font-size: 28px;">chat_bubble</span>
    </button>

    <!-- Site-wide Contact Modal -->
    <div class="modal fade" id="contactModal" tabindex="-1" aria-labelledby="contactModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content glass-card border-0 shadow-lg" style="border-radius: 1.5rem;">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title font-headline fw-bold" id="contactModalLabel" style="color: var(--primary);">Contact Us</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-4">
            <form id="contactForm">
              <div class="mb-3">
                <label for="contactName" class="form-label small fw-medium text-muted">Name</label>
                <input type="text" class="form-control" id="contactName" required placeholder="Your Name" style="border-radius:0.75rem; background: rgba(255,255,255,0.8);">
              </div>
              <div class="mb-3">
                <label for="contactEmail" class="form-label small fw-medium text-muted">Email address</label>
                <input type="email" class="form-control" id="contactEmail" required placeholder="name@example.com" style="border-radius:0.75rem; background: rgba(255,255,255,0.8);">
              </div>
              <div class="mb-3">
                <label for="contactMessage" class="form-label small fw-medium text-muted">Message or Query</label>
                <textarea class="form-control" id="contactMessage" rows="5" required placeholder="How can we help you?" style="border-radius:0.75rem; background: rgba(255,255,255,0.8);"></textarea>
              </div>
              <div class="d-grid mt-4">
                <button type="submit" class="btn btn-purple-glow rounded-pill py-3 font-headline fw-bold">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', renderFooter);

/**
 * ==========================================================================
 * CHAVEZ CONSTRUCTION INC — Shared Synchronous Shell & SVG Components
 * ==========================================================================
 */

(function () {
  const DATA = window.CHAVEZ_DATA || {};

  function resolveUrl(root, path) {
    if (!path) return '#';
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
    const cleanRoot = (root || '.').replace(/\/+$/, '');
    const cleanPath = path.replace(/^\/+/, '');
    return `${cleanRoot}/${cleanPath}`;
  }

  const ICONS = {
    diamond: `<svg class="diamond-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="10.2" y="2.2" width="5.2" height="5.2" transform="rotate(45 12 4.8)"/>
      <rect x="15.2" y="7.2" width="5.2" height="5.2" transform="rotate(45 17 9.8)"/>
      <rect x="5.2" y="7.2" width="5.2" height="5.2" transform="rotate(45 7 9.8)"/>
      <rect x="10.2" y="12.2" width="5.2" height="5.2" transform="rotate(45 12 14.8)"/>
    </svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
    arrowDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>`,
    triangleRight: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 3.2v9.6L13 8 5 3.2z"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`
  };

  /**
   * High-fidelity SVG Emblem faithfully matching chavez-logo-banner.jpg:
   * Contoured #06132e navy shield, angled lime-to-green pitched roof with
   * white multi-pane grid window, heavy arched CHAVEZ lettering with white+navy
   * stroke, curved CONSTRUCTION INC ribbon, tagline, and optional yellow phone.
   */
  function getLogoSVG(variant) {
    const showPhone = variant === 'footer' || variant === 'pre';
    const vb = showPhone ? '0 0 380 128' : '0 0 380 104';
    const uid = variant || 'nav';

    return `<svg class="brand-logo-svg" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chavez Construction INC">
      <defs>
        <linearGradient id="chavezBodyGrad_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#c4ee1e"/>
          <stop offset="52%" stop-color="#60d111"/>
          <stop offset="100%" stop-color="#2c8e0b"/>
        </linearGradient>
        <linearGradient id="chavezRoofGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#a8e21a"/>
          <stop offset="65%" stop-color="#d2f332"/>
          <stop offset="100%" stop-color="#76d816"/>
        </linearGradient>
      </defs>

      <!-- Contoured Navy Shield Backing matching banner emblem -->
      <path d="M18 44 L196 4 L274 9 L264 26 L362 31 L366 78 L345 96 L32 100 L14 82 Z"
            fill="#06132e" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-linejoin="round"/>
      ${showPhone ? `<path d="M24 89 Q190 79 354 88 L348 122 Q190 113 30 122 Z" fill="#06132e" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>` : ''}

      <!-- Pitched Roof Overhang + Dark Under-Eave + Multi-Pane White Grid Window -->
      <path d="M24 34 L194 7 L262 11 L258 17 L195 14 L52 34 Z" fill="url(#chavezRoofGrad_${uid})"/>
      <path d="M68 33 L194 14 L256 17 L246 31 L160 32 Z" fill="#06132e"/>
      <path d="M60 35 L195 18 L244 21 L240 27 L195 25 L72 37 Z" fill="url(#chavezRoofGrad_${uid})"/>

      <!-- Architectural 6x2 Grid Window inside right roof gable -->
      <g fill="#ffffff" opacity="0.96" transform="skewX(-10)">
        <rect x="208" y="12" width="5" height="4"/>
        <rect x="215" y="12" width="5" height="4"/>
        <rect x="222" y="12" width="5" height="4"/>
        <rect x="229" y="12" width="5" height="4"/>
        <rect x="236" y="12" width="5" height="4"/>
        <rect x="208" y="17.5" width="5" height="4"/>
        <rect x="215" y="17.5" width="5" height="4"/>
        <rect x="222" y="17.5" width="5" height="4"/>
        <rect x="229" y="17.5" width="5" height="4"/>
        <rect x="236" y="17.5" width="5" height="4"/>
      </g>

      <!-- Bold CHAVEZ Wordmark with Crisp White + Deep Navy Double Stroke -->
      <g transform="translate(18, 66) skewX(-8)">
        <text x="8" y="0" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="47" letter-spacing="1.5"
              fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linejoin="round">CHAVEZ</text>
        <text x="8" y="0" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="47" letter-spacing="1.5"
              fill="url(#chavezBodyGrad_${uid})" stroke="#06132e" stroke-width="2.4" style="paint-order:stroke fill;">CHAVEZ</text>
      </g>

      <!-- CONSTRUCTION INC Bold White Sub-Banner -->
      <text x="190" y="83" text-anchor="middle" font-family="Urbanist, sans-serif" font-weight="800" font-size="18.2" letter-spacing="3.2"
            fill="#ffffff">CONSTRUCTION INC</text>

      <!-- GENERAL CONTRACTOR COMMERCIAL & RESIDENTIAL -->
      <text x="190" y="96.5" text-anchor="middle" font-family="Urbanist, sans-serif" font-weight="600" font-size="8.6" letter-spacing="1.15"
            fill="#e2e8f0">GENERAL CONTRACTOR COMMERCIAL &amp; RESIDENTIAL</text>

      ${showPhone ? `
      <!-- Yellow Phone Callout in Footer & Preloader -->
      <text x="190" y="118" text-anchor="middle" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="22.5" letter-spacing="1.5"
            fill="#ecea27">630-946-9022</text>` : ''}
    </svg>`;
  }

  window.ChavezShell = {
    ICONS,
    resolveUrl,
    getLogoSVG,

    renderHeader(opts) {
      const root = opts.root || '.';
      const activeId = opts.active || '';
      const mode = opts.transparent ? 'navbar--transparent' : 'navbar--solid';
      const links = DATA.navLinks || [];

      const navItemsHtml = links.map(item => {
        const isActive = item.id === activeId ? 'is-active' : '';
        if (item.dropdown && item.dropdown.length) {
          const dropLinks = item.dropdown.map((sub, i) => `
            ${i === 1 ? '<div class="nav-dropdown__divider"></div>' : ''}
            <a class="nav-dropdown__item" href="${resolveUrl(root, sub.page)}">
              <span>${sub.label}</span>
              <span aria-hidden="true">›</span>
            </a>
          `).join('');
          return `
            <div class="nav-dropdown" data-dropdown>
              <a class="nav-link ${isActive}" href="${resolveUrl(root, item.page)}">${item.label}</a>
              <button type="button" class="nav-dropdown__toggle" aria-label="Toggle Services menu" aria-expanded="false">
                ${ICONS.chevronDown}
              </button>
              <div class="nav-dropdown__menu" role="menu">
                ${dropLinks}
              </div>
            </div>
          `;
        }
        return `<a class="nav-link ${isActive}" href="${resolveUrl(root, item.page)}">${item.label}</a>`;
      }).join('');

      const mobileItemsHtml = links.map(item => {
        const isActive = item.id === activeId ? 'is-active' : '';
        if (item.dropdown && item.dropdown.length) {
          const subLinks = item.dropdown.map(sub =>
            `<a href="${resolveUrl(root, sub.page)}">${sub.label}</a>`
          ).join('');
          return `
            <div>
              <div class="mobile-drawer__link ${isActive}">
                <a href="${resolveUrl(root, item.page)}">${item.label}</a>
                <button type="button" data-mobile-sub-toggle aria-label="Expand Services" aria-expanded="false" style="padding:0.25rem 0.5rem;">
                  ${ICONS.chevronDown}
                </button>
              </div>
              <div class="mobile-drawer__sub" data-mobile-sub>
                ${subLinks}
              </div>
            </div>
          `;
        }
        return `<a class="mobile-drawer__link ${isActive}" href="${resolveUrl(root, item.page)}">${item.label}</a>`;
      }).join('');

      return `
        <div class="preloader" id="site-preloader" aria-hidden="true">
          <div class="preloader__logo">${getLogoSVG('pre')}</div>
          <div class="preloader__bar"><div class="preloader__bar-fill"></div></div>
        </div>
        <header class="navbar ${mode}" id="site-navbar">
          <div class="navbar__inner">
            <a class="navbar__brand" href="${resolveUrl(root, 'index.html')}" aria-label="Chavez Construction INC Home">
              ${getLogoSVG('nav')}
            </a>
            <nav class="navbar__links" aria-label="Primary Navigation">
              ${navItemsHtml}
            </nav>
            <div class="navbar__cta">
              <a class="btn-pill" href="${resolveUrl(root, 'contact-us.html')}">
                <span>Contact Us</span>
                <span class="btn-pill__circle">${ICONS.arrowRight}</span>
              </a>
            </div>
            <button type="button" class="navbar__hamburger" id="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
              <span class="hamburger-lines" aria-hidden="true"><span></span><span></span><span></span></span>
            </button>
          </div>
        </header>
        <div class="scroll-progress" aria-hidden="true">
          <div class="scroll-progress__bar" id="scroll-progress-bar"></div>
        </div>
        <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
          <nav class="mobile-drawer__nav" aria-label="Mobile Navigation">
            ${mobileItemsHtml}
          </nav>
          <div class="mobile-drawer__cta">
            <a class="btn-pill btn-pill--on-light" href="${resolveUrl(root, 'contact-us.html')}">
              <span>Contact Us</span>
              <span class="btn-pill__circle">${ICONS.arrowRight}</span>
            </a>
            <a class="btn-pill btn-pill--outline btn-pill--triangle" href="${DATA.business.phoneHref}">
              <span>Call ${DATA.business.phoneParens}</span>
              <span class="btn-pill__circle">${ICONS.triangleRight}</span>
            </a>
          </div>
        </div>
      `;
    },

    renderFooter(opts) {
      const root = opts.root || '.';
      const biz = DATA.business;
      return `
        <footer class="footer">
          <div class="footer__grid">
            <div>
              <a href="${resolveUrl(root, 'index.html')}" aria-label="Chavez Construction INC">
                ${getLogoSVG('footer')}
              </a>
              <p class="footer__desc">
                ${biz.name} — Residential &amp; Commercial General Contracting, Remodeling, Roofing &amp; Restoration in Aurora &amp; Northern Illinois.
                <br><br>
                <strong>Address:</strong> ${biz.address}<br>
                <strong>Phone:</strong> <a href="${biz.phoneHref}" style="text-decoration:underline;">${biz.phoneParens}</a><br>
                <strong>Hours:</strong> ${biz.hours}
              </p>
              <div class="footer__badges" aria-label="Verified Business Highlights">
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                  5.0 ★ Google Rating (13 Reviews)
                </span>
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
                  Established 2002 (BBB Listed)
                </span>
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
                  Mon–Sat: Open 24 Hours
                </span>
              </div>
            </div>

            <div>
              <h3 class="footer__col-title">Navigation</h3>
              <ul class="footer__links">
                <li><a href="${resolveUrl(root, 'index.html')}">Home</a></li>
                <li><a href="${resolveUrl(root, 'services.html')}">Services</a></li>
                <li><a href="${resolveUrl(root, 'service-area.html')}">Service Area</a></li>
                <li><a href="${resolveUrl(root, 'why-us.html')}">Why Us</a></li>
                <li><a href="${resolveUrl(root, 'portfolio.html')}">Portfolio</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__col-title">Services</h3>
              <ul class="footer__links">
                <li><a href="${resolveUrl(root, 'services/service.html?slug=commercial-build-outs')}">Commercial Contracting</a></li>
                <li><a href="${resolveUrl(root, 'services/service.html?slug=kitchen-remodeling')}">Kitchen Remodeling</a></li>
                <li><a href="${resolveUrl(root, 'services/service.html?slug=bathroom-remodeling')}">Bathroom Remodeling</a></li>
                <li><a href="${resolveUrl(root, 'services/service.html?slug=roofing-siding-gutters')}">Roofing &amp; Siding</a></li>
                <li><a href="${resolveUrl(root, 'services/service.html?slug=storm-fire-restoration')}">Storm &amp; Fire Restoration</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__col-title">Contact</h3>
              <ul class="footer__links">
                <li><a href="${biz.phoneHref}">Call ${biz.phoneParens}</a></li>
                <li><a href="${resolveUrl(root, 'contact-us.html')}">Request an Estimate</a></li>
                <li><a href="https://www.bbb.org/us/il/lombard/profile/construction-services/chavez-construction-inc-0654-88277417" target="_blank" rel="noopener noreferrer">BBB Business Profile</a></li>
                <li><a href="https://www.buildzoom.com/contractor/chavez-construction-inc-aurora" target="_blank" rel="noopener noreferrer">BuildZoom Profile</a></li>
              </ul>
            </div>
          </div>

          <div class="footer__bottom">
            <p>&copy; ${biz.copyrightYear} ${biz.name}. All rights reserved.</p>
            <a class="footer__policy" href="${resolveUrl(root, 'privacy-policy.html')}">Privacy Policy</a>
          </div>
        </footer>
      `;
    },

    renderLeadForm(opts) {
      const compact = opts && opts.compact;
      const formId = (opts && opts.id) || 'project-lead-form';
      const title = (opts && opts.title) || '';
      return `
        ${title ? `<h3 class="form-card-heading">${title}</h3>` : ''}
        <form class="lead-form ${compact ? 'lead-form--compact' : ''}" id="${formId}" data-lead-form novalidate>
          <div class="form-row-2">
            <div class="form-field">
              <label for="${formId}-first">First Name*</label>
              <input id="${formId}-first" name="firstName" type="text" placeholder="First Name" required>
            </div>
            <div class="form-field">
              <label for="${formId}-last">Last Name*</label>
              <input id="${formId}-last" name="lastName" type="text" placeholder="Last Name" required>
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label for="${formId}-email">Email*</label>
              <input id="${formId}-email" name="email" type="email" placeholder="Email" required>
            </div>
            <div class="form-field">
              <label for="${formId}-phone">Phone*</label>
              <input id="${formId}-phone" name="phone" type="tel" placeholder="(630) 555-0199" required>
            </div>
          </div>
          <div class="form-field">
            <label for="${formId}-address">Address*</label>
            <input id="${formId}-address" name="address" type="text" placeholder="Project Street Address" required>
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label for="${formId}-city">Town/City*</label>
              <input id="${formId}-city" name="city" type="text" placeholder="Town/City" required>
            </div>
            <div class="form-field">
              <label for="${formId}-zip">Zip Code*</label>
              <input id="${formId}-zip" name="zip" type="text" placeholder="Zip Code" required>
            </div>
          </div>
          <div class="form-field">
            <label for="${formId}-type">Type of Project*</label>
            <select id="${formId}-type" name="projectType" required>
              <option value="">Select one...</option>
              <option value="Commercial Contracting / Build-Out">Commercial Contracting / Build-Out</option>
              <option value="Kitchen Remodeling">Kitchen Remodeling</option>
              <option value="Bathroom Remodeling">Bathroom Remodeling</option>
              <option value="Roofing, Siding & Gutters">Roofing, Siding &amp; Gutters</option>
              <option value="Storm or Fire Restoration">Storm or Fire Restoration</option>
              <option value="Flooring, Lighting & Electrical">Flooring, Lighting &amp; Electrical</option>
              <option value="Decks & Exterior Carpentry">Decks &amp; Exterior Carpentry</option>
              <option value="Additions, Framing & Concrete">Additions, Framing &amp; Concrete</option>
            </select>
          </div>
          <div class="form-field">
            <label for="${formId}-msg">Tell Us About Your Project</label>
            <textarea id="${formId}-msg" name="message" placeholder="Describe your residential or commercial project, timeline, or repair needs..."></textarea>
          </div>
          <button type="submit" class="btn-pill btn-pill--on-light form-submit-full">
            <span>Request Estimate</span>
            <span class="btn-pill__circle">${ICONS.arrowRight}</span>
          </button>
          <div class="form-feedback" data-form-feedback role="status" aria-live="polite"></div>
        </form>
      `;
    },

    mount(selector, html) {
      const el = document.querySelector(selector);
      if (el) el.innerHTML = html;
    }
  };
})();

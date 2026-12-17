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
    triangleRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`
  };

  /**
   * Transparent-background SVG Logo matching chavez-logo-banner.jpg:
   * Slanted upward-sweeping roofline + white grid window, heavy slanted
   * CHAVEZ wordmark, white CONSTRUCTION INC & tagline each with crisp #06132e
   * letter borders, and optional yellow phone in footer & preloader.
   */
  function getLogoSVG(variant) {
    const showPhone = variant === 'footer' || variant === 'pre';
    const vb = showPhone ? '0 0 380 128' : '0 0 380 104';
    const uid = variant || 'nav';

    return `<svg class="brand-logo-svg" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chavez Construction INC">
      <defs>
        <linearGradient id="chavezBodyGrad_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#c9f31f"/>
          <stop offset="50%" stop-color="#5cd011"/>
          <stop offset="100%" stop-color="#257b09"/>
        </linearGradient>
        <linearGradient id="chavezRoofGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#9fe016"/>
          <stop offset="65%" stop-color="#d4f632"/>
          <stop offset="100%" stop-color="#6cd314"/>
        </linearGradient>
      </defs>

      <g transform="rotate(-2.2 190 54)">
        <!-- Pitched Roofline + Dark Under-Eave + Architectural White Grid Window -->
        <path d="M30 33 L202 4 L274 8 L268 15 L203 12 L56 33 Z"
              fill="url(#chavezRoofGrad_${uid})" stroke="#06132e" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M72 32 L202 12 L266 15 L255 29 L164 30 Z" fill="#06132e"/>
        <path d="M64 34 L203 16 L254 19 L249 26 L203 23 L76 36 Z"
              fill="url(#chavezRoofGrad_${uid})" stroke="#06132e" stroke-width="1.8" stroke-linejoin="round"/>

        <!-- Architectural 5x2 Grid Window -->
        <g fill="#ffffff" opacity="0.98" transform="skewX(-12)">
          <rect x="216" y="10" width="5" height="4"/>
          <rect x="223" y="10" width="5" height="4"/>
          <rect x="230" y="10" width="5" height="4"/>
          <rect x="237" y="10" width="5" height="4"/>
          <rect x="244" y="10" width="5" height="4"/>
          <rect x="216" y="15.5" width="5" height="4"/>
          <rect x="223" y="15.5" width="5" height="4"/>
          <rect x="230" y="15.5" width="5" height="4"/>
          <rect x="237" y="15.5" width="5" height="4"/>
          <rect x="244" y="15.5" width="5" height="4"/>
        </g>

        <!-- Heavy Slanted CHAVEZ Wordmark -->
        <g transform="translate(26, 68) skewX(-14)">
          <text x="6" y="0" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="50" letter-spacing="1.2"
                fill="url(#chavezBodyGrad_${uid})" stroke="#06132e" stroke-width="5.8" stroke-linejoin="round" style="paint-order:stroke fill;">CHAVEZ</text>
        </g>

        <!-- Slanted CONSTRUCTION INC with dark navy border around each letter -->
        <g transform="translate(194, 86) skewX(-11)">
          <text x="0" y="0" text-anchor="middle" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="18.2" letter-spacing="2.8"
                fill="#ffffff" stroke="#06132e" stroke-width="5" stroke-linejoin="round" style="paint-order:stroke fill;">CONSTRUCTION INC</text>
        </g>

        <!-- Slanted Tagline with crisp dark navy letter border -->
        <g transform="translate(196, 99) skewX(-10)">
          <text x="0" y="0" text-anchor="middle" font-family="Urbanist, sans-serif" font-weight="800" font-size="8.6" letter-spacing="0.85"
                fill="#ffffff" stroke="#06132e" stroke-width="2.8" stroke-linejoin="round" style="paint-order:stroke fill;">GENERAL CONTRACTOR COMMERCIAL &amp; RESIDENTIAL</text>
        </g>

        ${showPhone ? `
        <g transform="translate(196, 121) skewX(-11)">
          <text x="0" y="0" text-anchor="middle" font-family="Urbanist, Arial Black, sans-serif" font-weight="900" font-size="22" letter-spacing="1.3"
                fill="#ecea27" stroke="#06132e" stroke-width="4.8" stroke-linejoin="round" style="paint-order:stroke fill;">630-946-9022</text>
        </g>` : ''}
      </g>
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
              <div class="mobile-drawer__link mobile-drawer__link--split ${isActive}">
                <a href="${resolveUrl(root, item.page)}">${item.label}</a>
                <button type="button" data-mobile-sub-toggle aria-label="Expand Services" aria-expanded="false">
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
            <a class="btn-pill btn-pill--outline btn-pill--phone" href="${DATA.business.phoneHref}">
              <span>Call ${DATA.business.phoneParens}</span>
              <span class="btn-pill__circle">${ICONS.phone}</span>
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
                ${biz.name}: Residential &amp; Commercial General Contracting, Remodeling, Roofing &amp; Restoration in ${biz.regionLabel}.
                <br><br>
                <strong>Address:</strong> ${biz.address}<br>
                <strong>Phone:</strong> <a href="${biz.phoneHref}" style="text-decoration:underline;">${biz.phoneParens}</a><br>
                <strong>Email:</strong> <a href="${biz.emailHref}" style="text-decoration:underline;">${biz.email}</a><br>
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
                <li><a href="${resolveUrl(root, 'services/commercial-build-outs.html')}">Commercial Contracting</a></li>
                <li><a href="${resolveUrl(root, 'services/kitchen-remodeling.html')}">Kitchen Remodeling</a></li>
                <li><a href="${resolveUrl(root, 'services/bathroom-remodeling.html')}">Bathroom Remodeling</a></li>
                <li><a href="${resolveUrl(root, 'services/roofing-siding-gutters.html')}">Roofing &amp; Siding</a></li>
                <li><a href="${resolveUrl(root, 'services/storm-fire-restoration.html')}">Storm &amp; Fire Restoration</a></li>
                <li><a href="${resolveUrl(root, 'services/structural-support-lifting.html')}">Structural Beams &amp; Lifting</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__col-title">Contact</h3>
              <ul class="footer__links">
                <li><a href="${biz.phoneHref}">Call ${biz.phoneParens}</a></li>
                <li><a href="${biz.emailHref}">${biz.email}</a></li>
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
              <option value="New Garages & Additions">New Garages &amp; Additions</option>
              <option value="Structural Beams & Lifting">Structural Support Beams &amp; Lifting</option>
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

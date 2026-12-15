/**
 * ==========================================================================
 * CHAVEZ CONSTRUCTION INC — Shared Synchronous Shell & SVG Components
 * ==========================================================================
 * Renders the Preloader, Navbar (with Services Dropdown + Scroll Progress
 * Bar + Mobile Drawer), Reusable 4-Diamond Icons, Pill Buttons, Lead Forms,
 * and Footer consistently across root and subfolder templates.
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

  function getLogoSVG(uid) {
    return `<svg class="brand-logo-svg" viewBox="0 0 260 66" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chavez Construction Inc">
      <defs>
        <linearGradient id="chavezGreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8be019"/>
          <stop offset="55%" stop-color="#39a312"/>
          <stop offset="100%" stop-color="#1f680a"/>
        </linearGradient>
        <linearGradient id="chavezFooterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#bde71d"/>
          <stop offset="65%" stop-color="#4ac309"/>
          <stop offset="100%" stop-color="#2c8a10"/>
        </linearGradient>
      </defs>
      <!-- Architectural Roofline Silhouette -->
      <path class="logo-roof" d="M22 21 L126 3 L194 11 L188 16 L127 10 L36 22 Z"/>
      <rect class="logo-window" x="128" y="12" width="24" height="7" rx="0.5" opacity="0.9"/>
      <!-- Bold Brand Name -->
      <text class="logo-chavez" x="14" y="42" font-family="Urbanist, sans-serif" font-weight="800" font-size="29" letter-spacing="1.5" transform="skewX(-7)">CHAVEZ</text>
      <text class="logo-subline" x="13" y="54" font-family="Urbanist, sans-serif" font-weight="700" font-size="10.2" letter-spacing="2.3">CONSTRUCTION INC</text>
      <text class="logo-tagline" x="13" y="63" font-family="Urbanist, sans-serif" font-weight="500" font-size="6.4" letter-spacing="1.35">COMMERCIAL &amp; RESIDENTIAL</text>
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
            <a class="navbar__brand" href="${resolveUrl(root, 'index.html')}" aria-label="Chavez Construction Inc Home">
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
              <a href="${resolveUrl(root, 'index.html')}" aria-label="Chavez Construction Inc">
                ${getLogoSVG('footer')}
              </a>
              <p class="footer__desc">
                Chavez Construction Inc in ${biz.regionLabel} for commercial build-outs, whole-home remodeling, room additions, and custom construction.
                <br><br>
                <strong>Phone:</strong> <a href="${biz.phoneHref}" style="text-decoration:underline;">${biz.phoneParens}</a><br>
                <span style="opacity:0.78; font-size:0.88rem;">${biz.address}</span>
              </p>
              <div class="footer__badges" aria-label="Company Credentials">
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                  Licensed &amp; Insured
                </span>
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
                  Commercial &amp; Residential
                </span>
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
                  Free Estimates
                </span>
                <span class="footer-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                  Placeholder Badge Slot
                </span>
              </div>
            </div>

            <div>
              <h3 class="footer__col-title">About</h3>
              <ul class="footer__links">
                <li><a href="${resolveUrl(root, 'index.html')}">Home</a></li>
                <li><a href="${resolveUrl(root, 'why-us.html')}">Why Us</a></li>
                <li><a href="${resolveUrl(root, 'our-team.html')}">Our Team</a></li>
                <li><a href="${resolveUrl(root, 'portfolio.html')}">Portfolio</a></li>
                <li><a href="${resolveUrl(root, 'developments.html')}">Developments</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__col-title">More</h3>
              <ul class="footer__links">
                <li><a href="${resolveUrl(root, 'services.html')}">Services</a></li>
                <li><a href="${resolveUrl(root, 'service-area.html')}">Service Area</a></li>
                <li><a href="${resolveUrl(root, 'careers.html')}">Careers</a></li>
                <li><a href="${resolveUrl(root, 'contact-us.html')}">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__col-title">Follow us</h3>
              <ul class="footer__links footer__links--social">
                <li>
                  <a href="#social-placeholder" aria-label="Instagram (Placeholder Link)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a href="#social-placeholder" aria-label="Facebook (Placeholder Link)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    <span>Facebook</span>
                  </a>
                </li>
                <li>
                  <a href="#social-placeholder" aria-label="YouTube (Placeholder Link)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor"/></svg>
                    <span>YouTube</span>
                  </a>
                </li>
                <li>
                  <a href="#social-placeholder" aria-label="LinkedIn (Placeholder Link)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 0 0-4 0"/></svg>
                    <span>LinkedIn</span>
                  </a>
                </li>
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
          <div class="form-row-2">
            <div class="form-field">
              <label for="${formId}-budget">Investment Level*</label>
              <select id="${formId}-budget" name="investmentLevel" required>
                <option value="">Select one...</option>
                <option value="$25,000 - $75,000">$25,000 – $75,000</option>
                <option value="$75,000 - $150,000">$75,000 – $150,000</option>
                <option value="$150,000 - $300,000">$150,000 – $300,000</option>
                <option value="$300,000 - $500,000">$300,000 – $500,000</option>
                <option value="$500,000+ Commercial / Custom">$500,000+ Commercial / Custom</option>
              </select>
            </div>
            <div class="form-field">
              <label for="${formId}-type">Type of Project*</label>
              <select id="${formId}-type" name="projectType" required>
                <option value="">Select one...</option>
                <option value="Commercial Build-Out / Renovation">Commercial Build-Out / Renovation</option>
                <option value="Kitchen Remodeling">Kitchen Remodeling</option>
                <option value="Bathroom Remodeling">Bathroom Remodeling</option>
                <option value="Whole-Home Remodeling">Whole-Home Remodeling</option>
                <option value="Home / Room Addition">Home / Room Addition</option>
                <option value="Basement Finishing">Basement Finishing</option>
                <option value="Custom Home Construction">Custom Home Construction</option>
                <option value="Exterior / Framing">Exterior / Structural Framing</option>
              </select>
            </div>
          </div>
          <div class="form-field">
            <label for="${formId}-msg">Tell Us About Your Project</label>
            <textarea id="${formId}-msg" name="message" placeholder="Share your goals, timeline, and whether this is a commercial or residential space..."></textarea>
          </div>
          <button type="submit" class="btn-pill btn-pill--on-light form-submit-full">
            <span>Submit Form</span>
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

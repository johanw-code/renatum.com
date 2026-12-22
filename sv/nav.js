// ── Shared nav + footer HTML ──────────────────────────────────────────────
var SITE_NAV = '<nav class="nav">' +
  '<a href="/sv/" class="nav-logo"><svg height="22" viewBox="0 0 877 177" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M659.921 152.209C639.985 152.209 639.985 134.235 639.985 134.235V68.1178C639.985 68.1178 615 68.1178 615 87.9403C615 108.011 615 139.334 615 139.334C615 139.334 615 176.111 659.921 176.111C705.252 176.111 705.252 139.334 705.252 139.334C705.252 139.334 705.252 100.688 705.252 87.9403C705.252 68.1178 680.267 68.1178 680.267 68.1178V134.235C680.267 134.235 679.857 152.209 659.921 152.209Z" fill="#a8c4a0"/><path d="M602.661 67.8931C596.48 67.8931 582.605 67.8931 582.605 67.8931C582.605 67.8931 582.605 57.9225 582.605 51.5337C582.605 31.3501 557.62 31.3501 557.62 31.3501V49.6216V67.8931C557.62 67.8931 537.564 67.8931 537.564 92.1984C544.428 92.1984 557.62 92.1984 557.62 92.1984C557.62 113.078 557.621 138.304 557.621 156.17C557.622 175.992 582.605 175.992 582.605 175.992V92.1984C582.605 92.1984 602.661 92.1984 602.661 67.8931Z" fill="#a8c4a0"/><path d="M369.187 91.9017C349.251 91.9017 349.251 109.876 349.251 109.876V175.993C349.251 175.993 324.266 175.993 324.266 156.171C324.266 136.1 324.266 104.777 324.266 104.777C324.266 104.777 324.266 68 369.187 68C414.518 68 414.518 104.777 414.518 104.777C414.518 104.777 414.518 143.423 414.518 156.171C414.518 175.993 389.533 175.993 389.533 175.993V109.876C389.533 109.876 389.123 91.9017 369.187 91.9017Z" fill="#a8c4a0"/><path d="M484.99 92.5H496C496 92.5 496 107.638 496 120.99C496 140.99 520.99 140.99 520.99 140.99V95.99V68C520.99 68 487.542 68 484.995 68C455.174 68 431 93.6794 431 123.5C431 153.321 455.174 175.99 484.995 175.99C489.479 175.99 520.99 175.99 520.99 175.99C520.99 175.99 520.99 151.5 500.99 151.5C495 151.5 484.99 151.5 484.99 151.5C484.99 151.5 456 151.5 456 123.5C456 92.5 484.99 92.5 484.99 92.5Z" fill="#a8c4a0"/><path d="M831.872 93C811.752 93 811.752 110.031 811.752 110.031V138.422C811.752 158.422 786.767 158.422 786.767 158.422V110.2C786.767 110.2 786.767 93.073 766.7 93C746.485 92.9265 746.485 110.2 746.485 110.2V175.993C746.485 175.993 721.5 175.993 721.5 156.268C721.5 140.844 721.5 120.173 721.5 105.126C721.5 83.8602 729.368 68.1921 770.95 68.0007C779.979 68.0007 786.226 67.9992 798.93 68.0007C811.598 68.0022 818.222 68.0007 826.832 68.0007C868.482 68.1897 876.34 83.8469 876.34 105.126C876.34 120.173 876.34 141.468 876.34 156.268C876.34 175.993 851.525 175.993 851.525 175.993V110.2C851.525 110.2 851.526 93 831.872 93Z" fill="#a8c4a0"/><path d="M262.921 91.9017C242.985 91.9017 242.493 91.9017 242.493 91.9017V121.523V133.171C242.493 133.171 242 151.171 262.921 151.171C275 151.171 278.36 151.171 288.252 151.171C308.252 151.171 308.252 175.993 308.252 175.993C308.252 175.993 280.623 175.993 262.92 175.993C218 175.993 218 138.993 218 138.993V68C218 68 218 68 262.921 68C308.252 68 308.252 104.777 308.252 104.777V134.171H283.267H255.27C255.27 134.171 255.27 112.171 275.267 112.171C277.172 112.171 283.267 112.171 283.267 112.171V109.876C283.267 109.876 282.857 91.9017 262.921 91.9017Z" fill="#a8c4a0"/><path d="M51.5811 9.21094H140.297C174.087 9.21094 190.071 34.7693 190.071 59.7547C190.071 75.167 183.541 90.4378 170.862 99.8772C167.101 102.677 163.177 104.704 168.559 112.116C163.272 113.894 146.756 109.354 140.211 109.354H132.834L124.349 97.9286C124.349 97.9286 113.754 86.5036 128.952 86.5036C130.795 86.5036 132.174 86.5036 133.207 86.5036C153.582 86.5036 158.822 74.1476 158.822 59.7547C158.822 45.3618 153.019 36.5805 132.864 36.5805H102.401C102.401 36.5805 84.2797 36.5805 80.2269 36.5805C51.5811 36.5805 51.5811 9.21094 51.5811 9.21094ZM157.132 96.5541L216.008 175.928H196.786C196.786 175.928 181.183 175.928 171.322 162.35C132.834 109.354 123.228 96.5541 123.228 96.5541H157.132Z" fill="#a8c4a0"/><path d="M3.60739 0C13.7393 18.8823 15.5815 20.2644 25.2529 29.0811C42.0901 44.4301 70.9082 54.267 88.8086 74.6084C106.265 94.446 109.438 113.918 106.769 136.321C104.588 154.639 129.297 175.895 129.336 175.928H105.388C105.388 175.928 107.69 169.941 102.624 162.111C99.4003 157.129 94.0686 155.533 86.9658 157.506C53.806 166.717 34.4629 157.045 22.0283 146.913C3.01277 131.419 -0.880808 111.561 0.15231 89.8057C0.838862 73.5071 4.78134 65.9022 3.14645 40.5283C1.63476 17.0672 0.383541 11.9741 3.60739 0ZM17.291 41.8369C17.291 41.8369 34.512 117.231 65.2011 135.519C69.3198 137.973 74.5673 140.474 78.7763 137.186C83.9061 133.913 84.2338 127.83 79.5224 124.531C38.569 95.8579 17.291 41.8369 17.291 41.8369Z" fill="#5a9e2f"/></svg></a>' +
  '<ul class="nav-links">' +
    '<li><a href="/sv/markagare">Markägare</a></li>' +
    '<li><a href="/sv/foretag">Företag</a></li>' +
    '<li><a href="/sv/klimatkompensera">Privatperson</a></li>' +
    '<li class="nav-dropdown"><a href="#">Verktyg ▾</a>' +
      '<div class="nav-dropdown-menu">' +
        '<a href="/sv/co2">CO₂-kalkylator</a>' +
        '<a href="/sv/avkastning">Avkastningskalkylator</a>' +
        '<a href="/sv/prisvardhet">Prisvärdhetskalkylator</a>' +
        '<a href="/sv/bonitet">Bonitetsberäkning</a>' +
        '<a href="/sv/vardering">Fastighetsvärdering</a>' +
      '</div>' +
    '</li>' +
    '<li><a href="/sv/priser">Priser</a></li>' +
    '<li><a href="/sv/om-oss">Om Renatum</a></li>' +
  '</ul>' +
  '<a href="/sv/co2" class="nav-cta">Kom igång</a>' +
'</nav>';

var SITE_FOOTER = '<footer class="footer">' +
  '<div class="footer-grid">' +
    '<div>' +
      '<a href="/sv/" style="display:block;margin-bottom:1rem;"><svg height="28" viewBox="0 0 877 177" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M659.921 152.209C639.985 152.209 639.985 134.235 639.985 134.235V68.1178C639.985 68.1178 615 68.1178 615 87.9403C615 108.011 615 139.334 615 139.334C615 139.334 615 176.111 659.921 176.111C705.252 176.111 705.252 139.334 705.252 139.334C705.252 139.334 705.252 100.688 705.252 87.9403C705.252 68.1178 680.267 68.1178 680.267 68.1178V134.235C680.267 134.235 679.857 152.209 659.921 152.209Z" fill="#5a9e2f"/><path d="M602.661 67.8931C596.48 67.8931 582.605 67.8931 582.605 67.8931C582.605 67.8931 582.605 57.9225 582.605 51.5337C582.605 31.3501 557.62 31.3501 557.62 31.3501V49.6216V67.8931C557.62 67.8931 537.564 67.8931 537.564 92.1984C544.428 92.1984 557.62 92.1984 557.62 92.1984C557.62 113.078 557.621 138.304 557.621 156.17C557.622 175.992 582.605 175.992 582.605 175.992V92.1984C582.605 92.1984 602.661 92.1984 602.661 67.8931Z" fill="#5a9e2f"/><path d="M369.187 91.9017C349.251 91.9017 349.251 109.876 349.251 109.876V175.993C349.251 175.993 324.266 175.993 324.266 156.171C324.266 136.1 324.266 104.777 324.266 104.777C324.266 104.777 324.266 68 369.187 68C414.518 68 414.518 104.777 414.518 104.777C414.518 104.777 414.518 143.423 414.518 156.171C414.518 175.993 389.533 175.993 389.533 175.993V109.876C389.533 109.876 389.123 91.9017 369.187 91.9017Z" fill="#5a9e2f"/><path d="M484.99 92.5H496C496 92.5 496 107.638 496 120.99C496 140.99 520.99 140.99 520.99 140.99V95.99V68C520.99 68 487.542 68 484.995 68C455.174 68 431 93.6794 431 123.5C431 153.321 455.174 175.99 484.995 175.99C489.479 175.99 520.99 175.99 520.99 175.99C520.99 175.99 520.99 151.5 500.99 151.5C495 151.5 484.99 151.5 484.99 151.5C484.99 151.5 456 151.5 456 123.5C456 92.5 484.99 92.5 484.99 92.5Z" fill="#5a9e2f"/><path d="M831.872 93C811.752 93 811.752 110.031 811.752 110.031V138.422C811.752 158.422 786.767 158.422 786.767 158.422V110.2C786.767 110.2 786.767 93.073 766.7 93C746.485 92.9265 746.485 110.2 746.485 110.2V175.993C746.485 175.993 721.5 175.993 721.5 156.268C721.5 140.844 721.5 120.173 721.5 105.126C721.5 83.8602 729.368 68.1921 770.95 68.0007C779.979 68.0007 786.226 67.9992 798.93 68.0007C811.598 68.0022 818.222 68.0007 826.832 68.0007C868.482 68.1897 876.34 83.8469 876.34 105.126C876.34 120.173 876.34 141.468 876.34 156.268C876.34 175.993 851.525 175.993 851.525 175.993V110.2C851.525 110.2 851.526 93 831.872 93Z" fill="#5a9e2f"/><path d="M262.921 91.9017C242.985 91.9017 242.493 91.9017 242.493 91.9017V121.523V133.171C242.493 133.171 242 151.171 262.921 151.171C275 151.171 278.36 151.171 288.252 151.171C308.252 151.171 308.252 175.993 308.252 175.993C308.252 175.993 280.623 175.993 262.92 175.993C218 175.993 218 138.993 218 138.993V68C218 68 218 68 262.921 68C308.252 68 308.252 104.777 308.252 104.777V134.171H283.267H255.27C255.27 134.171 255.27 112.171 275.267 112.171C277.172 112.171 283.267 112.171 283.267 112.171V109.876C283.267 109.876 282.857 91.9017 262.921 91.9017Z" fill="#5a9e2f"/><path d="M51.5811 9.21094H140.297C174.087 9.21094 190.071 34.7693 190.071 59.7547C190.071 75.167 183.541 90.4378 170.862 99.8772C167.101 102.677 163.177 104.704 168.559 112.116C163.272 113.894 146.756 109.354 140.211 109.354H132.834L124.349 97.9286C124.349 97.9286 113.754 86.5036 128.952 86.5036C130.795 86.5036 132.174 86.5036 133.207 86.5036C153.582 86.5036 158.822 74.1476 158.822 59.7547C158.822 45.3618 153.019 36.5805 132.864 36.5805H102.401C102.401 36.5805 84.2797 36.5805 80.2269 36.5805C51.5811 36.5805 51.5811 9.21094 51.5811 9.21094ZM157.132 96.5541L216.008 175.928H196.786C196.786 175.928 181.183 175.928 171.322 162.35C132.834 109.354 123.228 96.5541 123.228 96.5541H157.132Z" fill="#5a9e2f"/><path d="M3.60739 0C13.7393 18.8823 15.5815 20.2644 25.2529 29.0811C42.0901 44.4301 70.9082 54.267 88.8086 74.6084C106.265 94.446 109.438 113.918 106.769 136.321C104.588 154.639 129.297 175.895 129.336 175.928H105.388C105.388 175.928 107.69 169.941 102.624 162.111C99.4003 157.129 94.0686 155.533 86.9658 157.506C53.806 166.717 34.4629 157.045 22.0283 146.913C3.01277 131.419 -0.880808 111.561 0.15231 89.8057C0.838862 73.5071 4.78134 65.9022 3.14645 40.5283C1.63476 17.0672 0.383541 11.9741 3.60739 0ZM17.291 41.8369C17.291 41.8369 34.512 117.231 65.2011 135.519C69.3198 137.973 74.5673 140.474 78.7763 137.186C83.9061 133.913 84.2338 127.83 79.5224 124.531C38.569 95.8579 17.291 41.8369 17.291 41.8369Z" fill="#5a9e2f"/></svg></a>' +
      '<p class="footer-tagline">Vi hjälper skogsägare att förstå kolkrediter och vad ett avtal innebär.</p>' +
    '</div>' +
    '<div class="footer-col"><h4>Tjänster</h4><ul><li><a href="/sv/co2">CO₂-analys</a></li><li><a href="/sv/priser">Genomgång</a></li><li><a href="/sv/klimatkompensera">Klimatavtryck</a></li><li><a href="/sv/foretag">För företag</a></li></ul></div>' +
    '<div class="footer-col"><h4>Om Renatum</h4><ul><li><a href="/sv/om-oss">Vad vi gör</a></li><li><a href="/sv/case">Så går det till</a></li><li><a href="/sv/faq">Vanliga frågor</a></li><li><a href="/sv/priser">Priser</a></li></ul></div>' +
    '<div class="footer-col"><h4>Kontakt</h4><ul><li><a href="mailto:info@renatum.com">info@renatum.com</a></li><li><a href="/sv/#kontakt">Boka genomgång</a></li><li><a href="/sv/integritetspolicy">Integritetspolicy</a></li><li><a href="#" onclick="if(window.openCookieSettings)openCookieSettings();return false;">Cookie-inställningar</a></li></ul></div>' +
  '</div>' +
  '<div class="footer-bottom">' +
    '<p>© 2026 Renatum. Alla rättigheter förbehållna.</p>' +
  '</div>' +
'</footer>';

// ── Inject components synchronously (nav.js loads at bottom of body) ──────
(function() {
  var navEl = document.getElementById('site-nav');
  if (navEl) navEl.outerHTML = SITE_NAV;
  var footerEl = document.getElementById('site-footer');
  if (footerEl) footerEl.outerHTML = SITE_FOOTER;
})();

document.addEventListener('DOMContentLoaded', function() {
  // ── Desktop dropdown ───────────────────────────────────────────────────────
  var dropdown = document.querySelector('.nav-dropdown');
  var trigger = dropdown && dropdown.querySelector(':scope > a');
  if (trigger) {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', function(e) {
      if (dropdown && !dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    });
  }

  // ── Active page marking ────────────────────────────────────────────────────
  var path = window.location.pathname.replace(/\/+$/, '');
  document.querySelectorAll('.nav-links a[href]').forEach(function(a) {
    if (a.getAttribute('href') === '#') return;
    var aPath = a.pathname ? a.pathname.replace(/\/+$/, '') : '';
    if (aPath && path === aPath) {
      a.classList.add('nav-active');
    }
  });

  // ── Hamburger menu ─────────────────────────────────────────────────────────
  var nav = document.querySelector('.nav');
  var navLinks = document.querySelector('.nav-links');
  if (nav && navLinks) {
    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-label', 'Öppna meny');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    nav.appendChild(btn);

    btn.addEventListener('click', function() {
      var isOpen = nav.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.setAttribute('aria-label', isOpen ? 'Stäng meny' : 'Öppna meny');
    });

    navLinks.addEventListener('click', function(e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('nav-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Öppna meny');
      }
    });
  }
});

// ── Skicka formulär (används av alla sidor) ──────────────────────────────
// Visar tack först när mottagaren har bekräftat. Vid fel ligger allt ifyllt kvar.
function sendLead(form, payload, onSent) {
  if (form.dataset.sending) return;
  form.dataset.sending = '1';
  var btn = form.querySelector('[type="submit"]');
  var label = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Skickar…'; }
  var old = form.querySelector('.lead-error');
  if (old) old.remove();

  var kod = '';
  var ctrl = new AbortController();
  var timer = setTimeout(function() { ctrl.abort(); }, 45000);
  // Formsubmit kan vara långsamt: säg till att det pågår.
  var slow = setTimeout(function() { if (btn) btn.textContent = 'Skickar, vänta lite till…'; }, 8000);

  fetch('https://formsubmit.co/ajax/info@renatum.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload),
    signal: ctrl.signal
  })
  .then(function(r) {
    if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { kod: 'H' + r.status });
    return r.json();
  })
  .then(function(d) {
    // Formsubmit svarar 200 även vid vissa fel, med success "false".
    if (String(d.success) !== 'true') throw Object.assign(new Error(d.message || 'ej bekräftat'), { kod: 'S' });
  })
  .then(function() { return true; }, function(err) {
    // T = tidsgräns, H = felsvar, S = nekat av Formsubmit, F = svaret gick inte att läsa, N = nätverk eller blockerat
    kod = err.kod || (err.name === 'AbortError' ? 'T' : err.name === 'SyntaxError' ? 'F' : 'N');
    console.error('[Formulär]', err);
    return false;
  })
  .then(function(sent) {
    clearTimeout(timer);
    clearTimeout(slow);
    delete form.dataset.sending;
    if (btn) { btn.disabled = false; btn.textContent = label; }
    if (sent) { onSent(); return; }
    var p = document.createElement('p');
    p.className = 'lead-error';
    p.setAttribute('role', 'alert');
    p.style.cssText = "flex-basis:100%;width:100%;margin:0.8rem 0 0;padding:0.7rem 0.9rem;background:#fff;color:#9b1c1c;border:1px solid #9b1c1c;font-family:'DM Sans',sans-serif;font-size:0.9rem;";
    p.appendChild(document.createTextNode('Vi fick ingen bekräftelse. Meddelandet kan ändå ha kommit fram. Mejla gärna '));
    var a = document.createElement('a');
    a.href = 'mailto:info@renatum.com';
    a.textContent = 'info@renatum.com';
    a.style.cssText = 'color:inherit;text-decoration:underline;';
    p.appendChild(a);
    p.appendChild(document.createTextNode(' om du inte får svar. (Felkod ' + kod + ')'));
    form.appendChild(p);
    p.scrollIntoView({ block: 'center' });   // annars kan cookierutan täcka texten
  });
}

// ── Tool lead capture (shared across all tool pages) ──────────────────────
function submitToolLead(e, form) {
  e.preventDefault();
  var fd = new FormData(form);
  var data = {};
  fd.forEach(function(v, k) { data[k] = v; });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'lead_capture',
    lead_tool:       data.tool        || '',
    lead_tier:       data.tier        || '',
    lead_calc_value: data.calc_value  || '',
    lead_areal:      data.areal       || '',
    lead_has_phone:  data.phone       ? 'yes' : 'no'
  });

  sendLead(form, {
      _subject: 'Ny lead: ' + (data.tool || 'okänt') + ' — tier ' + (data.tier || '?'),
      verktyg:  data.tool        || '',
      tier:     data.tier        || '',
      varde:    data.calc_value  || '',
      areal:    data.areal       || '',
      telefon:  data.phone       || '',
      epost:    data.email       || ''
  }, function() {
    form.innerHTML = '<p style="font-family:\'DM Sans\',sans-serif;font-size:0.9rem;color:#3d5c38;font-weight:500;padding:0.5rem 0;">Tack — vi återkommer med en konkret bedömning.</p>';
  });
}

// ── Information vid insamling: visas sist i varje formulär ─────────────────
(function() {
  document.querySelectorAll('form').forEach(function(form) {
    var p = document.createElement('p');
    p.className = 'form-privacy';
    p.style.cssText = "flex-basis:100%;width:100%;margin:0.7rem 0 0;font-family:'DM Sans',sans-serif;font-size:0.78rem;line-height:1.6;text-align:left;color:#4f5b4b;";
    p.innerHTML = 'Uppgifterna används bara för att svara dig och skickas via tjänsten Formsubmit. <a href="/sv/integritetspolicy" style="color:inherit;text-decoration:underline;">Så hanterar vi dem</a>.';
    form.appendChild(p);
  });
})();

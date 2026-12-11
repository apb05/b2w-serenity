/* Back 2 Well-Being template: navigation, UK GDPR cookie consent, map facade,
   booking/call click tracking and price filter. No dependencies. */
(function () {
  var d = document, KEY = 'b2w-consent';
  var GA_ID = ''; // Set to the clinic's GA4 measurement ID (e.g. 'G-XXXXXXX') before launch.

  var tog = d.querySelector('.nav-tog');
  function setNav(open) { tog.setAttribute('aria-expanded', String(open)); d.body.classList.toggle('nav-open', open); }
  if (tog) tog.addEventListener('click', function () { setNav(tog.getAttribute('aria-expanded') !== 'true'); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && tog && d.body.classList.contains('nav-open')) { setNav(false); tog.focus(); } });

  function getConsent() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); if (v && v.t > Date.now() - 31536e6) return v.c; } catch (e) {}
    return null;
  }
  function setConsent(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} apply(c); }
  function apply(c) {
    if (c !== 'all') return;
    loadAnalytics();
    d.querySelectorAll('[data-map]').forEach(loadMap);
  }
  function loadAnalytics() {
    if (!GA_ID || window.__b2wga) return;
    window.__b2wga = 1;
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; d.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', GA_ID);
  }
  function loadMap(m) {
    if (!m || m.querySelector('iframe')) return;
    var f = d.createElement('iframe');
    f.src = m.getAttribute('data-map');
    f.title = 'Map showing Back 2 Well-Being, 312 Northfield Avenue, Ealing';
    f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    m.innerHTML = ''; m.appendChild(f);
  }
  function track(a) {
    var ev = a.hasAttribute('data-book') ? 'booking_click' : 'call_click';
    var p = { link_location: a.getAttribute('data-book') || 'phone', link_url: a.href };
    if (window.gtag) window.gtag('event', ev, p);
  }

  var cc = d.getElementById('cc');
  var cur = getConsent();
  if (cur === null) { if (cc) cc.hidden = false; } else apply(cur);

  d.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cc],[data-cc-open],[data-map-load],[data-book],[data-call]');
    if (!t) return;
    if (t.hasAttribute('data-cc')) { setConsent(t.getAttribute('data-cc') === 'accept' ? 'all' : 'essential'); cc.hidden = true; }
    else if (t.hasAttribute('data-cc-open')) { cc.hidden = false; var b = cc.querySelector('[data-cc="accept"]'); if (b) b.focus(); }
    else if (t.hasAttribute('data-map-load')) { loadMap(t.closest('[data-map]')); }
    else track(t);
  });

  var f = d.querySelector('[data-filter]');
  if (f) f.addEventListener('input', function () {
    var q = f.value.toLowerCase().trim();
    d.querySelectorAll('.pgroup').forEach(function (g) {
      var any = false;
      g.querySelectorAll('tbody tr').forEach(function (r) { var m = !q || r.textContent.toLowerCase().indexOf(q) > -1; r.hidden = !m; if (m) any = true; });
      g.hidden = !any;
    });
  });
})();

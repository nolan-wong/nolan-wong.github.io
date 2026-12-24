/* =====================================================================
   SITE SETTINGS — change your contact links here once and every page
   updates. Leave a link as '' to hide its button.
   ===================================================================== */
var SITE = {
  name: 'Nolan Wong',
  email: 'nolan_wong@berkeley.edu',
  linkedin: 'https://www.linkedin.com/in/nolan-wong',   // paste your LinkedIn URL here, e.g. 'https://www.linkedin.com/in/your-name/'
  github: 'https://github.com/nolan-wong',
  resumePdf: 'assets/Nolan_Wong_Resume.pdf?v=202612241450'   // put your resume PDF in the assets folder with this name
};

(function () {
  var root = document.documentElement;
  var page = document.body.getAttribute('data-page');

  // ----- Theme (dark by default, remembered between visits) -----
  try { var saved = localStorage.getItem('theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  // ----- Header and footer, shared by every page -----
  function link(href, label, key) { return '<a href="' + href + '"' + (page === key ? ' class="on" aria-current="page"' : '') + '>' + label + '</a>'; }
  var header = document.getElementById('header');
  if (header) {
    header.outerHTML = '<header class="top"><div class="wrap"><a class="brand" href="index.html">' + SITE.name + '</a>' +
      '<nav class="main" aria-label="Main">' + link('index.html', 'Home', 'home') + link('projects.html', 'Projects', 'projects') + link('resume.html', 'Resume', 'resume') +
      '<button class="theme" id="theme" type="button"></button></nav></div></header>';
  }
  var footer = document.getElementById('footer');
  if (footer) {
    footer.outerHTML = '<footer><div class="wrap"><h2>Get in touch</h2>' +
      '<p>I’m looking for aerospace and mechanical engineering internships for Summer 2027. Email is the best way to reach me.</p>' +
      '<div class="btns">' + contactButtons() + '</div><small>© ' + new Date().getFullYear() + ' ' + SITE.name + '</small></div></footer>';
  }
  function contactButtons() {
    var b = '';
    if (SITE.email) b += '<a class="btn p" href="mailto:' + SITE.email + '">' + SITE.email + '</a>';
    if (SITE.linkedin) b += '<a class="btn" href="' + SITE.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>';
    if (SITE.github) b += '<a class="btn" href="' + SITE.github + '" target="_blank" rel="noopener">GitHub</a>';
    if (SITE.resumePdf) b += '<a class="btn" href="' + SITE.resumePdf + '" target="_blank">Resume (PDF)</a>';
    return b;
  }
  window.contactButtons = contactButtons;

  var tbtn = document.getElementById('theme');
  function paintTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    tbtn.innerHTML = light ? MOON : SUN;
    tbtn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  if (tbtn) {
    paintTheme();
    tbtn.onclick = function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paintTheme();
    };
  }

  // ----- Helpers -----
  var P = window.PROJECTS || [];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // Empty photo slots show "Add a photo" only when you preview the site on your own computer.
  // On the live site they are hidden, and a project with no cover gets a plain tile with its tools.
  var LOCAL = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  function photo(src, alt, label) {
    return src ? '<img src="' + src + '" alt="' + esc(alt) + '">' : '<div class="empty">' + (label || 'Add a photo') + '</div>';
  }
  function cover(p, label) {
    if (p.cover || LOCAL) return photo(p.cover, p.title, label);
    return '<div class="ctile"><span>' + p.tags.slice(0, 3).map(esc).join(' · ') + '</span></div>';
  }
  function coverFit(p) { var g = (p.gallery || []).filter(function (x) { return x.src === p.cover; })[0]; return g && g.fit === 'contain'; }

  // ----- Projects page: one card per project -----
  var cards = document.getElementById('cards');
  if (cards) {
    cards.innerHTML = P.map(function (p) {
      var url = 'project.html?p=' + p.id;
      return '<article class="pcard rv"><a class="ph' + (coverFit(p) ? ' contain' : '') + '" href="' + url + '">' + cover(p, 'Add a cover photo') + '</a>' +
        '<div class="body"><h3><a href="' + url + '">' + esc(p.title) + '</a></h3>' + (p.meta ? '<div class="meta">' + esc(p.meta) + '</div>' : '') +
        '<p class="head">' + esc(p.headline) + '</p><ul>' + p.card.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="more" href="' + url + '">View design process and outcome →</a></div></article>';
    }).join('');
  }

  // ----- Home page: small project tiles -----
  var mini = document.getElementById('mini');
  if (mini) {
    mini.innerHTML = P.filter(function (p) { return p.cover; }).slice(0, 3).map(function (p) {
      return '<a class="rv" href="project.html?p=' + p.id + '"><div class="ph">' + cover(p) + '</div><div class="t"><h3>' + esc(p.title) + '</h3><p>' + esc(p.headline) + '</p></div></a>';
    }).join('');
  }

  // ----- Project detail page -----
  var detail = document.getElementById('detail');
  if (detail) {
    var id = new URLSearchParams(location.search).get('p');
    var i = 0; P.forEach(function (x, k) { if (x.id === id) i = k; });
    var p = P[i];
    document.title = p.title + ' | ' + SITE.name;
    var prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    detail.innerHTML =
      '<a class="back" href="projects.html">← All projects</a>' +
      '<h1>' + esc(p.title) + '</h1>' + (p.meta ? '<div class="meta">' + esc(p.meta) + '</div>' : '') +
      '<p class="sum">' + esc(p.summary) + '</p>' +
      '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="gal">' + p.gallery.filter(function (g) { return g.src || LOCAL; }).map(function (g, k) {
        return '<figure class="rv' + (g.src ? '' : ' add') + '" data-k="' + k + '"><div class="im' + (g.fit === 'contain' ? ' contain' : '') + '">' + photo(g.src, g.caption) + '</div><figcaption>' + esc(g.caption) + '</figcaption></figure>';
      }).join('') + '</div>' +
      '<div class="cols"><div class="rv"><h2>Design Process</h2><ul>' + p.design.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="rv"><h2>Outcome</h2><ul>' + p.outcome.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
      (p.links && p.links.length ? '<div class="plinks">' + p.links.map(function (l) { return '<a class="btn" href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'; }).join('') + '</div>' : '') +
      '<div class="pnav"><a href="project.html?p=' + prev.id + '">← Previous<b>' + esc(prev.title) + '</b></a><a style="text-align:right" href="project.html?p=' + next.id + '">Next →<b>' + esc(next.title) + '</b></a></div>';

    // Click a photo to see it full size
    var lb = document.createElement('div'); lb.className = 'lb';
    lb.innerHTML = '<button type="button" aria-label="Close">×</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    function close() { lb.classList.remove('on'); }
    lb.onclick = function (e) { if (e.target !== lb.querySelector('img')) close(); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    detail.querySelectorAll('.gal figure').forEach(function (f) {
      var g = p.gallery.filter(function (x) { return x.src || LOCAL; })[+f.getAttribute('data-k')];
      if (!g.src) return;
      f.onclick = function () { lb.querySelector('img').src = g.src; lb.querySelector('p').textContent = g.caption; lb.classList.add('on'); };
    });
  }

  // Contact buttons on the home page
  var cb = document.getElementById('contact-btns'); if (cb) cb.innerHTML = contactButtons();

  // ----- Email links: also copy the address, since a mailto link does nothing
  //       on computers with no email app set up -----
  var toast;
  function showToast(msg) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(showToast.t);
    showToast.t = setTimeout(function () { toast.classList.remove('on'); }, 3000);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      document.body.removeChild(ta);
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    copyText(addr).then(function () { showToast('Email copied: ' + addr); }, function () { showToast('Email: ' + addr); });
  });

  // ----- Fade sections in as you scroll -----
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .08 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }
})();

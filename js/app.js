/* SKNI — Koncepcja 02 „Kampus” — interakcje */
(function () {
  'use strict';
  var doc = document;

  /* Nagłówek po przewinięciu */
  var header = doc.querySelector('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Menu mobilne */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
      nav.classList.toggle('is-open', open);
      doc.body.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    doc.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1040) setOpen(false); });
  }

  /* Delikatne odsłanianie przy przewijaniu */
  var reveals = doc.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* Filtry projektów i wydarzeń */
  doc.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var type = group.getAttribute('data-filter-group');
    var scope = group.closest('.wrap') || doc;
    var buttons = Array.prototype.slice.call(group.querySelectorAll('[data-filter]'));
    var items = Array.prototype.slice.call(scope.querySelectorAll('[data-filter-items="' + type + '"] [data-filters], [data-filter-items="' + type + '"] [data-year]'));
    var counter = group.querySelector('[data-filter-count]');
    var empty = scope.querySelector('[data-filter-empty]');

    var apply = function (value) {
      var shown = 0;
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-filter') === value;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      items.forEach(function (item) {
        var match = true;
        if (type === 'projects') {
          var fs = (item.getAttribute('data-filters') || '').split(/\s+/);
          match = value === 'all' || fs.indexOf(value) !== -1;
        } else {
          var yr = item.getAttribute('data-year');
          var cat = item.getAttribute('data-cat');
          if (value === 'all') match = true;
          else if (value.indexOf('year:') === 0) match = yr === value.slice(5);
          else if (value.indexOf('cat:') === 0) match = cat === value.slice(4);
        }
        item.hidden = !match;
        item.classList.toggle('is-filtered', !match);
        if (match) shown++;
      });
      if (type === 'events') {
        scope.querySelectorAll('[data-timeline-group]').forEach(function (g) {
          var anyVisible = Array.prototype.some.call(g.querySelectorAll('[data-year]'), function (el) { return !el.hidden; });
          g.hidden = !anyVisible;
        });
      }
      if (counter) {
        counter.textContent = type === 'projects'
          ? 'Pokazuję ' + shown + ' z ' + items.length + ' projektów'
          : 'Pokazuję ' + shown + ' z ' + items.length + ' wydarzeń';
      }
      if (empty) empty.hidden = shown > 0;
    };

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
    });
  });

  /* FAQ — akordeon */
  doc.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      var list = item.closest('.faq-list, .k-faq-list, .p-faq-list');
      if (list) {
        list.querySelectorAll('.faq-item.is-open').forEach(function (other) {
          if (other === item) return;
          other.classList.remove('is-open');
          var ob = other.querySelector('.faq-q'); var op = other.querySelector('.faq-a');
          if (ob) ob.setAttribute('aria-expanded', 'false');
          if (op) op.hidden = true;
        });
      }
      btn.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('is-open', !isOpen);
      panel.hidden = isOpen;
    });
  });

  /* Formularz kontaktowy — walidacja demo */
  var form = doc.getElementById('contact-form');
  if (form) {
    var success = doc.getElementById('form-success');
    var fields = {
      name: { el: doc.getElementById('cf-name'), err: doc.getElementById('cf-name-err'), test: function (v) { return v.trim().length >= 2 || 'Podaj imię i nazwisko (min. 2 znaki).'; } },
      email: { el: doc.getElementById('cf-email'), err: doc.getElementById('cf-email-err'), test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Podaj poprawny adres e-mail.'; } },
      topic: { el: doc.getElementById('cf-topic'), err: doc.getElementById('cf-topic-err'), test: function (v) { return v !== '' || 'Wybierz temat wiadomości.'; } },
      message: { el: doc.getElementById('cf-msg'), err: doc.getElementById('cf-msg-err'), test: function (v) { return v.trim().length >= 10 || 'Wiadomość powinna mieć min. 10 znaków.'; } },
      consent: { el: doc.getElementById('cf-consent'), err: doc.getElementById('cf-consent-err'), test: function (v, el) { return el.checked || 'Zaznacz zgodę, aby przejść dalej.'; } }
    };
    var validateField = function (key) {
      var f = fields[key];
      if (!f.el) return true;
      var res = f.test(f.el.value, f.el);
      var wrap = f.el.closest('.field');
      if (res === true) {
        if (wrap) wrap.classList.remove('has-error');
        f.el.removeAttribute('aria-invalid');
        f.err.textContent = '';
        return true;
      }
      if (wrap) wrap.classList.add('has-error');
      f.el.setAttribute('aria-invalid', 'true');
      f.err.textContent = res;
      return false;
    };
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      if (!f.el) return;
      var evt = (f.el.type === 'checkbox' || f.el.tagName === 'SELECT') ? 'change' : 'blur';
      f.el.addEventListener(evt, function () { validateField(key); });
      f.el.addEventListener('input', function () {
        var wrap = f.el.closest('.field');
        if (wrap && wrap.classList.contains('has-error')) validateField(key);
      });
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var firstInvalid = null;
      var ok = true;
      Object.keys(fields).forEach(function (key) {
        var valid = validateField(key);
        if (!valid) { ok = false; if (!firstInvalid) firstInvalid = fields[key].el; }
      });
      if (!ok) {
        if (success) success.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      if (success) {
        success.hidden = false;
        success.innerHTML = '<strong>Dzięki! Mamy Twoją wiadomość.</strong>To wizualizacja, więc formularz nie wysyła niczego na zewnątrz. W działającej stronie wiadomość trafiłaby do koła — adres e-mail jest tu przykładowy.';
        success.focus({ preventScroll: true });
      }
      form.reset();
      Object.keys(fields).forEach(function (key) {
        var wrap = fields[key].el.closest('.field');
        if (wrap) wrap.classList.remove('has-error');
        fields[key].el.removeAttribute('aria-invalid');
        fields[key].err.textContent = '';
      });
    });
  }
})();

(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.22,.76,.17,1)';
  const welcome = document.querySelector('.welcome');
  const root = document.documentElement;
  function dismiss() {
    root.classList.remove('entering');
    welcome.remove();
    for (const event of ['keydown', 'wheel', 'touchstart', 'pointerdown']) {
      window.removeEventListener(event, dismiss);
    }
  }
  if (!root.classList.contains('entering') || reduced.matches) {
    dismiss();
  } else {
    welcome.addEventListener('animationend', e => {
      if (e.animationName === 'curtain') dismiss();
    });
    for (const event of ['keydown', 'wheel', 'touchstart', 'pointerdown']) {
      window.addEventListener(event, dismiss, { passive: true });
    }
    window.setTimeout(dismiss, 3200);
  }

  // Keep the current section in view inside the horizontally scrollable header.
  const bar = document.querySelector('.masthead__inner');
  const nav = bar.querySelector('nav');
  const links = Array.from(nav.querySelectorAll('a'));
  const targets = links.map(link => document.querySelector(link.hash));
  const marker = document.createElement('span');
  marker.className = 'nav-track';
  nav.append(marker);
  let active = null;
  function position(link) {
    nav.style.setProperty('--left', link.offsetLeft + 'px');
    nav.style.setProperty('--width', link.offsetWidth + 'px');
  }
  function follow(force) {
    let index = 0;
    const end = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    targets.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 105) index = i;
    });
    if (end) {
      const requested = links.findIndex(a => a.hash === location.hash);
      index = requested >= index && targets[requested].getBoundingClientRect().top < innerHeight
        ? requested : links.length - 1;
    }
    if (active === links[index] && !force) return;
    if (active) active.removeAttribute('aria-current');
    active = links[index];
    active.setAttribute('aria-current', 'location');
    position(active);
    if (bar.scrollWidth > bar.clientWidth) {
      const x = active.getBoundingClientRect().left - bar.getBoundingClientRect().left;
      if (x < 10 || x + active.offsetWidth > bar.clientWidth - 10 || index === 0) {
        bar.scrollTo({ left: index ? bar.scrollLeft + x - (bar.clientWidth - active.offsetWidth) / 2 : 0,
          behavior: reduced.matches ? 'instant' : 'smooth' });
      }
    }
  }
  follow(true);
  window.addEventListener('scroll', () => follow(false), { passive: true });
  window.addEventListener('resize', () => follow(true));
  window.addEventListener('hashchange', () => follow(false));
  links.forEach(link => link.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !window.matchMedia('(pointer: coarse)').matches) position(link);
  }));
  nav.addEventListener('pointerleave', () => position(active));

  // Measure actual heights so wrapped news items never get cut off.
  const more = document.querySelector('.news-more');
  const updates = document.querySelector('#updates');
  const extra = Array.from(updates.children).slice(3);
  if (extra.length) {
    const timeline = updates.parentElement;
    timeline.classList.add('is-ready');
    timeline.removeAttribute('tabindex');
    timeline.setAttribute('aria-label', 'News timeline');
    more.hidden = false;
    extra.forEach(item => { item.hidden = true; });
    let transition;
    more.addEventListener('click', () => {
      const expand = more.getAttribute('aria-expanded') !== 'true';
      const from = updates.getBoundingClientRect().height;
      if (transition) { transition.onfinish = null; transition.cancel(); }
      more.setAttribute('aria-expanded', String(expand));
      more.querySelector('span').textContent = expand ? 'Show less' : 'Show all';
      extra.forEach(item => { item.hidden = !expand; });
      if (reduced.matches || !updates.animate) return;
      const to = updates.getBoundingClientRect().height;
      if (!expand) extra.forEach(item => { item.hidden = false; });
      transition = updates.animate([{height: from+'px'}, {height: to+'px'}],
        {duration: 410, easing: ease});
      transition.onfinish = () => {
        extra.forEach(item => { item.hidden = !expand; });
        transition = null;
      };
    });
  }

  var research = document.getElementById('research');
  if (!research) return;

  /* ---------- publications: selected / all + topic filter ---------- */
  var rows = Array.prototype.slice.call(research.querySelectorAll('.publication-row'));
  var modeButtons = Array.prototype.slice.call(research.querySelectorAll('[data-mode]'));
  var topicButtons = Array.prototype.slice.call(research.querySelectorAll('[data-topic]'));
  var titleEl = document.getElementById('publication-list-title');
  var titleIconEl = document.getElementById('publication-list-icon');
  var titleTextEl = document.getElementById('publication-list-text');
  var emptyEl = document.getElementById('publication-empty');
  var mode = 'selected';
  var topic = '';

  function hasTopic(row, t) {
    return (' ' + (row.getAttribute('data-topics') || '') + ' ').indexOf(' ' + t + ' ') !== -1;
  }

  function apply() {
    var shown = 0;
    rows.forEach(function (row) {
      var show = topic
        ? hasTopic(row, topic)
        : (mode === 'all' || row.getAttribute('data-selected') === 'true');
      row.classList.toggle('is-hidden', !show);
      if (show) shown++;
    });
    modeButtons.forEach(function (b) {
      var on = !topic && b.getAttribute('data-mode') === mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    topicButtons.forEach(function (b) {
      var on = b.getAttribute('data-topic') === topic;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (titleEl) {
      var chip = topic ? research.querySelector('[data-topic="' + topic + '"]') : null;
      var label, icon;
      if (chip) {
        label = chip.getAttribute('data-label');
        icon = '🏷️';
      } else if (mode === 'selected') {
        label = 'Selected Publications';
        icon = '⭐';
      } else {
        label = 'All Publications';
        icon = '🗂️';
      }
      if (titleTextEl) titleTextEl.textContent = label;
      else titleEl.textContent = label;
      if (titleIconEl) titleIconEl.textContent = icon;
    }
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  function refreshList() {
    apply();
    const list = research.querySelector('.publication-list');
    if (!reduced.matches && list.animate) {
      const reveal = [{ opacity: .3, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }];
      [titleEl, emptyEl.hidden ? list : emptyEl].forEach(element => {
        element.getAnimations().forEach(a => a.cancel());
        element.animate(reveal, { duration: 340, easing: ease });
      });
    }
  }

  modeButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-mode');
      topic = '';
      refreshList();
    });
  });

  topicButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-topic');
      topic = (topic === t && t !== '') ? '' : t;
      refreshList();
    });
  });

  /* ---------- figure lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var bigImg = document.getElementById('lightbox-img');
    var bigLink = document.getElementById('lightbox-title');
    var bigVenue = document.getElementById('lightbox-venue');
    var bigCount = document.getElementById('lightbox-count');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-nav.prev');
    var nextBtn = lightbox.querySelector('.lightbox-nav.next');
    var triggers = Array.prototype.slice.call(research.querySelectorAll('.publication-image[data-figure]'));
    var current = -1;
    var lastFocus = null;

    function items() {
      return triggers.filter(function (t) {
        return !t.closest('.publication-row').classList.contains('is-hidden');
      });
    }

    const panel = lightbox.querySelector('.lightbox-figure');
    let closing = false;
    function show(i) {
      if (closing) return;
      const previous = current;
      var list = items();
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var trigger = list[current];
      var row = trigger.closest('.publication-row');
      var thumb = trigger.querySelector('img');
      var title = row.querySelector('.publication-title');
      var venue = row.querySelector('.venue');
      bigImg.src = trigger.getAttribute('data-figure');
      bigImg.alt = thumb ? thumb.alt : '';
      bigLink.textContent = title ? title.textContent : '';
      bigLink.href = title ? title.href : '#';
      bigVenue.innerHTML = venue ? venue.innerHTML : '';
      bigCount.textContent = (current + 1) + ' / ' + list.length;
      prevBtn.hidden = nextBtn.hidden = list.length < 2;
      if (previous >= 0 && bigImg.animate && !reduced.matches) {
        bigImg.getAnimations().forEach(a => a.cancel());
        bigImg.animate([{ opacity: .25, transform: 'translateX(' + (i > previous ? 18 : -18) + 'px)' },
          { opacity: 1, transform: 'none' }], { duration: 300, easing: ease });
      }
    }

    function open(trigger) {
      var i = items().indexOf(trigger);
      if (i < 0) return;
      lastFocus = trigger;
      show(i);
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus({ preventScroll: true });
      if (!reduced.matches && panel.animate) {
        panel.animate([{ opacity: .3, transform: 'scale(.92) translateY(12px)' },
          { opacity: 1, transform: 'none' }], { duration: 360, easing: ease });
        lightbox.animate([{opacity: 0}, {opacity: 1}], { duration: 230 });
      }
    }

    async function close() {
      if (closing) return;
      closing = true;
      if (!reduced.matches && lightbox.animate) {
        panel.animate([{ transform: 'none' }, { transform: 'scale(.96)' }], { duration: 170 });
        const fade = lightbox.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170 });
        await fade.finished.catch(() => {});
      }
      closing = false;
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      bigImg.removeAttribute('src');
      current = -1;
      if (lastFocus) lastFocus.focus();
    }

    triggers.forEach(function (t) {
      t.addEventListener('click', function () { open(t); });
    });
    // Horizontal swipes change figures. Keep vertical scrolling and pinch zoom native.
    let start;
    bigImg.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    bigImg.addEventListener('touchend', e => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy) && items().length > 1) {
        show(current + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { show(current - 1); });
    nextBtn.addEventListener('click', function () { show(current + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.hasAttribute('data-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'ArrowLeft') { show(current - 1); return; }
      if (e.key === 'ArrowRight') { show(current + 1); return; }
      if (e.key === 'Tab') {
        var focusables = [closeBtn, prevBtn, nextBtn, bigLink].filter(function (el) { return !el.hidden; });
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- ongoing research media slider ---------- */
  Array.prototype.forEach.call(research.querySelectorAll('[data-slider]'), function (slider) {
    var track = slider.querySelector('.ongoing-slider-track');
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.ongoing-slide'));
    var dots = slider.querySelector('.slider-dots');
    var prev = slider.querySelector('.slider-previous');
    var next = slider.querySelector('.slider-next');
    var n = slides.length;
    var index = 0;
    var dotButtons = [];

    if (n < 2) {
      if (prev) prev.hidden = true;
      if (next) next.hidden = true;
      if (dots) dots.hidden = true;
      return;
    }

    track.style.width = (n * 100) + '%';
    slides.forEach(function (s) { s.style.flex = '0 0 ' + (100 / n) + '%'; });

    function go(i) {
      index = (i + n) % n;
      track.style.transform = 'translateX(-' + (index * 100 / n) + '%)';
      dotButtons.forEach(function (b, j) {
        b.classList.toggle('active', j === index);
        b.setAttribute('aria-current', j === index ? 'true' : 'false');
      });
    }

    slides.forEach(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show item ' + (i + 1) + ' of ' + n);
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
      dotButtons.push(b);
    });

    prev.addEventListener('click', function () { go(index - 1); });
    next.addEventListener('click', function () { go(index + 1); });
    go(0);
  });

  apply();
})();

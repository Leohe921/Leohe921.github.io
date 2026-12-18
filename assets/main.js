(function () {
  'use strict';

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

  modeButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-mode');
      topic = '';
      apply();
    });
  });

  topicButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-topic');
      topic = (topic === t && t !== '') ? '' : t;
      apply();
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

    function show(i) {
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
    }

    function open(trigger) {
      var i = items().indexOf(trigger);
      if (i < 0) return;
      lastFocus = trigger;
      show(i);
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      bigImg.removeAttribute('src');
      current = -1;
      if (lastFocus) lastFocus.focus();
    }

    triggers.forEach(function (t) {
      t.addEventListener('click', function () { open(t); });
    });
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

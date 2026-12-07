/* ==========================================================================
   main.js — Bootstrap, Loader, Romantic Bokeh Orbs & Photo Slots
   ========================================================================== */
(function () {
  'use strict';

  function spawnBokehOrbs() {
    var container = document.getElementById('ambientBokeh');
    if (!container) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (var i = 0; i < 6; i++) {
      var orb = document.createElement('span');
      orb.className = 'bokeh-orb';
      var size = 18 + Math.random() * 44;
      orb.style.width = size + 'px';
      orb.style.height = size + 'px';
      orb.style.left = Math.random() * 100 + '%';
      orb.style.top = Math.random() * 100 + '%';
      orb.style.animationDelay = (-Math.random() * 14).toFixed(2) + 's';
      orb.style.animationDuration = (12 + Math.random() * 9).toFixed(2) + 's';
      container.appendChild(orb);
    }
  }

  function initStaticPhotoSlots() {
    var slots = Array.prototype.slice.call(document.querySelectorAll('[data-photo-slot]'));
    slots.forEach(function (img) {
      var placeholder = img.parentElement ? img.parentElement.querySelector('.photo-frame__placeholder') : null;
      img.addEventListener('load', function () {
        img.style.display = 'block';
        if (placeholder) placeholder.style.display = 'none';
      });
      img.addEventListener('error', function () {
        img.style.display = 'none';
        if (placeholder) placeholder.style.display = 'flex';
      });
      // the file may already have loaded or failed before these listeners existed
      if (img.complete) img.dispatchEvent(new Event(img.naturalWidth ? 'load' : 'error'));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    spawnBokehOrbs();
    initStaticPhotoSlots();

    var navApi = window.YvonneStory && window.YvonneStory.initNavigation
      ? window.YvonneStory.initNavigation()
      : null;
    var musicApi = window.YvonneStory && window.YvonneStory.initMusic
      ? window.YvonneStory.initMusic()
      : null;
    if (window.YvonneStory && window.YvonneStory.initGallery) {
      window.YvonneStory.initGallery();
    }
    if (window.YvonneStory && window.YvonneStory.initInteractions) {
      window.YvonneStory.initInteractions(navApi, musicApi);
    }
  });

})();

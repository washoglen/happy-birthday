/* navigation.js — one scene at a time + progress bar */
(function (global) {
  'use strict';
  function initNavigation() {
    var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
    var bar = document.getElementById('globalProgressBar');
    var max = scenes.length - 1;

    function goToScene(i) {
      if (i < 0 || i > max) return;
      scenes.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
      window.scrollTo(0, 0);
      if (bar) bar.style.width = (max ? (i / max) * 100 : 0).toFixed(1) + '%';
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-go-scene]'), function (b) {
      b.addEventListener('click', function () {
        goToScene(parseInt(b.getAttribute('data-go-scene'), 10));
      });
    });

    goToScene(0);
    return { goToScene: goToScene };
  }
  global.YvonneStory = global.YvonneStory || {};
  global.YvonneStory.initNavigation = initNavigation;
})(window);

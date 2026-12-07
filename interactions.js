/* interactions.js — begin, tune, wish, wax seal, finale. Music runs until she closes the last note or revisits the journey. */
(function (global) {
  'use strict';

  function launchRomanticSparkles() {
    var canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    var colors = ['#E9D5AC', '#E8B9C8', '#FFF3C4', '#F7F0E8'];
    var sparks = [];
    for (var i = 0; i < 65; i++) {
      sparks.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 140,
        y: canvas.height * 0.48 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 6.5,
        vy: -Math.random() * 6.5 - 1.5,
        r: Math.random() * 3.5 + 1.5,
        color: colors[i % colors.length],
        life: 1
      });
    }

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      sparks.forEach(function (s) {
        if (s.life <= 0) return;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.08;
        s.life -= 0.011;
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    requestAnimationFrame(frame);
  }

  function initInteractions(nav, music) {
    function on(id, fn) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    }

    var intro = document.getElementById('chapter-00');
    on('beginJourneyBtn', function () {
      intro.classList.add('is-entering');
      setTimeout(function () {
        nav.goToScene(1);
        setTimeout(function () { intro.classList.remove('is-entering'); }, 600);
      }, 420);
    });

    // Tune starts here and keeps playing through every scene after it
    on('playBirthdayTuneBtn', function () {
      if (music) music.playBirthdayTune();
      nav.goToScene(2);
    });

    var hbd = document.getElementById('chapter-02');
    var status = document.getElementById('wishStatus');
    on('makeWishBtn', function () {
      hbd.classList.add('is-wished');
      if (status) status.textContent = 'May every quiet hope you carry find its way to you this year.';
      launchRomanticSparkles();
    });

    var box = document.getElementById('envelopeBox');
    var seal = document.getElementById('openLetterBtn');
    on('openLetterBtn', function () {
      box.classList.add('is-opened');
      seal.style.display = 'none';
    });

    // Revisit the journey: music stops, back to the start
    on('replayJourneyBtn', function () {
      if (music) music.stopMusic(true);
      nav.goToScene(0);
    });

    // Closing the last note: music fades out
    var surpriseBtn = document.getElementById('finalSurpriseBtn');
    var note = document.getElementById('surpriseNote');
    on('finalSurpriseBtn', function () {
      var visible = note.classList.toggle('is-visible');
      surpriseBtn.textContent = visible ? 'Close The Note' : 'One Last Note ✨';
      if (visible) launchRomanticSparkles();
      else if (music) music.stopMusic(false);
    });
  }

  global.YvonneStory = global.YvonneStory || {};
  global.YvonneStory.initInteractions = initInteractions;
})(window);

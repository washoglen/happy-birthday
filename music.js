/* ==========================================================================
   music.js — Continuous Birthday Tune (Triggered on Page 2, Stops After Finale)
   ========================================================================== */
(function (global) {
  'use strict';

  function initMusic() {
    var audioEl = document.getElementById('bgMusicAudio');
    var isPlaying = false;
    var useFallbackSynth = false;
    var audioCtx = null;
    var synthTimer = null;
    var fadeTimer = null;
    var hbdIndex = 0;

    // Warm "Happy Birthday" melody in F major (freq Hz, duration beats)
    var hbdMelody = [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [349.23, 1.0], [329.63, 2.0],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [392.00, 1.0], [349.23, 2.0],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1.0], [440.00, 1.0], [349.23, 1.0], [329.63, 1.0], [293.66, 1.5],
      [466.16, 0.75], [466.16, 0.25], [440.00, 1.0], [349.23, 1.0], [392.00, 1.0], [349.23, 2.4]
    ];

    if (audioEl) {
      audioEl.addEventListener('error', function () {
        useFallbackSynth = true;
      });
    } else {
      useFallbackSynth = true;
    }

    function scheduleNextHbdNote() {
      if (!audioCtx || !isPlaying) return;
      var item = hbdMelody[hbdIndex % hbdMelody.length];
      var freq = item[0];
      var beats = item[1];
      var stepMs = beats * 520;

      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs / 1000) * 0.92);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (stepMs / 1000));

      hbdIndex += 1;
      synthTimer = setTimeout(scheduleNextHbdNote, stepMs);
    }

    function startFallback() {
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (synthTimer) clearTimeout(synthTimer);
      hbdIndex = 0;
      scheduleNextHbdNote();
    }

    function playBirthdayTune() {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
      if (isPlaying) return;
      isPlaying = true;

      if (!useFallbackSynth && audioEl && audioEl.getAttribute('src')) {
        audioEl.volume = 0.45;
        audioEl.currentTime = 0;
        audioEl.loop = true;
        var p = audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            useFallbackSynth = true;
            startFallback();
          });
        }
      } else {
        startFallback();
      }
    }

    function stopMusic(immediate) {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
      if (synthTimer) {
        clearTimeout(synthTimer);
        synthTimer = null;
      }
      if (!isPlaying) return;

      if (!immediate && !useFallbackSynth && audioEl && !audioEl.paused) {
        fadeTimer = setInterval(function () {
          if (audioEl.volume > 0.05) {
            audioEl.volume = Math.max(0, audioEl.volume - 0.05);
          } else {
            clearInterval(fadeTimer);
            fadeTimer = null;
            audioEl.pause();
            audioEl.currentTime = 0;
            audioEl.volume = 0.45;
            isPlaying = false;
            hbdIndex = 0;
          }
        }, 100);
      } else {
        if (audioEl && !audioEl.paused) {
          audioEl.pause();
          audioEl.currentTime = 0;
        }
        isPlaying = false;
        hbdIndex = 0;
      }
    }

    return {
      playBirthdayTune: playBirthdayTune,
      stopMusic: stopMusic
    };
  }

  global.YvonneStory = global.YvonneStory || {};
  global.YvonneStory.initMusic = initMusic;
})(window);

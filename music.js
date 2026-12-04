// Background music: "castle [130]", an original track made for this site (music/castle_130.mp3).
// Browsers don't let a page start sound by itself, so it tries straight away and,
// if that's blocked, starts on the visitor's first click, tap or key press.
// The little button in the corner turns it on and off. To use a different song, swap the file below.

(function () {
  var audio = new Audio('music/castle_130.mp3');
  audio.loop = true;
  audio.volume = 0.6;
  audio.preload = 'auto';

  var btn = document.getElementById('music-btn');
  var icon = document.getElementById('music-icon');
  var label = document.getElementById('music-label');
  var hint = document.getElementById('music-hint');
  var turnedOff = false;

  function show() {
    var on = !audio.paused;
    icon.src = on ? 'images/speaker_on.gif' : 'images/speaker_off.gif';
    label.textContent = on ? 'Music on' : 'Music off';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    hint.style.display = (on || turnedOff) ? 'none' : '';
  }

  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { /* blocked until the visitor interacts */ });
  }

  audio.addEventListener('play', show);
  audio.addEventListener('pause', show);

  btn.addEventListener('click', function () {
    if (audio.paused) { turnedOff = false; play(); }
    else { turnedOff = true; audio.pause(); }
  });

  function firstTouch(e) {
    if (btn.contains(e.target)) return;
    if (audio.paused && !turnedOff) play();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, firstTouch, true);
  });

  show();
  play();
})();

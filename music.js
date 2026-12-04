// Background music: "castle [130]", an original track made for this site (music/castle_130.mp3).
// It's played through the Web Audio API so the loop is sample-exact and never has a gap.
// Browsers don't let a page start sound by itself, so it tries straight away and,
// if that's blocked, starts on the visitor's first click, tap or key press.
// The little button in the corner turns it on and off.

(function () {
  var FILE = 'music/castle_130.mp3';
  var LOOP_SECONDS = 2605292 / 44100;   // exact loop length of the track (32 bars at 130 BPM)
  var MP3_DELAY = 1105 / 44100;         // silence the MP3 encoder adds at the start, if the browser doesn't trim it
  var VOLUME = 0.6;

  var btn = document.getElementById('music-btn');
  var icon = document.getElementById('music-icon');
  var label = document.getElementById('music-label');
  var hint = document.getElementById('music-hint');

  var on = false, turnedOff = false, started = false;
  var ctx = null, buffer = null, gain = null, fallback = null;

  function show() {
    icon.src = on ? 'images/speaker_on.gif' : 'images/speaker_off.gif';
    label.textContent = on ? 'Music on' : 'Music off';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    hint.style.display = (on || turnedOff) ? 'none' : '';
  }

  // ---- Web Audio: decode once, loop the exact span forever
  var AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    try { ctx = new AC({ sampleRate: 44100 }); } catch (e) { ctx = new AC(); }
    gain = ctx.createGain();
    gain.gain.value = VOLUME;
    gain.connect(ctx.destination);
    ctx.onstatechange = function () { on = started && ctx.state === 'running'; show(); };
    fetch(FILE)
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (data) {
        return new Promise(function (ok, fail) { ctx.decodeAudioData(data, ok, fail); });
      })
      .then(function (b) { buffer = b; if (!turnedOff) play(); })
      .catch(useFallback);
  } else {
    useFallback();
  }

  function startSource() {
    // Some browsers trim the MP3's leading silence and some don't: work out which from the length.
    var offset = (buffer.duration - LOOP_SECONDS) > MP3_DELAY - 0.001 ? MP3_DELAY : 0;
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = offset;
    src.loopEnd = offset + LOOP_SECONDS;
    src.connect(gain);
    src.start(0, offset);
    started = true;
  }

  // ---- Plain <audio> fallback for very old browsers (may have a tiny gap at the loop)
  function useFallback() {
    if (fallback) return;
    ctx = null;
    fallback = new Audio(FILE);
    fallback.loop = true;
    fallback.volume = VOLUME;
    fallback.addEventListener('play', function () { on = true; show(); });
    fallback.addEventListener('pause', function () { on = false; show(); });
    if (!turnedOff) play();
  }

  function play() {
    turnedOff = false;
    if (fallback) {
      var p = fallback.play();
      if (p && p.catch) p.catch(function () {});
      return;
    }
    if (!ctx || !buffer) return;          // still loading: it starts when the file is ready
    if (!started) startSource();
    ctx.resume().catch(function () {});   // blocked until the visitor interacts
    on = started && ctx.state === 'running';
    show();
  }

  function stop() {
    turnedOff = true;
    if (fallback) fallback.pause();
    else if (ctx) ctx.suspend();
    on = false;
    show();
  }

  btn.addEventListener('click', function () { on ? stop() : play(); });

  function firstTouch(e) {
    if (btn.contains(e.target)) return;
    if (!on && !turnedOff) play();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, firstTouch, true);
  });

  show();
})();

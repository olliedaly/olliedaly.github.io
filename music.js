// Background music: 180db_ [130] by Aphex Twin, from the official "Aphex Twin - Topic" upload on YouTube.
// Browsers don't let a page start sound by itself, so the music tries to start straight away and,
// if the browser blocks that, starts on the visitor's first click, tap or key press.
// To change the song, swap VIDEO_ID for another YouTube video's id (the part after "v=").

(function () {
  var VIDEO_ID = '1ngW6XtOPCc';
  var win = document.getElementById('player-window');
  var toggle = document.getElementById('music-toggle');
  var closeBtn = document.getElementById('music-close');
  var hint = document.getElementById('music-hint');
  var player = null, ready = false, playing = false, wantPlay = false, stopped = false;

  function show() {
    toggle.textContent = playing ? '■ Stop music' : '▶ Play music';
    hint.style.display = (playing || stopped) ? 'none' : '';
  }

  function play() {
    stopped = false;
    if (!ready) { wantPlay = true; return; }
    player.unMute();
    player.setVolume(80);
    player.playVideo();
  }

  function stop() {
    stopped = true;
    wantPlay = false;
    if (ready) player.pauseVideo();
    playing = false;
    show();
  }

  // First interaction anywhere on the page starts the music, unless the visitor has stopped it.
  function firstTouch(e) {
    if (e.target.closest && e.target.closest('#player-window')) return;
    if (!playing && !stopped) play();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, firstTouch, true);
  });

  toggle.addEventListener('click', function () { playing ? stop() : play(); });
  closeBtn.addEventListener('click', function () { stop(); win.classList.add('closed'); });

  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('yt-player', {
      width: 200,
      height: 200,
      videoId: VIDEO_ID,
      playerVars: { autoplay: 1, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0 },
      events: {
        onReady: function () {
          ready = true;
          if (wantPlay) play();
        },
        onStateChange: function (e) {
          playing = (e.data === YT.PlayerState.PLAYING);
          show();
        }
      }
    });
  };

  var tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
  show();
})();

// small inline script to ensure autoplay and toggle play/pause
  (function () {
    const vid = document.getElementById('heroVideo');
    const btn = document.getElementById('heroPlayBtn');
    const icon = document.getElementById('heroPlayIcon');

    if (!vid || !btn) return;
    // ensure muted for autoplay on mobile
    vid.muted = true;
    vid.play().catch(() => { /* autoplay blocked, user can press button */ });

    btn.addEventListener('click', () => {
      if (vid.paused) {
        vid.play();
        // switch to pause icon
        icon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
      } else {
        vid.pause();
        // switch to play icon
        icon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      }
    });
  })();
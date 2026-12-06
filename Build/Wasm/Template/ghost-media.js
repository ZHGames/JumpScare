(() => {
  'use strict';
  const video = document.createElement('video');
  video.id = 'ghost-relief-video';
  video.src = 'relief.mp4';
  video.preload = 'metadata';
  video.loop = false;
  video.playsInline = true;
  video.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:black;z-index:30;display:none;pointer-events:none';
  document.body.append(video);
  const cover = document.createElement('div');
  cover.style.cssText = 'position:fixed;inset:0;background:white;z-index:31;display:none;opacity:1;pointer-events:none;transition:opacity 160ms linear';
  document.body.append(cover);
  const prompt = document.createElement('button');
  prompt.textContent = 'Click to play video with sound';
  prompt.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:32;display:none;padding:18px 26px;color:white;background:#222;border:1px solid #aaa;border-radius:8px';
  document.body.append(prompt);
  let state = 0;
  let generation = 0;
  let completed = false;
  function reveal(token) {
    if (token !== generation || state !== 1) return;
    // Keep the white screen over the video until a decoded frame is presented.
    requestAnimationFrame(() => {
      if (token === generation && state === 1) cover.style.opacity = '0';
    });
  }
  function play() {
    const token = generation;
    const result = video.play();
    if (result) result.then(() => {
      if (token !== generation || state !== 1) return;
      prompt.style.display = 'none';
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(() => reveal(token));
      else if (video.readyState >= 2) reveal(token);
      else video.addEventListener('loadeddata', () => reveal(token), { once: true });
      console.log('GHOST_VIDEO_PLAYING');
    }).catch(() => { if (token === generation && state === 1) prompt.style.display = 'block'; });
  }
  prompt.onclick = () => { play(); document.getElementById('canvas').focus(); };
  window.ghostSetVideoState = next => {
    if (completed && next !== 0) return;
    const previous = state;
    ++generation;
    state = next;
    console.log('GHOST_VIDEO_STATE ' + next);
    prompt.style.display = 'none';
    video.style.display = next === 1 ? 'block' : 'none';
    cover.style.display = next === 1 ? 'block' : 'none';
    cover.style.opacity = previous === 0 && next === 1 ? '1' : '0';
    if (next === 1) { if (previous === 0) video.currentTime = 0; play(); }
    else { video.pause(); if (next === 0 && video.readyState) video.currentTime = 0; }
  };
  video.addEventListener('ended', () => {
    if (completed || state !== 1 || !video.ended) return;
    completed = true;
    window.ghostSetVideoState(0);
    window.dispatchEvent(new CustomEvent('ue-exit', { detail: { code: 0 } }));
    // This end comes from HTML video, so the engine has not quit by itself.
    // Stop its workers/audio after showing the existing Play again card.
    if (typeof stopGame === 'function') stopGame();
    console.log('GHOST_VIDEO_COMPLETED');
  });
  video.addEventListener('error', () => console.error('GHOST_VIDEO_ERROR', video.error?.message));
  window.addEventListener('ue-exit', () => window.ghostSetVideoState(0));
  window.addEventListener('ue-error', () => window.ghostSetVideoState(0));
  if (window.ghostVideoState !== undefined) window.ghostSetVideoState(window.ghostVideoState);
})();

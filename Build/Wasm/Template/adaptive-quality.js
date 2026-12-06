// Public web performance policy. Runs in every player's browser, before the engine starts.
(() => {
  'use strict';
  const compat = window.ueCompat;
  if (!compat || !compat.startArgs || !compat.probe) return;
  const original = compat.startArgs.bind(compat);
  let pending;
  compat.startArgs = () => pending || (pending = (async () => {
    const args = await original();
    try {
      const query = new URLSearchParams(location.search);
      const explicit = query.has('sp') || /-Web(?:ScreenPercentage|QualityPreset)=/i.test(query.get('args') || '')
        || (Array.isArray(window.ueExtraArgs) ? window.ueExtraArgs : [window.ueExtraArgs || ''])
          .some(a => /-Web(?:ScreenPercentage|QualityPreset)=/i.test(a));
      if (explicit || query.get('harness') === '1') return args;
      const gpu = await compat.probe();
      if (!gpu || gpu.message || !gpu.adapter) return args;
      const info = gpu.adapter;
      const identity = [info.vendor, info.architecture, info.device, info.description].join('|');
      const key = 'tll.gpu-performance.v1.' + identity;
      let ms = 0;
      try {
        const previous = JSON.parse(localStorage.getItem(key));
        if (previous && Date.now() - previous.at < 86400000 && previous.ms > 0) ms = previous.ms;
      } catch (_) {}
      if (!ms && compat.gpuBench) {
        const bench = await compat.gpuBench();
        ms = bench && Number(bench.ms) || 0;
        if (ms > 0) {
          try { localStorage.setItem(key, JSON.stringify({ms, at: Date.now()})); } catch (_) {}
        }
      }
      // Calibrated against this game's corridor, not GPU vendor alone.
      // The canvas/UI stay 1280x720; only the 3D scene resolution and scalability change.
      let choice = null;
      if (ms >= 12) choice = {preset:'Low', screenPercentage:55, mode:'performance'};
      else if (ms >= 4 || (!ms && info.integrated === true)) choice = {preset:'Low', screenPercentage:70, mode:'balanced'};
      else if (ms >= 1.5) choice = {preset:'Medium', screenPercentage:85, mode:'balanced'};
      window.ueAdaptiveQuality = {gpu:identity, ms, ...(choice || {mode:'original', screenPercentage:100})};
      console.log('TLL_ADAPTIVE_QUALITY ' + JSON.stringify(window.ueAdaptiveQuality));
      if (!choice) return args;
      return ['-WebScreenPercentage=' + choice.screenPercentage, '-WebQualityPreset=' + choice.preset]
        .concat(args.filter(a => !/^-Web(?:ScreenPercentage|QualityPreset)=/i.test(a)));
    } catch (error) {
      console.warn('TLL_ADAPTIVE_QUALITY fallback: ' + error);
      return args;
    }
  })());
})();

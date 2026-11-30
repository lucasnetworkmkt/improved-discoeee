// The main AdLow pixel owns all conversion and page-block events.
(() => {
  const campaignKeys = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id',
    'tmt_campaign', 'tmt_adset', 'tmt_ad', 'fbclid'
  ];
  const source = new URLSearchParams(location.search);
  for (const link of document.querySelectorAll('a[data-tmt-checkout]')) {
    const url = new URL(link.href);
    for (const key of campaignKeys) {
      const value = source.get(key);
      // Forward attribution only, never form answers, personal data or unexpanded ad templates.
      if (!url.searchParams.has(key) && value && value.length <= 1024 &&
          !/[{}@]|\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(value)) {
        url.searchParams.set(key, value);
      }
    }
    link.href = url.href;
  }

  function configureAnalytics() {
    // No CMP is installed on this page. Honor the browser's Global Privacy Control.
    // If a CMP is added, pass its analytics choice here instead.
    window.TMTConversion?.setAnalytics(navigator.globalPrivacyControl !== true);
  }
  window.addEventListener('tmtconversionready', configureAnalytics, { once: true });
  if (window.TMTConversion) configureAnalytics();
})();

// Run before the async Adobe Tags library. The existing page-view rule owns the hit.
(function () {
  'use strict';
  if (window.emufuckaAIReferral) return;

  // Match complete hosts only. General search results do not identify AI answers.
  const hosts = new Map([
    ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'], ['chat.com', 'chatgpt'],
    ['perplexity.ai', 'perplexity'], ['labs.perplexity.ai', 'perplexity'],
    ['playground.perplexity.ai', 'perplexity'], ['claude.ai', 'claude'],
    ['gemini.google.com', 'gemini'], ['copilot.microsoft.com', 'copilot'],
    ['m365.cloud.microsoft', 'copilot'], ['chat.deepseek.com', 'deepseek'],
    ['duck.ai', 'duckai'], ['doubao.com', 'doubao'], ['grok.com', 'grok'],
    ['komo.ai', 'komo'], ['phind.com', 'phind'], ['poe.com', 'poe'],
    ['blackbox.ai', 'blackbox'], ['chat.mistral.ai', 'mistral'],
    ['meta.ai', 'metaai'], ['you.com', 'you']
  ]);

  let provider;
  const method = document.referrer ? 'referrer' : 'utm_source';
  if (document.referrer) {
    let url;
    try {
      url = new URL(document.referrer);
    } catch {
      return;
    }
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return;
    provider = hosts.get(url.hostname.replace(/^www\./, '').replace(/\.$/, ''));
  } else {
    const sources = new URLSearchParams(window.location.search).getAll('utm_source');
    if (sources.length !== 1) return;
    const source = sources[0].toLowerCase();
    provider = hosts.get(source);
    if (source === 'chatgpt' || source === 'perplexity') provider = source;
  }
  if (!provider) return;

  // Called from Adobe Analytics > Set Variables, before the existing s.t() action.
  // No raw URLs, queries, user IDs, cookies, additional beacons or tracker overrides.
  function setVariables(s) {
    if (!s || s.linkType) return;
    s.contextData = s.contextData || {};
    s.contextData['emufucka.ai.provider'] = provider;
    s.contextData['emufucka.ai.method'] = method;
  }

  window.emufuckaAIReferral = Object.freeze({ provider, method, setVariables });
  window.adobeDataLayer = window.adobeDataLayer || [];
  if (typeof window.adobeDataLayer.push !== 'function' || Object.isFrozen(window.adobeDataLayer)) return;
  window.adobeDataLayer.push({
    event: 'emufucka.aiReferral',
    emufucka: { ai: { provider, method } }
  });
})();

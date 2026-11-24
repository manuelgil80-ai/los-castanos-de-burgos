(() => {
  const switcher = document.querySelector('.language-link');
  if (!switcher) return;

  const storageKey = 'castanos.languageSuggestionHandled';
  function rememberChoice() {
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // The language links still work if browser storage is disabled.
    }
  }
  switcher.addEventListener('click', rememberChoice);

  const preferredLanguage = navigator.languages?.[0] || navigator.language;
  if (switcher.hreflang !== 'en' || !preferredLanguage || /^es(?:-|$)/i.test(preferredLanguage)) return;

  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch {
    // Offer the link even when browser storage is disabled.
  }

  const suggestion = document.createElement('div');
  suggestion.className = 'language-suggestion';
  suggestion.lang = 'en';

  const content = document.createElement('div');
  content.className = 'wrap';

  const link = document.createElement('a');
  link.href = switcher.href;
  link.hreflang = 'en';
  link.textContent = 'View this page in English';
  link.addEventListener('click', rememberChoice);

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', 'Dismiss language suggestion');
  dismiss.textContent = '×';
  dismiss.addEventListener('click', () => {
    rememberChoice();
    suggestion.remove();
    switcher.focus();
  });

  content.append(link, dismiss);
  suggestion.append(content);
  switcher.closest('header').after(suggestion);
})();

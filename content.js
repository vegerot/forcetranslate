// Remove all translate="no" attributes and notranslate classes from the page
(() => {
  let removedCount = 0;

  const translateNoElements = document.querySelectorAll('[translate="no"]');
  for (const element of translateNoElements) {
    element.removeAttribute('translate');
    ++removedCount;
  }

  const notranslateElements = document.querySelectorAll('.notranslate');
  for (const element of notranslateElements) {
    element.classList.remove('notranslate');
    ++removedCount;
  }

  // Optional: Log results to console
  console.log(`Force Translate: Removed ${removedCount} translation restrictions from the page.`);
  
  // Optional: Send a message to background that we're done (for the badge)
  chrome.runtime.sendMessage({ status: "success", count: removedCount });
})();

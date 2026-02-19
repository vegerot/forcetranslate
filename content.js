// Remove all translate="no" attributes and notranslate classes from the page
(() => {
  // Get all elements in the DOM
  const allElements = document.getElementsByTagName('*');
  let removedCount = 0;

  for (const element of allElements) {
    // Remove translate="no" attribute if present
    if (element.hasAttribute('translate') && element.getAttribute('translate') === 'no') {
      element.removeAttribute('translate');
      removedCount++;
    }

    // Remove notranslate class if present
    if (element.classList.contains('notranslate')) {
      element.classList.remove('notranslate');
      removedCount++;
    }
  }

  // Optional: Log results to console
  console.log(`Force Translate: Removed ${removedCount} translation restrictions from the page.`);
  
  // Optional: Send a message to background that we're done (for the badge)
  chrome.runtime.sendMessage({ status: "success", count: removedCount });
})();

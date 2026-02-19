browser.action.onClicked.addListener(async (tab) => {
  try {
    // Inject the content script into the active tab
    await browser.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    });

    // Show a success badge for 1.5 seconds
    await browser.action.setBadgeText({ tabId: tab.id, text: "✓" });
    await browser.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#4CAF50" });
    setTimeout(() => {
      browser.action.setBadgeText({ tabId: tab.id, text: "" });
    }, 1500);
  } catch (error) {
    console.error("Error running Force Translate:", error);
    // Show error badge
    await browser.action.setBadgeText({ tabId: tab.id, text: "✗" });
    await browser.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#F44336" });
    setTimeout(() => {
      browser.action.setBadgeText({ tabId: tab.id, text: "" });
    }, 1500);
  }
});

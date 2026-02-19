const webBrowser = typeof browser !== 'undefined' ? browser : chrome;
webBrowser.action.onClicked.addListener(async (tab) => {
  try {
    // Inject the content script into the active tab
    await webBrowser.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    });

    // Show a success badge for 1.5 seconds
    await webBrowser.action.setBadgeText({ tabId: tab.id, text: "✓" });
    await webBrowser.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#4CAF50" });
    setTimeout(() => {
      webBrowser.action.setBadgeText({ tabId: tab.id, text: "" });
    }, 1500);
  } catch (error) {
    console.error("Error running Force Translate:", error);
    // Show error badge
    await webBrowser.action.setBadgeText({ tabId: tab.id, text: "✗" });
    await webBrowser.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#F44336" });
    setTimeout(() => {
      webBrowser.action.setBadgeText({ tabId: tab.id, text: "" });
    }, 1500);
  }
});

//background.js - fallback navigation listener
chrome.webNavigation.onCommitted.addListener((details) => {
    if (details.url.includes("linkedin.com")) {
        chrome.scripting.executeScript({
            target: { tabId: details.tabId },
            files: ['content.js']
        }).catch((error) => {
            console.debug("linkedin-adblocker: skip reinject", error.message);
        });
    }
})
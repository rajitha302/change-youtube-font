// Shows an "OFF" badge on the toolbar icon while the extension is switched off.
function updateBadge(enabled) {
  chrome.action.setBadgeText({ text: enabled ? "" : "OFF" });
  chrome.action.setBadgeBackgroundColor({ color: "#606060" });
}

function refresh() {
  chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => updateBadge(enabled));
}

chrome.runtime.onInstalled.addListener(refresh);
chrome.runtime.onStartup.addListener(refresh);
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && "enabled" in changes) updateBadge(changes.enabled.newValue !== false);
});

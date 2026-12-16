const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled ? "On: titles use the original font" : "Off: YouTube's new font is back";
}

chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => render(enabled));

toggle.addEventListener("change", () => {
  render(toggle.checked);
  chrome.storage.sync.set({ enabled: toggle.checked });
});

// Chrome Web Store installs have an update_url; the store ID is the extension ID.
// Until the extension is published (or when loaded unpacked), link to GitHub instead.
if (chrome.runtime.getManifest().update_url) {
  document.getElementById("rate").href =
    `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`;
}

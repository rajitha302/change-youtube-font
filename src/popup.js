const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled ? "On: titles use Roboto" : "Off: YouTube's new font is back";
}

chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => render(enabled));

toggle.addEventListener("change", () => {
  render(toggle.checked);
  chrome.storage.sync.set({ enabled: toggle.checked });
});

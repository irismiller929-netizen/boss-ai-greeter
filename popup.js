chrome.storage.local.get(["apiKey", "backgroundInfo", "provider"], (data) => {
  if (data.apiKey) document.getElementById("apiKey").value = data.apiKey;
  if (data.backgroundInfo) document.getElementById("backgroundInfo").value = data.backgroundInfo;
  if (data.provider) document.getElementById("provider").value = data.provider;
});

document.getElementById("save").onclick = () => {
  chrome.storage.local.set({
    apiKey: document.getElementById("apiKey").value.trim(),
    backgroundInfo: document.getElementById("backgroundInfo").value.trim(),
    provider: document.getElementById("provider").value
  }, () => {
    document.getElementById("status").textContent = "已保存";
  });
};
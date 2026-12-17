function getJD() {
  const candidates = document.querySelectorAll(
    ".job-detail, .job-sec-text, .detail-content, [class*='job-detail']"
  );
  let text = "";
  candidates.forEach(el => (text += el.innerText + "\n"));
  if (!text.trim()) text = document.body.innerText.slice(0, 3000);
  return text.trim();
}

function injectButton() {
  if (document.getElementById("boss-ai-btn")) return;
  const btn = document.createElement("button");
  btn.id = "boss-ai-btn";
  btn.textContent = "AI 打招呼";
  Object.assign(btn.style, {
    position: "fixed", right: "24px", bottom: "80px", zIndex: 99999,
    padding: "10px 16px", borderRadius: "8px", border: "none",
    background: "#00a6a7", color: "#fff", cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,.2)"
  });
  btn.onclick = () => {
    btn.textContent = "生成中...";
    chrome.runtime.sendMessage({ type: "GENERATE", jd: getJD() }, (res) => {
      btn.textContent = "AI 打招呼";
      if (res?.error) return alert(res.error);
      const input = document.querySelector("textarea, [contenteditable='true']");
      if (input) {
        if (input.tagName === "TEXTAREA") {
          input.value = res.text;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        } else {
          input.innerText = res.text;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
      } else {
        prompt("复制话术：", res.text);
      }
    });
  };
  document.body.appendChild(btn);
}

injectButton();
setInterval(injectButton, 2000);
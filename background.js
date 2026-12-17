const PROVIDERS = {
  deepseek: {
    url: "https://api.deepseek.com/chat/completions",
    model: "deepseek-chat"
  },
  glm: {
    url: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
    model: "glm-4-flash"
  }
};

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== "GENERATE") return;

  chrome.storage.local.get(["apiKey", "backgroundInfo", "provider"], async (data) => {
    const { apiKey, backgroundInfo } = data;
    const provider = PROVIDERS[data.provider || "deepseek"];

    if (!apiKey || !backgroundInfo) {
      sendResponse({ error: "请先在扩展弹窗里填写 API Key 和个人背景" });
      return;
    }

    const systemPrompt = `你是 Boss 直聘求职开场白专家。请根据候选人背景和职位 JD，生成一段直接发给招聘方的打招呼话术。
【要求】
1. 控制在 80-120 字，3 句话左右，适合手机一屏读完。
2. 突出 1-2 个最匹配的经历，引用具体项目/技能，语气自然，不要空话，不要出现"贵公司"等套话。
3. 如果 JD 里明确写了某项技术/业务词，话术里必须自然出现对应关键词。
4. 语气真诚自然；禁止使用“贵公司”“非常期待”“希望能有机会”“祝公司蒸蒸日上”等套话。
5. 只输出话术正文，不要加标题、解释或“以下是打招呼语你是求职打招呼话术助手。
候选人背景：
${backgroundInfo}`;

    try {
      const res = await fetch(provider.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: provider.model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `职位 JD：\n${msg.jd}` }
          ],
          temperature: 0.7
        })
      });
      const json = await res.json();
      const text = json.choices?.[0]?.message?.content || "生成失败";
      sendResponse({ text });
    } catch (e) {
      sendResponse({ error: e.message });
    }
  });

  return true;
});
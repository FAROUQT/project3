async function sendToDeepSeek(userMessage) {
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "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" // ضع مفتاحك هنا
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        { role: "user", content: userMessage }
      ]
    })
  });

  const data = await response.json();
  console.log("رد الذكاء الاصطناعي:", data.choices[0].message.content);
}

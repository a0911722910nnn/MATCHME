// Optional adapter for a future authenticated backend. No API key belongs here.
// Not enabled in the local prototype. A live adapter must be configured,
// and the user must separately consent to every request containing personal data.
window.BuyRightAI = Object.freeze({
  endpoint: null,
  async advise({ endpoint, question, context, consent, signal }) {
    if (consent !== true) throw new Error('請先同意將所選資料傳送至 AI 服務');
    if (typeof question !== 'string' || !question.trim() || question.length > 2000) throw new Error('問題格式不正確');
    const url = new URL(endpoint);
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('須使用 HTTPS 後端');
    const response = await fetch(url.href, {
      method:'POST', headers:{'Content-Type':'application/json'},
      credentials:'include', signal,
      body:JSON.stringify({question,context})
    });
    if (!response.ok) throw new Error('AI 後端無法使用');
    const data=await response.json();
    if(typeof data.answer !== 'string') throw new Error('AI 回傳格式錯誤');
    return data.answer;
  }
});

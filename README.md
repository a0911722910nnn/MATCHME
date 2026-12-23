# 買對了｜智慧購物輔助網站

不只買得便宜，更要買得適合。

## 使用方式

原生 HTML、CSS、JavaScript，無須 npm 或帳號。從 dist/index.html 進入網站。
個人資料、色卡、衣物及回饋儲存在瀏覽器 localStorage；圖片採縮小後的 JPEG 本機儲存。資料不會在不同裝置間同步，清除瀏覽器資料會遺失。

首頁可載入示範資料，會先詢問是否覆蓋既有個人檔案、色卡及衣櫃；商品分析頁可載入示範商品。所有分析數據由已輸入的資料及規則推導，不假裝是 AI 判斷。

## GitHub Pages 部署

1. 解壓縮 GitHub 版本，建立 GitHub Repository（例如 buy-right）。
2. 上傳 zip 解壓後的全部檔案到 main 分支根目錄（index.html 必須位於根目錄，保留 images 資料夾）。
3. Commit changes。
4. 進入 Settings > Pages，在 Build and deployment 的 Source 選擇 Deploy from a branch。
5. 選擇 main 及 /(root)，點 Save。
6. 等 GitHub 顯示部署網址，開啟網站，檢查圖片、表單及所有功能。網址通常為 https://使用者名稱.github.io/buy-right/。
7. 注意：GitHub Pages 為公開託管；請勿把個人資料、API Key 或帳密放進 repository。

官方說明：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Gemini API 後續串接（目前尚未啟用）

ai-client.js 是未啟用的前端介接範本，不包含金鑰，不會自動傳送任何資料。本版本未將該檔載入網站。未來可加入 UI 的同意選項、後端設定，再由按鈕明確呼叫它。

架構：GitHub Pages 前端 → HTTPS 受保護的後端（Firebase Cloud Functions 或其他服務）→ Gemini API。
後端自行負責驗證使用者、授權、限制請求頻率與大小、限制允許來源 CORS、CSRF 防護、錯誤處理、資料最小化、請求超時、成本限額及伺服器端金鑰。切勿在前端、公開 repository、localStorage 中放入 API 金鑰。
後端介面建議：
POST /api/advice，JSON { question: string, context: object }
回應 JSON { answer: string }，由前端以 textContent 顯示，禁止任意 HTML。
context 只包含使用者本次明確同意傳送的最少資訊，不預設附帶完整個人檔案、照片或衣櫃。
上傳照片辨識或虛擬試穿需獨立的 API、安全保護、同意流程及適用性測試。
若後端未設定或故障，保留規則式分析，並明確標示狀態。
不應讓公開未驗證的代理服務任意呼叫付費 AI。

## 已實作
個人建檔、色彩偏好測驗、衣櫃新增／編輯／刪除／搜尋、商品資料及規則比對、使用成本比較、購物決策、評價關鍵字分類、購物顧問規則式問答、照片本機比較、回饋 CSV。
尚未實作：真正的 AI 照片辨識、專業個人色彩診斷、AI 試穿、外部商品網址自動擷取、雲端會員與資料同步。

## 色彩測驗更新
八道視覺色票比較題；答案不足或分數相同時不強制歸類，可重新測驗或自行選擇色卡。此為偏好測驗，非專業診斷。

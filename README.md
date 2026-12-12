# 個人簡歷網站｜Portfolio

以原生 HTML、CSS、JavaScript 製作的繁體中文單頁簡歷網站。支援手機版、平滑錨點捲動、卡片 hover 與技能進度條動畫，可直接部署到 GitHub Pages。

## 開始使用

直接用瀏覽器開啟 `index.html`。將頁面中的「你的名字」、`your.email@example.com`、`your-username`、示意經歷和作品換成真實資料，再把照片示意框替換成自己的圖片。技能百分比只是展示樣式，請按實際程度修改。

## 網站內容

- 個人介紹、Email 與 GitHub 連結
- 技能進度條（A/B 實驗採用的 A 版）
- 國中、高中、大學三段時間軸
- 三件作品卡片與角色分工
- 600px 以下單欄響應式版面、平滑捲動與 hover 動畫

## Git 驗收紀錄

- 已有 5 筆有意義的初始 commit；另有 Skills A 分支 PR 合併紀錄。
- 功能分支與 Pull Request：A 進度條版 [PR #1](https://github.com/john04111820/resume-portfolio/pull/1) 已合併回 main。
- revert 練習：本機 clone 執行 `git revert` 回復暫時的技能條顏色調整；GitHub main 也保留對應的實驗與 Revert commit。Revert commit：`43bd44c`，實驗 commit：`e29dc64`。
- A/B 版本：A 進度條版採用並合併；B 標籤雲版 [PR #2](https://github.com/john04111820/resume-portfolio/pull/2) 保留未合併作為比較紀錄。
- GitHub Pages：已設定由 main 分支根目錄部署。公開網址：[網站預覽](https://john04111820.github.io/resume-portfolio/)。

### A/B 版本實驗說明

採用 A 進度條版，因為讀者能快速比較技能熟悉程度，且有明確的進度指示。B 標籤雲版更適合呈現具體技能關鍵字，但較難傳達熟悉程度，因此保留 PR #2 作為未採用版本。

### Revert 說明

我在這次作業中使用 git revert 回復技能進度條的暫時配色調整，原因是這個顏色變更沒有改善整體層級，保留原配色更一致。實驗 commit 是 `e29dc64`，revert commit 是 `43bd44c`。
## GitHub Pages

在 GitHub repo 的 **Settings → Pages → Build and deployment** 選擇 **Deploy from a branch**，來源選 `main` 與 `/(root)`，儲存並等待部署完成。Pages 網址通常是 `https://<帳號>.github.io/<repo>/`；請以 Pages 設定頁顯示的網址為準。

## 學習心得草稿（請依實際操作修改，約 150–300 字）

這次我用 Git 的 commit 記錄每個階段的改動，也練習在功能分支上開發，再透過 Pull Request 檢視差異並合併。操作 revert 讓我理解，回復錯誤版本時可以新增一筆反向提交，保留原本的歷史脈絡。我使用 ChatGPT 協助整理 HTML 區塊、調整 CSS 響應式版面，並參考建議加入平滑捲動；過程中仍需逐段閱讀程式，確認選擇器、斷點和互動符合自己的需求。製作簡歷時，我也發現作品不只要展示結果，還要交代自己的角色與過程。接下來我會換上真實經歷與作品，補充圖片和成果連結，並持續調整手機版的閱讀節奏與色彩對比。

> 此段為可修改的心得草稿，不代表已完成尚未執行的 GitHub 操作；提交前請改成你的實際經驗。


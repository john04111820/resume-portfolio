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

下列操作必須在你的 GitHub repo 實際完成後，才可勾選為已完成；README 不會把尚未發生的操作寫成既成事實。

- [ ] 至少三次有意義的 commit。
- [ ] 建立功能分支並推送，建立描述清楚的 Pull Request，再合併回 `main`。
- [ ] 用 `git revert <commit>` 回復一個 commit，保留 revert commit，不使用 reset。
- [ ] 為 Skills 建立 A 進度條版與 B 標籤雲版兩個分支，分別建立 PR；只合併一版，另一版保留未合併或關閉。
- [ ] 用 `main` 啟用 GitHub Pages 並確認公開網址可開啟。

### Revert 說明（完成操作後填寫）

我在這次作業中使用 git revert 回復某個 commit，原因是＿＿＿＿。被回復的 commit 為＿＿＿＿，revert commit 為＿＿＿＿。

### A/B 版本實驗（實際操作後填寫）

- A 進度條版 PR：＿＿＿＿；B 標籤雲版 PR：＿＿＿＿。
- 採用＿＿版，原因是＿＿＿＿；未採用的＿＿版保留／關閉，原因是＿＿＿＿。

## GitHub Pages

在 GitHub repo 的 **Settings → Pages → Build and deployment** 選擇 **Deploy from a branch**，來源選 `main` 與 `/(root)`，儲存並等待部署完成。Pages 網址通常是 `https://<帳號>.github.io/<repo>/`；請以 Pages 設定頁顯示的網址為準。

## 學習心得草稿（請依實際操作修改，約 150–300 字）

這次我用 Git 的 commit 記錄每個階段的改動，也練習在功能分支上開發，再透過 Pull Request 檢視差異並合併。操作 revert 讓我理解，回復錯誤版本時可以新增一筆反向提交，保留原本的歷史脈絡。我使用 ChatGPT 協助整理 HTML 區塊、調整 CSS 響應式版面，並參考建議加入平滑捲動；過程中仍需逐段閱讀程式，確認選擇器、斷點和互動符合自己的需求。製作簡歷時，我也發現作品不只要展示結果，還要交代自己的角色與過程。接下來我會換上真實經歷與作品，補充圖片和成果連結，並持續調整手機版的閱讀節奏與色彩對比。

> 此段為可修改的心得草稿，不代表已完成尚未執行的 GitHub 操作；提交前請改成你的實際經驗。


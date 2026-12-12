# 個人簡歷網站｜Portfolio

以原生 HTML、CSS、JavaScript 製作的繁體中文單頁簡歷網站。支援手機版、平滑錨點捲動、卡片 hover 與技能進度條動畫，可直接部署到 GitHub Pages。

## 開始使用

直接用瀏覽器開啟 `index.html`。個人資料、經歷與作品已更新；首頁使用 Unsplash 貓咪照片並附圖片來源。

## 網站內容

- 個人介紹、Email 與 GitHub 連結
- Java、Python／NumPy、AI 整合、Flask／SQLite 技能進度條（A/B 實驗的 A 版）
- 高一至高二社團總務，以及大三專題與實習經歷
- 三件作品卡片，直接連結原始 PDF 檔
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

本專案已由 GitHub Pages 的 **main** 分支根目錄部署。公開網址：[https://john04111820.github.io/resume-portfolio/](https://john04111820.github.io/resume-portfolio/)。

## 學習心得

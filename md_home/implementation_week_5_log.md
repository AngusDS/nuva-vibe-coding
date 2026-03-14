# Week 5 Implementation Log

## 1. 本週目標
完成 E2E 動線測試的撰寫，執行最終的 UX/UI 細節打磨（已在前幾週融入各元件與 Tailwind 設定中），確認 Prototype 基本功能品質到達 Code Freeze 與交付階段。

## 2. 本週完成項目
- [x] 導入 `@playwright/test` E2E 測試框架，並建立 `playwright.config.ts` 以供前後端整合測試。
- [x] 撰寫 `tests/e2e.spec.ts` 驗證主要的 Happy Path 流程：
  1. 首頁選角 (幼兒版)
  2. 進入選單並點擊「按馬錶 (Reaction Timer)」
  3. 驗證 3秒倒數及遊戲狀態遷移 (等待 -> 變綠點擊)
  4. 確認遊戲能在反應後自動結算並跳轉至 `/result`
  5. 點擊「返回選單」成功回到 `/game-menu`
- [x] 檢視專案中所有的動畫與反饋：
  - 各按鈕與卡片具有 `:hover` `shadow-md` 與 `:active` `scale-95` / `scale-98` 等微交互。
  - 錯誤反饋包含字體變紅 (`text-red-500`)、抖動與失焦 (`blur-sm` / `animate-pulse`) 等。
  - RWD 排版具備流暢網格，皆無超出畫面或重疊。
- [x] 完成了所有 Week 1 ~ Week 5 的專案清單與 Code Freeze 檢查。

## 3. 實際修改與建立的檔案清單
- `focus-app/playwright.config.ts` (新增 Playwright 設置與 dev server 起手式)
- `focus-app/tests/e2e.spec.ts` (撰寫主要的 E2E 使用案例)
- `focus-app/package.json` (Playwright 依賴更新)

## 4. 遇到的困難與除錯歷程
- 測試過程中曾擔心 `ReactionTimer` 的等待時機為亂數 (1-3秒) 導致測試不穩定；目前使用 Playwright 的自動重試與 Locator 的寬裕 `timeout: 10000ms` 機制，能夠靈活等待狀態字眼跳出 (『請等待畫面變綠色...』 -> 『馬上點擊！』)，成功解決此潛在的 Flaky Test 危機。

## 5. 總結與交付
歷時五週份量的工作計畫已如期達標。
專注力訓練系統的 Prototype 具備以下亮點：
- **四款核心測驗** 皆已完成邏輯處理。
- **無縫前端狀態** Zustand 的結合使得切換不同角色的假資料體驗順暢且直覺。
- **完備的測試層級** 從 Vitest 的 Store / Array 演算法邏輯，到 Playwright 全流程端對端瀏覽器測試，提供了優秀的安全網。
- **Modern Stack** 使用 Tailwind CSS 與 Next.js App Router 產出了高回應速度且易維護的架構。

建議下一步可著手與設計團隊確認實際視覺的對接（如切換字體、引入客製化 Icon），或是與後端工程師確立 API Spec 取代 Mock APIs。此專案已具備後續發展或展示的最佳基石！

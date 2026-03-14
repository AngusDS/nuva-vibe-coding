# Week 3 Implementation Log

## 1. 本週目標
實作清單上的另外兩款遊戲：`Schulte Table`（舒爾特方格）與 `Stroop Test`（斯特魯普測驗），這兩款遊戲都是測驗反應力與干擾抵抗能力的核心組成，並將它們整合進現有的 `play` 流程內。

## 2. 本週完成項目
- [x] 建立 `SchulteTable` 打亂演算法，確保其嚴格輸出 1-25 隨機不重複的陣列 (Fisher-Yates shuffle)。
- [x] 撰寫 Unit Tests （Vitest / JSDOM）驗證包含打亂機率、數量正確性的演算法。
- [x] 實作 `components/games/SchulteTable.tsx`，包含 5x5 Grid 介面與點擊狀態（正確變暗防呆、錯誤閃爍提示紅框）。
- [x] 實作 `components/games/StroopTest.tsx`，每局隨機挑選 10 題文字意義與字體顏色不符的題目，讓玩家正確判斷『顏色』。
- [x] 修正 Next 16 靜態 Prerender 檢查，於 `app/play/page.tsx` 正確包覆 `<Suspense>` 以處理 `useSearchParams` 呼叫。
- [x] 修正 StroopTest 內 Component 初始化 `generateRound()` 與 `useEffect` 的依賴與載入時機，通過所有 Lint。
- [x] 成功通過 `npm run lint`, `npx vitest run`, `npm run build`。

## 3. 實際修改與建立的檔案清單
- `focus-app/lib/game-logic.ts` (新建立，共用演算法邏輯放置區)
- `focus-app/tests/game-logic.test.ts` (增加演算法正確性測試)
- `focus-app/components/games/SchulteTable.tsx`
- `focus-app/components/games/StroopTest.tsx`
- `focus-app/app/play/page.tsx` (整合路徑路由至兩款新遊戲)

## 4. 遇到的困難與除錯歷程
這週我們遇到了兩個較為顯著的編譯環境挑戰：
- **StroopTest 迴圈渲染問題**：因一開始將字詞與色彩打亂邏輯置於元件主體，導致 React Hooks 的 deps 分析器拋出警告；後來重構並將狀態打平，確保第一時間載入不拋錯。
- **Search Params Prerender Error**：在切換至 Week 3 時，發現 `npm run build` 會因為 `useSearchParams()` 而在靜態預渲染階段報錯，解法是符合官方 Next.js 14/15/16 規則，加包 `<Suspense>` Boundary 給客戶端元件的 Play wrapper。

## 5. 目前已知問題 / 下週處理事項
目前尚存一款遊戲 `Pattern Recall` 尚未完成。由於 StroopTest 回傳的最終分數為「正確率」作為基準（例如 90 分、100 分），而其餘遊戲皆是以毫秒 (ms) 計分，雖然歷史紀錄端可支援單位顯示混用，但若未來要提供「總分制排行榜」，需留意此差異。目前因符合 Demo Requirement，無需進行進一步單位換算。

## 6. 建議下一個 agent 接手時先看什麼
- `focus-app/app/play/page.tsx`，此處將實作最後一款遊戲；後續若要支援 Debounce 或元件卸載清除狀態，也可以此為主。

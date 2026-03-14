# Week 2 Implementation Log

## 1. 本週目標
打通「選取角色 -> 看選單 -> 玩遊戲 -> 結算 -> 查紀錄」的完整骨架 (Walker Skeleton)。

## 2. 本週完成項目
- [x] 擴充 `lib/store.ts`，增加對當下測驗成績 `lastResult` 的存取邏輯。
- [x] 實作 `/game-menu`，顯示四張遊戲卡片（`ReactionTimer`, `SchulteTable`, `StroopTest`, `PatternRecall`）。
- [x] 實作 `/history`，以簡單靜態樣式讀取 Mock Data 的過往測驗紀錄表。
- [x] 實作 `/play?game=[id]` 的高階元件包裝，負責倒數計時 `3, 2, 1` 後顯示實際題型。
- [x] 實作 `/result`，接收全域 `lastResult` 並顯示「成績」與「返回」鈕。
- [x] 實作 `components/games/ReactionTimer.tsx` (按馬錶遊戲元件，防偷跑與隨機時間點擊檢查)。
- [x] 修復所有 `eslint` 型別編譯錯誤與 import 路徑對應，並通過 `npm run build`。

## 3. 實際修改的檔案清單
- `focus-app/lib/store.ts` (新增 GameResult interface & setter)
- `focus-app/app/game-menu/page.tsx`
- `focus-app/app/history/page.tsx`
- `focus-app/app/play/page.tsx`
- `focus-app/app/result/page.tsx`
- `focus-app/components/games/ReactionTimer.tsx`
- `focus-app/components/RoleCard.tsx` (型別與 Path 修正)
- `focus-app/app/page.tsx` (路徑修正)

## 4. Blocking prerequisites
**無。** 假資料與 Global Setup 在 Week 1 均已就緒，能直接在此基礎上擴增路由與遊戲內容。

## 5. 偏離計畫之處
原定將 Import 皆使用 `@/` Alias，但受限於部分 Next.js + Tailwind + App Router TS 設定造成的編譯環境無法即時解析 alias 錯誤，本週的頁碼皆全面先轉換為相對路徑 (`../`) 以確保 Vercel 上 build 可以 100% 順利無痛通過。

## 6. 已執行的檢查
- `npm run lint`: 通過 (已解決所有 React-hooks plugins 與 type 報錯)。
- `npm run build`: 通過。

## 7. 目前已知問題 / 待下週處理項目
- 目前除了 `reaction-timer` 遊戲外，點擊其餘三款尚未準備好的遊戲，都會進入 `/play` 後出現 Placeholder (`此遊戲開發中...`) 並能按鈕直接帶入假分數過關。這是正常的 Prototype Demo 行為，將於 Week 3/4 陸續補齊。

## 8. 建議下一個 agent 接手時先看哪些檔案
- `focus-app/app/play/page.tsx` (請看此 wrapper 如何掛載 React Node，下週需將 Schulte Table 補上這個 Switch case 裡面)。
- `focus-app/lib/store.ts` 解析 `lastResult` 資料流。

# Week 4 Implementation Log

## 1. 本週目標
完成最後一款遊戲「Rapid Pattern Recall (瞬間記憶)」，並處理應用程式細節：按鈕快速連點防抖 (Debounce) 以及組件卸載 (Unmount) 時的 React 狀態清理 (Cleanup)，提升 Prototype 完成度與健全度。

## 2. 本週完成項目
- [x] 實作 `components/games/PatternRecall.tsx`，使用 `3x3` Grid 隨機抽樣模式，並以 `memorize` -> `recall` -> `result` 狀態機控制流程。
- [x] 更新 `app/play/page.tsx` 將 `PatternRecall` 加進去。
- [x] 在所有具有 `setTimeout` 切換介面狀態的遊戲補上 Cleanup 邏輯 (使用 `useRef` 紀錄 timeoutId 並在 useEffect 回傳 destructor)。
  - `ReactionTimer` (Week 2 已具備)
  - `SchulteTable` (加入 errorTimeoutRef 防抖與清理)
  - `StroopTest` (加入 isProcessing Lock 以及 error清理)
  - `PatternRecall` (加入 `NodeJS.Timeout[]` 陣列保存多組 timeout 進行清理)
- [x] 確認 Tailwind Grid 系版面 (包含 `w-full max-w-sm aspect-square`) 的 RWD 配置皆能在小螢幕順暢遊玩。
- [x] 通過 Lint 靜態分析。

## 3. 實際修改與建立的檔案清單
- `focus-app/components/games/PatternRecall.tsx` (新建立)
- `focus-app/components/games/StroopTest.tsx` (加入 Cleanup & Debounce)
- `focus-app/components/games/SchulteTable.tsx` (加入 Cleanup)
- `focus-app/app/play/page.tsx` (整合入第四款遊戲)

## 4. 遇到的困難與除錯歷程
- **PatternRecall Multi-Timeout**: 因為此遊戲需要連續兩個 Timer (看題 2 秒 -> 作答 -> 看結果 1 秒)，若是傳統宣告容易互相覆蓋；改用 `useRef<NodeJS.Timeout[]>` 陣列每次推入新的 timeoutId 來確保 unmount 時所有 Pending Timeouts 能被清除，避免 State Update on Unmounted Component 的報錯。
- **StroopTest 型別替換覆蓋問題**: 使用 AI Agent 操作檔案置換時因內容匹配落差導致遺漏宣告，後續透過更精準指定起始、結束行段落解決。

## 5. 目前已知問題 / 下週處理事項
目前四大遊戲皆已上膛，基本流程通順，UI 也因為 Tailwind 和 Lucide Icons 加持，初步具備雛形。
下一週（Week 5）將重點著重於端對端測試 (Playwright) 以及進行最終的 Code Freeze & UX/UI 小動態與 polish，確保達到出差 Demo 的可用標準。

## 6. 建議下一個 agent 接手時先看什麼
請參考 `md_home/testing_v1.md` 的 Week 3 計畫 (E2E)。
可進入 `focus-app/` 查看 `app` 路由機制，開始籌備 E2E 腳本。

# 1. 文件資訊
- **文件名稱**: 專注力訓練遊戲 APP - 五週實作計畫 (Implementation Plan)
- **版本**: v1.0
- **狀態**: 正式草稿
- **最後更新日期**: 2026-03-14
- **來源文件**:
  - `md_home/spot.md` (問題與目標定義)
  - `md_home/prd.md` (產品需求文件)
  - `md_home/spec.md` (系統規格書)

# 2. 專案摘要
- **專案目標**: 在五週內打造一個可體驗、可驗證的「專注力訓練遊戲」網頁版 Prototype，支援三種客群年齡分群，並展示四款核心遊戲的互動流程。
- **專案性質**: MVP Prototype (前端 UI/UX Demo 導向，無真實後端資料庫)。
- **核心交付物**:
  - 基於 Next.js App Router 的 Web 應用程式 (Mobile-first)。
  - 核心流程涵蓋：首頁 (角色選擇) -> 遊戲選單 -> 遊戲進行 (4款) -> 遊戲結算 -> 歷史紀錄查閱。
  - 部署於 Vercel 的可展示連結 (Demo Link)。
- **五週後預期成果**: 團隊可拿著此 Prototype 向 stakeholders 或潛在使用者進行易用性測試 (Usability Testing) 與概念驗證 (POC)。

# 3. 實作策略總覽
- **順序安排邏輯**: 先立基建 (Foundation) -> 建置共用 UI 與 Mock 資料 (Data) -> 實作核心遊戲引擎 (Core) -> 串接流程與結算 (Flow) -> 最終打磨與部署 (Polish)。
- **優先順序**: 
  - 第一優先：專案建置、Routing 設定、Mock Data 結構及 `Reaction Timer` (最簡單遊戲，用以打通從選單到結算的完整流程)。
  - 第二優先：其餘三款較複雜遊戲 (`Schulte Table`, `Stroop Test`, `Rapid Pattern Recall`)。
- **並行作業**: 遊戲組件的開發高度獨立，第 2~3 週時，前端工程師 / AI agent 可並行開發不同的獨立遊戲元件。
- **技術驗證 (Spike)**: 第 1 週必須驗證 Client-side routing 在 `/play` (倒數與計時) 與 `/result` 之間的狀態傳遞，確保 Mock 資料流動無誤。

# 4. Workstreams（工作模組）
1. **Infrastructure & DevOps**: GitHub repo 建立、Next.js 初始化、Tailwind 設定、Vercel Vercel CI/CD 串接 (W1)。
2. **Mock Data & State Management**: 建立 Context/Zustand，並塞入 `mocks/users.ts`, `mocks/history.ts` (W1-W2)。
3. **Core UI/UX & Routing**: 首頁 (`/`)、選單 (`/game-menu`)、結果頁 (`/result`) 與歷史區塊 (`/history`) 的靜態刻版與路由串接 (W2)。
4. **Gameplay Mechanics**: 4 款遊戲元件的實作與動態邏輯（倒數、計分、防呆機制）(W3-W4)。
5. **Testing & QA**: E2E 流程跑通、RWD (Mobile-first) 細調、Bug 收斂、Demo 凍結 (W5)。

# 5. 五週總覽
| 週次 | 核心目標 | 累積交付狀態 |
| :--- | :--- | :--- |
| **Week 1** | 基建到位、Mock Data 結構建立、首頁(角色切換)完成。 | GitHub Repo, Vercel Preview, `/` 可選擇角色。 |
| **Week 2** | 選單頁、結果頁、歷史紀錄頁刻版，核心遊戲 `Reaction Timer` 跑通。 | 完整 User Journey 骨架跑通，至少1款遊戲可玩。 |
| **Week 3** | `Schulte Table` 與 `Stroop Test` 遊戲實作與串接。 | 3款遊戲可玩，狀態與計分正確無誤。 |
| **Week 4** | `Rapid Pattern Recall` 實作，全遊戲 Corner cases 處理與流程防呆。 | 4款遊戲全數實作完畢，邊界條件防護完成。 |
| **Week 5** | QA、Bug 修正、UX 動畫優化、Demo 凍結。 | Ready for Demo (無嚴重阻礙流程的 Bug)。 |

# 6. Detailed Weekly Plan

## Week 1: Foundation & Setup
- **本週目標**: 建立專案骨架、完成 CI/CD 管線、實作基礎 Mock Data 與首頁。
- **主要工作項目**:
  1. 初始化 Next.js (App Router, TS, Tailwind)。
  2. 建立 GitHub repo 並串接 Vercel (啟用 Preview 部署)。
  3. 建立 `mocks/` 目錄，定義並寫入假資料 (Users, History, Game Prompts)。
  4. 實作 `GlobalState` (Context 或 Zustand) 儲存當前角色。
  5. 實作 `/` (首頁) 角色選擇介面。
- **依賴關係**: 必須先完成 1 & 2，才能進入開發。
- **本週交付物**: codebase 骨架就緒，Vercel 產生第一個 Preview URL；`/` 可點擊卡片並寫入狀態。
- **本週驗收方式**: 進入 Vercel 連結，首頁可見三種角色卡片，點擊後 `console.log` 確認狀態成功寫入。
- **風險**: 若對 Next.js App Router 狀態管理不熟，可能卡在 Server Component 傳遞給 Client 的問題上。
  - **對策**: `layout.tsx` 保持極簡，第一週就確認需要儲存的 Context 必須包在 `'use client'` 的 Provider 內。

## Week 2: Core Flow Integration (HelloWorld of Games)
- **本週目標**: 打通「選取角色 -> 看選單 -> 玩遊戲 -> 結算 -> 查紀錄」的完整骨架 (Walker Skeleton)。
- **主要工作項目**:
  1. 實作 `/game-menu` (讀取角色狀態，切換視覺主題，展示 4 張遊戲入口卡)。
  2. 實作 `/history` (讀取 mock history 產生靜態長條圖/列表)。
  3. 實作 `/play` 與 `/result` 的基本殼子與狀態傳遞。
  4. 實作最簡單的 `Reaction Timer` 遊戲元件並嵌入 `/play`。
- **依賴關係**: 依賴 W1 的 Mock Data 與 State 機制。
- **可否並行**: 1, 2 可由不同人並行開發。4 較為獨立。
- **本週交付物**: `/game-menu`, `/result`, `/history` 靜態畫面；`Reaction Timer` 可玩並走到結果頁。
- **本週驗收方式**: 點選 Reaction Timer，變色後點擊，能到達結算頁並顯示「點擊耗時 (如 300ms)」。
- **風險**: 頁面間傳遞分數可能遺失。
  - **對策**: 決定走 URL Query (`/result?score=300`) 還是 Global Context (記憶體)。預設採用 Global Context 以防亂改 URL。

## Week 3: Gameplay Engines (Part 1)
- **本週目標**: 完成兩款複雜互動遊戲的開發與串接。
- **主要工作項目**:
  1. 實作 `Schulte Table` (1-25 數字矩陣打亂、點擊順序檢查、總計時)。
  2. 實作 `Stroop Test` (Mock 題庫輪詢、顏色與字義判斷、正確率與時間加總)。
- **依賴關係**: 依賴 W2 建立好的 `/play` Wrapper 能夠正確載入不同遊戲 Component。
- **可否並行**: 1 與 2 可完全獨立並行開發。
- **本週交付物**: 兩款新遊戲可於平台上順暢遊玩並結算。
- **本週驗收方式**: 試玩此兩款遊戲，故意點錯或超時，確認防呆機制 (如給予提示震動或扣秒) 與結算正確。
- **風險**: 遊戲計時器可能因 Component 重新渲染而重置或變慢。
  - **對策**: 使用 `useRef` 儲存開始/結束時間 timestamp 或 `setInterval` timer ID，脫離 React re-render 綁架。

## Week 4: Gameplay Engines (Part 2) & Corner Cases
- **本週目標**: 完成最後一款遊戲，收斂所有邊界條件與 Error handling。
- **主要工作項目**:
  1. 實作 `Rapid Pattern Recall` (3x3 矩陣展示 N 秒後消失，紀錄使用者重組結果)。
  2. 處理防抖 (Debounce)：避免快速雙擊造成二次觸發或重複導頁。
  3. 處理中途退出：按下 browser 原生「上一頁」或切換頁面時，清除髒狀態。
  4. 行動裝置 RWD 微調 (修復過窄小螢幕上矩陣被切斷的問題)。
- **依賴關係**: 所有遊戲需完成初版。
- **本週交付物**: 4款遊戲全數上線，完成 Spec 中的「錯誤與例外處理」要求。
- **本週驗收方式**: 蓄意亂點、中斷連線、按上一頁、使用極小視窗測試，系統不應當機且狀態可乾淨重置。
- **風險**: 視覺記憶過度困難，實測時發現時間太短。
  - **對策**: 將提示時間 (如 3 秒) 抽成常數變數，保留 Demo 時隨時進 codebase 修改的彈性。

## Week 5: Polish, QA & Freeze
- **本週目標**: 為 Demo 做最後打磨，不增加任何新功能。
- **主要工作項目**:
  1. E2E 完整流程測試 (從首頁走到最後，反覆走三輪)。
  2. Mobile 真機實測 (iOS Safari & Android Chrome)，確認觸控區塊 (44x44px 以上) 與對比度。
  3. UX 動畫補強 (結果頁的撒花、過場載入提示)。
  4. Freeze (程式碼凍結)，不再接受任何非 P0 blocking bug 的 PR。
- **本週交付物**: 正式的 Production Vercel 連結。
- **本週驗收方式**: 通過 Demo Readiness Checklist。

# 7. 關鍵技術決策點
1. **跨頁狀態傳遞機制**:
   - **應拍板時間**: W1。
   - **建議方案**: 因為是不用持久化的 Prototype，建議使用 `Zustand`，其寫法比 React Context 簡潔且避免無謂 re-render。
2. **遊戲內時間計算 (Timer)**:
   - **應拍板時間**: W2。
   - **建議方案**: `Date.now()` 取 timestamp 相減最準確；畫面顯示用的計時器可用 `setInterval` 但不依賴其準確性算分。
3. **PWA / Standalone mode**:
   - **建議方案**: 本次先不做 manifest.json 加入主畫面，純網頁形式 Demo 即可（降低 scope）。

# 8. GitHub / Vercel / CI/CD 里程碑
- **W1 Day 1**: 開啟 GitHub Repo。
- **W1 Day 2**: 連結 Vercel，設定預設 Branch 為 `main`。
- **W1 Day 3**: 確立 `main` (Production) 與 `feat/*` (Preview) 發 PR 的流程，Vercel Preview URL 必須自動留言在 PR 裡。
- **W2 Day 5**: 加入 GitHub Actions (僅執行 `npm run lint` 與 `npm run build`)，確保 PR 不能 merge 壞掉的 build。
- **W5 Day 3**: Code Freeze，`main` 進入保護狀態 (Branch protection)，禁止 Force Push。

# 9. Definition of Done (DoD)
- **功能層**: 首頁可切角色、Mock Profile 變化成功、4 款遊戲流程皆可通關並獲得結算分數，歷史頁可查舊資料。
- **UI/UX層**: Mobile-first 佈局不跑版；所有按鈕點擊有回饋；客群模式 (尤其高齡者的大字體與高對比) 生效。
- **部署層**: Push 到 `main` 必須通過 Vercel 建置，無 TypeScript ts-node 報錯。
- **Prototype 限制**: 明確接受並宣告：一旦重整網頁 (F5) 回到選單，角色身分與最新遊戲成績遺失是「正常可接受」行為。

# 10. Demo Readiness Checklist (W5)
- [ ] Vercel Production 連結是否為最新版本？
- [ ] 首頁三種角色的進入點是否皆正常？
- [ ] 兒童、上班族、高齡者三種主題視覺是否有明顯切換？
- [ ] 4 款遊戲是否皆能完成至少一次遊玩，並成功顯示時間/分數？
- [ ] 連續快速點擊按鈕是否會引發 Crash、二次跳頁、或扣分錯誤？(需無害通過)
- [ ] 模擬手機 (如 iPhone 14 / iPhone SE 尺寸) 螢幕是否會有破圖、橫向捲軸 (X-overflow) 產生？

# 11. 風險清單與對策
1. **Mock Data 與真實流程脫節**:
   - *風險*: 以後接替的 DB 團隊發現前端狀態寫得太硬。
   - *對策*: Spec 規定 mock data 必須統一放在 `mocks/`，組件內以 `await fetch()` 或 Promise 包裝非同步模擬，不要直接 `import { data }` 避免耦合。
2. **設計延遲風險**:
   - *風險*: 如果 Figma UI 出太慢，前端卡 W2 刻版。
   - *對策*: W2 前端以 Tailwind 實作「純灰階/框線預設組件」，保留 class name 接口，等設計好再填色填 icon。
3. **Demo Auth (無登入) 被老闆誤認**:
   - *風險*: Demo 時被問「為什麼可以不用密碼登入」。
   - *對策*: 準備一張簡報，宣告「為快速驗證核心與客群機制的 POC，本次刻意略過登入環節降低測試者門檻，正式版已有對應之 Auth.js 解法納入架構」。

# 12. 執行紀律
- **遵守守則**: 每週的工程進度，必須依照本計畫的 `本週核心產出` 檢驗。
- **不可偏離**:
  - 不做真實 DB。不可偷插 Supabase/Firebase。
  - 不做登入。
  - Mobile-first 為主，不要花時間在桌機版的華麗側邊欄。
- **可偏離**:
  - 若 `Rapid Pattern Recall` (W4) 遊戲演算法難度太高，可簡化為 `2x2` 代替，但必須確保 Flow 可跑完。
- **偏離紀錄**: 若有偏離，直接由工程師/AI 於 GitHub 開 Issue 並標註 `[Scope Change]`，附註更改原因。

# 1. 文件資訊
- **文件名稱**: 專注力訓練遊戲 APP - 測試計畫 (Testing Plan)
- **版本**: v1.0
- **狀態**: 正式草稿
- **最後更新日期**: 2026-03-14
- **來源文件**:
  - `md_home/spot.md`
  - `md_home/prd.md`
  - `md_home/spec.md`
  - `md_home/implementation_plan_v1.md`

# 2. 測試目標摘要
- **降低風險**: 
  1. 核心遊戲邏輯計算錯誤 (時間、分數不準確)。
  2. 頁面間狀態遺失 (首頁選完角色後，到遊戲頁狀態消失)。
  3. Action 防連點失效 (Double Tap 導致遊戲當機或重複結算)。
- **預期成熟度 (3週後)**: 
  達成 P0 (核心流程) E2E 測試 100% 綠燈，核心計時與數學邏輯 Unit Test 覆蓋率 >80%，確保 Vercel 上的 Demo 可以無痛、流暢地展現給投資人或測試受眾。

# 3. 測試策略總覽
本專案為強調前端互動的 MVP Prototype (Next.js App Router)，測試資源應集中於前端狀態與元件互動，而非複雜的後端串接。
- **Unit Test (Vitest / Jest)**: 針對純函數 (Pure functions)、時間格式化 utils、陣列打亂演算法 (`Schulte Table`)、分數加權計算。
- **Integration Test (Vitest / React Testing Library)**: 針對 Zustand/Context 狀態管理器與 UI 元件的互動，確認 Mock Data 能正確灌入元件。不串接真實 API。
- **E2E Test (Playwright / Cypress)**: 涵蓋 P0 的 User Journeys (首頁 -> 選角色 -> 玩一場遊戲 -> 結算 -> 看歷史)。模擬真實瀏覽器點擊與轉跳。
- **Manual QA**: Mobile-first 的 RWD 跑版檢查、動畫流暢度感受、高齡者大字體的 UX 體驗，難以自動化的感受型測試全數交由人工驗證。
- **Edge Case**: 以 Integration Test 搭配 E2E 模擬「快速連擊」、「中途按上一頁」等極端操作。

# 4. 測試範圍盤點
| 範圍分類 | 測試目標對象 | 優先級 | 適用測試類型 | Prototype 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **頁面路由** | 首頁、選單、遊戲、結果、歷史頁的轉跳 | P0 | E2E | |
| **狀態流傳遞** | 角色切換、遊戲分數結算傳遞 | P0 | Integration + E2E | 僅存前端 Context/Storage |
| **遊戲邏輯** | Reaction Timer, Stroop Test 防偷跑與算分 | P0 | Unit + Integration | |
| **遊戲演算法** | Schulte 陣列打亂、Pattern Recall 矩陣產生 | P1 | Unit | |
| **UI/UX 佈局** | Mobile-first 尺寸適配、高對比主題、動畫 | P1 | Manual QA | Vercel Preview URL |
| **Mock 資料** | 確保無資料時不會 Crash (空狀態 Error boundary) | P2 | Integration | 使用寫死的 Mock |

# 5. 測試 Workstreams (工作模組)
1. **Test Setup & CI (W1)**:
   - *目標*: 搭建可自動執行的測試環境。
   - *內容*: 安裝 Vitest, React Testing Library, Playwright，設定 GitHub Actions (PR build 時自動跑 Unit/Integration)。
2. **Unit & Logic Validation (W2)**:
   - *目標*: 確保數學與邏輯正確。
   - *內容*: 針對 `lib/utils.ts` 與打亂演算法撰寫涵蓋正常與極端的單元測試。
3. **Integration (State & Component) (W2-W3)**:
   - *目標*: 驗證 Mock Data 與 Context 互動。
   - *內容*: 測試 Role 選擇是否更新 Context；分數是否能從 `/play` 寫入並由 `/result` 讀出。
4. **E2E User Journeys (W3)**:
   - *目標*: 自動化跑通 Happy Path。
   - *內容*: 寫 Playwright 腳本，模擬完整通關流程。依賴 Vercel Preview URL 或 Next.js dev server。
5. **Manual QA & Polish (W3)**:
   - *目標*: 確保可交付的良好體驗。
   - *內容*: 真機 (iOS/Android) 實測，確認按鈕大小 (44px)、防止重複送出的防抖 (Debounce) UX 感受。

# 6. 三週總覽
| 週次 | 對應開發進度 (Implementation Plan) | 測試核心目標 | 關鍵交付物 |
| :--- | :--- | :--- | :--- |
| **Week 1** | 基建到位、Mock Data 結構、首頁切換 | 測試環境建置、CI/CD 基礎自動化測試攔截 | Vitest/Playwright config 完成、首頁切換狀態 Integration Test |
| **Week 2** | `Reaction Timer`, `Schulte Table` 與結算流程 | 核心測驗流程驗證、遊戲數學單元測試 | 演算法 Unit Test、`Reaction Timer` E2E 流程 |
| **Week 3** | `Stroop`, `Pattern` 與 Corner Cases 收斂 | 覆蓋所有的邊界條件、手動走查 UX、全流程測試 | 全 E2E 腳本通過、Manual QA 簽核完成 |

# 7. Detailed Weekly Plan

## Week 1: Setup & State Integration
- **本週目標**: 確保基礎設施能防呆，阻擋毀滅性 PR 進入 `main` 分支。
- **主要工作項目**:
  1. 安裝與設定 Vitest & React Testing Library。
  2. 設定 Playwright 基本環境。
  3. 撰寫 `GitHub Actions`，確保發 PR 時會執行 `npm run test:unit`。
  4. 撰寫 Context/Zustand 狀態管理的 Integration Test (選擇角色是否正確 set 狀態)。
- **前置依賴**: 開發團隊需建立好 Next.js repo 與基礎的 State store。
- **可並行**: 可與開發團隊實作 UI 完全並行。
- **本週交付物**: `.github/workflows/test.yml`, 狀態管理的測試檔 (`store.test.ts`)。
- **本週驗收方式**: 發起錯誤的 PR，GitHub Actions 會顯示紅燈阻止 merge。
- **本週風險**: AI agent 或工程師在設定 Vitest 與 Next App Router 環境時可能遇到解析路徑 (`@/`) 衝突。
  - *對策*: 優先參考官方 Next.js + Vitest 範例設定 `vitest.config.ts`。

## Week 2: Core Logic & First E2E
- **本週目標**: 驗證最難的陣列演算法，並打通第一條自動化 E2E 路線。
- **主要工作項目**:
  1. 針對 `Schulte Table` 的 `1-25` 完全隨機演算法撰寫 Unit Test。
  2. 針對遊戲的計分函式 (時間越短分數越高) 撰寫 Unit Test。
  3. 實作 Playwright 第一條 E2E Path: 首頁選角色 -> 進選單 -> 玩 `Reaction Timer` -> 等待畫面變色 -> 點擊 -> 驗證進入`/result`。
- **前置依賴**: 開發團隊需完成 `Reaction Timer` 與結算頁。
- **可並行**: 1, 2 可在開發前用 TDD 進行；3 需等畫面刻好。
- **本週交付物**: 核心邏輯 utils 的 test cases、`Reaction Timer` E2E spec。
- **本週驗收方式**: 本機執行 `npx playwright test` 應能看到無頭瀏覽器成功跑完單一遊戲流程。

## Week 3: Edge Cases & Manual QA
- **本週目標**: 把剩餘遊戲防護網補齊，並透過 Manual QA 處理感知體驗。
- **主要工作項目**:
  1. 完成剩餘三款遊戲的 E2E Happy Path。
  2. 撰寫防偷跑/連點的 Integration Test (模擬超快點擊不應死機)。
  3. 執行全平台 Manual QA Checklist。
  4. 將 Playwright 接入 CI 管線 (選配，若專案資源不足可在本地跑)。
- **前置依賴**: 開發完成所有四款遊戲的 Corner Case 處理。
- **本週交付物**: 完整的測試報告、通過所有的手工走查。
- **本週驗收方式**: Testing DoD 達成，準備發布 Demo。
- **本週風險**: `Pattern Recall` 遊戲時間依賴 setTimeout，自動化 E2E 可能會 flakey (時過時不過)。
  - *對策*: Playwright 測試中，手動覆寫/Mock 該特定遊戲的 timer 設定為 0 以規避，或使用 Playwright 的 clock 功能。

# 8. 測試案例矩陣 (Test Case Matrix)
| P | 功能 / 流程名稱 | 測試類型 | 預計週次 | Release Blocker |
|-|-|---|---|:-:|
| P0 | 全域角色狀態切換與維持 | Integration / RTL | W1 | YES |
| P0 | 反應力遊戲 (Reaction Timer) 通關流程 | E2E / Playwright | W2 | YES |
| P1 | 舒爾特方格 (Schulte) 矩陣生成不重複 1-25 | Unit / Vitest | W2 | YES |
| P1 | Stroop Test 錯題重試 / 正確計分 | E2E | W3 | YES |
| P2 | Prototype 中途按上一頁中斷，不記錄分數 | Integration | W3 | NO (有 Bug 也不阻擋 Demo) |

# 9. Edge Case Matrix
| 情境 | 預期行為 | 建議測試方法 | 優先級 |
| :--- | :--- | :--- | :--- |
| **Reaction Timer 防偷跑 (提前點擊)** | 提示「太快了」，重置倒數且不計分或加秒數懲罰。 | RTL (模擬早期 click 判斷 state) | P0 |
| **快速連點 (Double Tap) 結算按鈕** | 僅觸發一次 API/Context 寫入並轉跳一次，不報錯。 | Integration / Manual | P0 |
| **Mock 資料讀取失敗或遺失 (空值)** | `/history` 顯示「目前尚無紀錄」的 Empty State UI。 | RTL | P1 |
| **未帶入遊戲成績直接強制進入 `/result`** | Next.js router 自動 redirect 回 `/game-menu`。 | Next.js Router Mock Test | P1 |

# 10. Manual QA Checklist
*(建議交由 PM 或指定測試者於 iOS Safari / Android Chrome 真機執行)*
- [ ] **RWD 與破版**: X軸是否有橫向捲軸 (溢出)，在小螢幕 (iPhone SE) 矩陣遊戲會不會按不到角落的方塊。
- [ ] **高齡者模式 UX**: 切換高齡角色後，所有介面文字是否足夠大 (至少 18px+)，色彩對比是否不刺眼且清晰。
- [ ] **操作流暢度 (Touch)**: 遊戲中點擊是否使用 `onTouchStart` 等消除 300ms 點擊延遲的寫法，無遲滯感？
- [ ] **載入與轉場**: 遊戲與遊戲切換之間是否有突兀的閃爍？
- [ ] **文案檢查**: 「再玩一次」、「返回選單」、評語等字眼無錯字。

# 11. 測試工具與環境建議
- **單元測試 (Unit) / 整合 (Integration)**: 
  - 核心：**Vitest** (比 Jest 設定更與 Next/Vite 現代環境適配，速度快)
  - 輔助：**React Testing Library (RTL)** (測試 Hook 與 Component DOM)
- **E2E 測試**: 
  - 核心：**Playwright** (原生支援 WebKit/Chromium/Firefox，除錯工具強大且能抓取 Vercel Preview 測試)
- **CI 自動化**: 
  - Github Actions (跑 npm test)。E2E 若時間允許亦可跑，否則本地跑通即視為達標。
- **Mock/Fixtures**:
  - 本專案因為無真實 API，無需使用 MSW，只需直接導入建立於 `mocks/` 的靜態 JSON / TS Object。

# 12. 風險清單與對策
1. **測試維護成本過高 (Over-testing)**:
   - *風險*: Prototype 介面每天都在改，RTL 測試一直壞，導致浪費時間修 Test 而非趕功能。
   - *對策*: **絕對不要**用 RTL 去 assert CSS class (`toHaveClass`) 或依賴特定的 DOM nest 結構。僅針對核心 Context 狀態變更與 utils 數學邏輯寫 Test；畫面的正確性交由 Manual QA。
2. **Animation / Timer 在 E2E 容易 Flakey**:
   - *對策*: 再三提醒，Playwright 設定增加預設 timeout，並盡可能用 `test.use({ clock: 'fake' })` 控制時間推進。
3. **無 Auth 狀態的邊界**:
   - *對策*: 既然 PRD 明確定義這版無登入，測試腳本不應該包含登入邏輯，直接從首頁 Mock 流程進入起測。

# 13. Testing Definition of Done (DoD)
- **三週後完成定義**:
  1. 所有 utils (數學與核心遊戲邏輯) Unit Test 覆寫率 > 80%。
  2. 至少 2 條核心 E2E Journey (正常流程通關) 在 Playwright 中顯示全綠。
  3. GitHub CI 建置包含 Lint 與 Unit Test，均為 Pass 狀態。
  4. **Release Blocker 被清除**: 不可有「點擊按鈕重覆結算」或「畫面卡死無法返回上一頁」等重大 UX 問題發生於主分支。如果有，不得進入 Demo Release 階段。

# 14. 執行紀律
- 未來三週，AI coding agent 或工程師進行開發時，若修改到 `lib/utils` 或核心遊戲邏輯，**必須同時提交或更新單元測試**。
- 若 Playwright 的 UI 選擇器頻繁損壞，允許暫時關閉該 Flakey 測試，並改為 Manual Check，不可因此阻擋主要進度推行 (紀錄為 [Testing Change])。
- 測試覆蓋率為指導原則，MVP 階段不強求 100% 覆蓋，以**阻擋最致命錯誤**為主。

# 文件資訊
- **文件名稱**: 專注力訓練遊戲 APP - 系統規格書 (Spec)
- **文件版本**: v1.0
- **文件狀態**: 正式草稿
- **最後更新日期**: 2026-03-14
- **文件目的**: 定義可供前端工程師、QA 與 AI coding agent 直接實作的技術規格。
- **來源**: Spot (產品構想) / PRD (產品需求文件 v1.0)
- **參考依據**: 官方 Next.js App Router 最新文件、Vercel 部署文件

# 前言
## Spec 目的
將 PRD 轉換為具體的工程實作指南，確保架構一致性與開發效率。
## 文件定位
扮演從需求到開發的中介橋樑，本文件將直接作為後續 Build Plan 與 Testing Plan 的基礎。
## 與 PRD 的關係
PRD 定義「做什麼」與「為什麼」，本文件則定義「用什麼技術做」與「具體怎麼做」。若有衝突，範圍以 PRD 為主，技術實作以本文件為準。
## 本文件適用範圍
本次 MVP Prototype 前端與 UI/UX Demo 範圍的實作。

# 開發範圍與限制
## 本次實作範圍
- Next.js 網頁版 Prototype，模擬行動裝置體驗。
- 3 種客群的首頁入口與狀態切換。
- 4 款專注力核心遊戲（含過渡畫面、遊戲主體、結算）。
- 依賴 Mock Data 運作的動態畫面與歷史紀錄展示。
## 不在本次範圍
- 真實資料庫建置與 API 串接。
- 真實的使用者註冊、登入系統與資料持久化。
- AI 分析與個人化後台。
## Prototype 限制
- 資料僅於 Client 端狀態 (State) 或 Local Storage 中維持，重整後可能還原至初始 Mock 狀態。
## 風險提醒
- 遊戲中的計時與反應速度依賴瀏覽器的 `requestAnimationFrame` 或 `setTimeout`，可能因裝置效能產生微小誤差，此為 Prototype 可接受範圍。

# 技術基準
- **Framework**: Next.js (依循官方最新穩定版做法)。
- **Router**: App Router (`app/` directory)。
- **Language**: TypeScript (強型別，定義資料模型與 Props)。
- **Styling**: Tailwind CSS (使用 Utility-first 進行快速排版，搭配 CSS Modules 或 globals.css 處理特殊動畫)。
- **Deployment target**: Vercel。
- **Git-based workflow**: GitHub。
- **Mock Data**: 統一放置於前端專屬目錄，使用靜態 JSON 或 TS 變數。
- **Demo Auth / Session**: 本 Prototype 不設計真實 Auth。受保護或個人化頁面透過寫死的 Mock User Profiles 代替，此為 demo 級做法，未來需抽換為正式 JWT/OAuth 等安全方案。

# 專案結構建議
```text
app/
  (routes)/              # 頁面路由目錄
    page.tsx             # 網站首頁 (角色選擇)
    game-menu/           # 遊戲選單頁
    play/                # 遊戲進行頁
    result/              # 結果頁
    history/             # 歷史紀錄頁
  layout.tsx             # 最外層佈局，定義全站共通外觀 (如行動裝置 constrain)
components/              # 共用元件
  ui/                    # 基礎 UI 元件 (Button, Card, Typography)
  games/                 # 遊戲邏輯與渲染專屬元件
  layout/                # 佈局元件 (Header, Navigation)
lib/                     # 共用函式 (如：時間格式化、遊戲計分類別)
mocks/                   # Mock Data 存放區 (users, games, history)
types/                   # TypeScript 型別定義
tests/                   # 測試腳本
```
**切分理由**：遵循 Next.js App Router 慣例，將邏輯與視圖有效分離，且將 Game 元件與一般 UI 元件切開以利後續獨立擴充。

# 路由與頁面規格
## `/` (首頁)
- **頁面目的**: 選擇要進入的客群角色。
- **使用者**: 所有訪客。
- **When / What / How / Where**: 開啟 APP 時首頁顯示三種卡片，點擊後將使用者角色寫入全域狀態或 URL Query，並導向 `/game-menu`。
- **頁面區塊**: 角色層級卡片列表 (兒童、學生/上班族、高齡者)。
- **未授權 / 錯誤**: 無特殊限制。

## `/game-menu` (遊戲選單)
- **頁面目的**: 展示目前角色的可用遊戲與快速紀錄。
- **使用者**: 已選擇角色的使用者。
- **When / What / How / Where**: 依據角色狀態套用不同視覺主題並帶入 Mock Profile，展示 4 款遊戲卡片與歷史紀錄按鈕。
- **頁面區塊**: 狀態列 (暱稱)、遊戲卡片列表、底部導航 (歷史紀錄)。
- **導頁規則**: 如果未選擇角色 (無狀態)，自動導回 `/`。點擊遊戲進入 `/play?game=[id]`。

## `/play?game=[id]` (遊戲進行頁)
- **頁面目的**: 進行核心專注力訓練。
- **使用者**: 準備測驗的使用者。
- **When / What / How / Where**: 進入後先倒數 3, 2, 1，隨後開始遊戲互動，完成後結算成績並導出。
- **頁面區塊**: 頂部進度/計時器、中央互動主區塊、防誤觸返回按鈕。
- **導頁規則**: 完成後透過 Client-side Router `.push()` 帶參數進入 `/result`，中途點擊返回則回 `/game-menu` 並捨棄進度。

## `/result` (遊戲結果頁)
- **頁面目的**: 結算並展示成績。
- **使用者**: 完成測驗的使用者。
- **When / What / How / Where**: 顯示從 `/play` 傳遞過來的成績 (時間/正確率)，播放短暫動畫。
- **頁面區塊**: 成績大字展示、動態回饋、再玩一次 btn、返回選單 btn。
- **未授權**: 若無成績引數，直接導回 `/game-menu`。

## `/history` (歷史紀錄頁)
- **頁面目的**: 查閱過往成效趨勢。
- **使用者**: 欲檢視紀錄的使用者。
- **When / What / How / Where**: 從 Mock Data 抓取該角色的歷史陣列繪製靜態圖表與列表。
- **區塊**: 靜態 CSS 圖表佔位區、可滾動之清單。

# Server / Client 邊界
- **Server Component 優先**: 
  - `layout.tsx` (基礎 HTML/Head)
  - 相依不需互動的純展示框架 (若有)
- **Client Component 必須**: 
  - 由於本專案為 Prototype 且大量依賴前端 Mock Data 與狀態互動，路由 `/` (角色選擇)、`/game-menu` (主題切換)、`/play` (遊戲實時互動與計時)、`/result` 都需使用 `"use client"`。
  - **避免不必要的 Client 化**: 即使整個頁面為 Client Component，靜態的 Footer 或不變的裝飾背景可抽離為 Server Component 以維持 Next.js 效能 (視實作負擔而定，Prototype 可先全走 Client 控制狀態)。

# 畫面區塊與元件規格
## `RoleCard`
- **用途**: 首頁選擇角色。
- **輸入**: `roleId`, `title`, `description`, `icon`, `onClick`
- **狀態**: `isHovered`, `isActive`
- **行為**: 點擊後觸發 `onClick` 將 ID 傳出。

## `GameButton`
- **用途**: 遊戲中需快速點擊的按鈕 (如 Reaction Timer, Schulte 表格)。
- **輸入**: `content`, `color`, `disabled`, `onClick`
- **狀態**: `isPressed` (視覺下壓回饋)。
- **錯誤狀態**: 如果點擊錯誤的按鈕，需有 `error` (震動或紅框) 的閃爍狀態。
- **行為**: 實作防抖 (debounce) 與快速觸控 (`onTouchStart` 優先於 `onClick`)，確保無延遲感。

# 資料與 Mock Data 規格
- **檔案位置**: `mocks/` 下分為 `users.ts`, `history.ts`。
- **資料模型**:
  ```typescript
  type Role = 'preschooler' | 'student' | 'senior';
  interface UserProfile {
    role: Role;
    nickname: string;
    theme: string; // 供 Tailwind 套用
  }
  interface GameRecord {
    id: string;
    gameType: string;
    score: number; // 毫秒或正確率
    date: string;
  }
  ```
- **狀態變化方式**: 目前使用 React Context (例如 `UserContext`, `GameContext`) 或 Zustand 存放跨頁面的當前使用者與該次測驗成績；歷史紀錄若不想保留則直接讀取 `mocks/history.ts`。

# 驗證 / 權限 / Session Flow
- **現行做法 (Demo)**: 
  - 進入條件：只需完成首頁點選。
  - Session：無。僅保存在 Browser 記憶體中，重整即喪失選擇角色狀態。
- **正式產品未來替換**:
  - 將加入 Login/Register 頁面。
  - Next.js Server Actions 搭配 NextAuth.js (Auth.js) / JWT 處理 Cookie session。
  - 透過 middleware 阻擋未驗證使用者進入 `/game-menu` 等頁。

# 狀態與互動規格
- **清單狀態**: `/history` 需支援向下滾動。
- **儲存 / 更新**: 由於是 Mock， `/result` 頁結算後，可選擇僅「推播至當前 session 記憶體陣列」即完成儲存，重整後復原。
- **重複提交處理**: 遊戲結算至跳轉頁面的過渡 (`/play` -> `/result`) 需鎖住狀態，避免連續結算。
- **Timeout 行為**: 若該遊戲有強制時限，時間到自動強制轉跳 `/result` 且帶分數。

# RWD / UX / Accessibility 規格
- **Mobile First**: 本次實作為模擬 APP，所有排版優先針對 `375px - 430px` 寬度設計。PC 端應限制 `max-width: 480px` 置中顯示，避免走位。
- **點擊區域**: 確保所有互動按鈕 (特別是高齡者模式) 點擊區域需至少 `44x44px`。
- **文字與對比**:
  - 高齡者模式需套用大字體 Tailwind Class (如 `text-xl` 基準)，文字對比需達 WCAG AA 等級。
  - 兒童模式減少文字閱讀負擔，多用 Icon。
- **狀態**: 遊戲對錯切勿只靠紅色/綠色區分，需加上符號 (✓/✗) 或震動動畫，照顧色弱使用者。

# 錯誤與例外處理
- **中途退出**: 若按手機實體上一頁，觸發 Next.js route change 時，清空該次遊戲 Context，不做結算紀錄。
- **大量點擊 / Double Tap**: 對所有遊戲內觸發鈕套用 `debounce`，特別是 Reaction Timer 防偷跑 (若未變色即點擊，應判定為失敗 (Error 狀態) 重新計時或扣分)。
- **Mock Data 丟失 / 網址亂闖**: 直接輸入 `/result` 若無法抓到上一次測驗 Context，自動導回 `/game-menu`。

# 測試掛鉤需求
- **Unit Test (Jest / Vitest)**: 
  - 共用函式庫 (`lib/`) 中的計分機制、時間格式化 (`msToTime` 等)。
  - 舒爾特方格的 `1-25 隨機打亂演算法`。
- **Integration Test**: 
  - 確認 `/play` 完成後能正確將分數 payload 送進 Context 並被 `/result` 讀取。
- **E2E Test / Manual QA**: 
  - User Journey (首頁 -> 選角色 -> 選遊戲 -> 測驗 -> 結算 -> 查紀錄)。
  - RWD 與行動裝置體驗 (防誤觸、動畫流暢度)，留給 Manual QA 真機或模擬器檢視。

# 部署與環境規格（高層）
- **GitHub**: 使用 main / develop 基礎分支結構。
- **Vercel 部署**: 連結 GitHub，當 PR 發起時自動觸發 Preview 部署；合併至 main 時觸發 Production 部署。
- **CI/CD 要求**: 部署前執行 `npm run build` 與基礎 `tsc` 型別檢查，確保編譯通過。

# 不做事項
- 本版「不」串接真實資料庫 (如 Supabase/Firebase)。
- 本版「不」做跨裝置同步與使用者資料持久化。
- 本版「不」做 RWD 的多欄位桌機版型調整 (僅維持居中的寬度限制)。
- 歷史紀錄表「不」導入如 Chart.js 般重量級圖表，以簡單 CSS Bars 或假圖片替代。

# 假設與待確認事項
- **假設 1**: 手機返回行為 (Browser Back) 應直接取消正在進行的遊戲並回上一頁，不會跳出「確定要退出嗎」之彈窗 (簡化 Demo)。
- **假設 2**: 由於不需持久化，重整網頁回到初始狀態是可以被接受的。
- **待確認**: "Rapid Pattern Recall" 的動畫過渡時間標準為何？(本 Spec 暫定顯示圖案 3 秒後消失)。

# 給 Build / Test 的交接備註
- **Build 階段注意**: 因專案為大量 Client State 導向，元件中不要遺漏 `"use client"` 指令，否則 Next.js 編譯會報錯。
- **Testing Plan 優先覆蓋**: 核心遊戲的防偷跑機制，以及 `/play` 跨組件傳遞 Result Props 的穩定度。
- **Implementation Plan 決策**: 狀態管理預設使用 Context API，若實作者評估過於繁瑣，可決定引入 Zustand 作為全域管理器。

# Week 1 Implementation Log

## 1. 本週目標
建立專案骨架、完成 CI/CD 管線基礎設定、實作基礎 Mock Data 與首頁角色選擇流程，確保 Vercel 上能夠展示最基礎的 Demo 入口。

## 2. 本週完成項目
- [x] 初始化 Next.js (App Router, TS, Tailwind) 於 `focus-app/`。
- [x] 安裝並設定狀態管理套件 Zustand 與 Icon 套件 Lucide React。
- [x] 安裝並設定測試框架 Vitest 與 React Testing Library。
- [x] 建立並套用 Mock Data (`mocks/users.ts`, `mocks/history.ts`)。
- [x] 建立全域狀態管理器 (`lib/store.ts`) 支援切換 `preschooler`, `student`, `senior` 角色。
- [x] 實作首頁 UI 與角色選擇卡片 (`app/page.tsx`, `components/RoleCard.tsx`)。
- [x] 完成 GitHub Actions workflow (`.github/workflows/test.yml`) 確保 PR 會跑 Lint/Test。
- [x] 撰寫初版 Store 單元測試 (`tests/store.test.ts`)。

## 3. 實際修改的檔案清單
- `focus-app/package.json`
- `focus-app/mocks/users.ts`
- `focus-app/mocks/history.ts`
- `focus-app/lib/store.ts`
- `focus-app/app/page.tsx`
- `focus-app/components/RoleCard.tsx`
- `focus-app/tests/store.test.ts`
- `focus-app/vitest.config.ts`
- `focus-app/.github/workflows/test.yml`

## 4. Blocking prerequisites
**無直接阻塞本地開發的前置工作。** 
*備註：因為 AI 無法直接代理使用者在 Vercel/GitHub 網站介面上點擊新增 Repo 與建立專案，故此部分之設定（W1 之要求）需待使用者接手後手動 push 此份程式碼至 Repo 並於 Vercel Import。本地程式碼（包含 CI scripts）皆已就緒。*

## 5. 偏離計畫之處
無偏離。

## 6. 已執行的檢查
- `npm run lint`: 通過。
- `npx vitest run`: 通過。

## 7. 目前已知問題 / 待下週處理項目
- 目前遇到 `/game-menu` 點擊會轉跳至 404 (因為 Week 2 才會實作該路由頁面，此為預期內行為)。
- 手機裝置的觸控最佳化與動效（Animation）細節將留待後續打磨。

## 8. 建議下一個 agent 接手時先看哪些檔案
- `focus-app/mocks/users.ts` 與 `focus-app/mocks/history.ts`：了解目前支援哪些假資料。
- `focus-app/lib/store.ts`：了解當前角色的狀態是如何保存的。
- `md_home/implementation_plan_v1.md`：確認 Week 2 到底要實作哪些核心選單與過場。

# 專案開發任務清單 (TODOs)

## 階段 1: 環境建置與資料模型 (Day 1)
- [x] 1.1 建立 `backend` 目錄結構與初始化 (requirements.txt, .env)
- [x] 1.2 定義 SQLModel 資料模型 (`task.py`, `document.py`)
- [x] 1.3 實作 FastAPI `main.py` 與資料庫初始化邏輯

## 階段 2: 檔案處理與向量服務 (Day 2)
- [x] 2.1 實作 `vector_store.py` (ChromaDB 整合)
- [x] 2.2 實作 `file_processor.py` (PDF/Word 解析)
- [x] 2.3 實作 `monitor.py` (Watchdog 資料夾監控)

## 階段 3: AI 核心功能 (Day 3)
- [x] 3.1 實作 `ai_engine.py` (任務提取與 RAG QA)
- [x] 3.2 實作 API Endpoints (`/api/tasks`, `/api/chat`)

## 階段 4: 前端介面整合 (Day 4)
- [x] 4.1 前端 API 客戶端串接 (Hooks)
- [x] 4.2 整合 Dashboard 與 AI Assistant 功能

## 階段 5: 整合測試與調優 (Day 5)
- [x] 5.1 執行端對端測試 (E2E)
- [x] 5.2 實作週報生成功能

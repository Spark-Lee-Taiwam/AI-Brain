# 個人工作數位大腦 (Personal Work AI Brain) 軟體設計文件 (SDD)

## 0. 文件資訊
| 項目 | 內容 |
|------|------|
| 文件版本 | 1.0 |
| 建立日期 | 2026年5月18日 |
| 對應 PRD 版本 | 1.2 |
| 文件狀態 | 已核准 |

---

## 1. 簡介

### 1.1 文件目的
本文件旨在為「個人工作數位大腦」提供詳細的技術架構與實作規格。本文件特別針對 **AI Coding Agent (如 Cursor, Claude Code)** 優化，提供清晰的模組定義、資料結構與實作步驟，確保 AI 能精準生成高品質的程式碼。

### 1.2 專案概述
「個人工作數位大腦」是一款結合 RAG (檢索增強生成) 技術與任務自動化的個人效率工具。它能自動監控本地文件與 Microsoft Teams 訊息，透過 AI 提取待辦事項，並提供基於個人知識庫的語意檢索問答功能。

### 1.3 系統範圍
*   **包含功能**：本地檔案監控 (PDF/Word)、Teams 訊息抓取、AI 任務提取、向量知識庫構建、RAG 問答介面、週報生成。
*   **不包含功能**：雲端 SaaS 多租戶架構、複雜的 CI/CD 流程、非 Windows/macOS 的行動端 App。

### 1.4 術語與縮寫
| 術語 | 定義 |
|------|------|
| RAG | 檢索增強生成 (Retrieval-Augmented Generation) |
| Embedding | 將文字轉換為高維向量的過程 |
| Vector DB | 專門儲存與檢索向量資料的資料庫 (本專案使用 ChromaDB) |
| SQLModel | 結合 SQLAlchemy 與 Pydantic 的 Python ORM 庫 |

---

## 2. 技術架構

### 2.1 技術選型總覽
| 層級 | 技術選擇 | 版本 | 選用理由 |
|------|----------|------|----------|
| 前端框架 | React (Vite) | 18+ | 極速熱更新，適合單機應用 UI 開發 |
| 後端框架 | FastAPI | 0.100+ | 高性能非同步架構，自動生成 OpenAPI 規格 |
| 程式語言 | TypeScript / Python | 5.0 / 3.10+ | 前端強型別 / 後端 AI 生態系最完整 |
| 資料庫 | SQLite | 3.0+ | 無需伺服器，單一檔案易於備份與遷移 |
| 向量資料庫 | ChromaDB | Latest | 本地持久化支援，與 LangChain 整合度高 |
| ORM | SQLModel | Latest | 同時處理資料庫操作與資料驗證 |
| AI 框架 | LangChain | Latest | 簡化 RAG 流程與 Document Loading |

### 2.2 系統架構圖

```
┌─────────────────────────────────────────────────────────────┐
│                用戶端瀏覽器 (React + Vite + Shadcn UI)         │
└─────────────────────────────────────────────────────────────┘
                              │ HTTP / JSON
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    FastAPI 後端服務 (Python)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ AI Engine   │  │ File Watcher│  │ Teams Sync  │          │
│  │ (LangChain) │  │ (Watchdog)  │  │ (MS Graph)  │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘
          │                   │                   │
          ▼                   ▼                   ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│   SQLite (.db)   │  │ ChromaDB (Local) │  │   OpenAI API     │
│ (Tasks/Metadata) │  │ (Vector Index)   │  │ (GPT-4o/Embed)   │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

### 2.3 目錄結構
```
personal-ai-brain/
├── backend/                # FastAPI 專案根目錄
│   ├── app/
│   │   ├── api/            # API 路由 (Endpoints)
│   │   ├── core/           # 核心配置 (Config, Security)
│   │   ├── models/         # SQLModel 資料模型
│   │   ├── services/       # 業務邏輯 (AI, Vector, File)
│   │   └── main.py         # 程式進入點
│   ├── data/               # SQLite 與 ChromaDB 儲存路徑
│   ├── requirements.txt
│   └── .env                # 金鑰與路徑配置
├── frontend/               # React 專案根目錄
│   ├── src/
│   │   ├── components/     # UI 元件 (Shadcn)
│   │   ├── hooks/          # 自定義 Hooks (API Fetching)
│   │   ├── pages/          # 頁面 (Dashboard, Chat)
│   │   └── App.tsx
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 3. 資料設計

### 3.1 資料庫選型
*   **SQLite**：儲存結構化任務與文件元數據。
*   **ChromaDB**：儲存非結構化文本的 Embedding 向量。

### 3.2 實體關係圖 (ER Diagram)

```
[task] (任務) 
    * id (PK)
    * content
    * status
    * source_id (FK -> document_metadata.id 或 Teams Message ID)

[document_metadata] (文件索引)
    * id (PK)
    * file_path
    * file_hash
    * last_indexed
```

### 3.3 資料表設計

**Table: `tasks`**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| content | TEXT | NO | - | 任務內容 | - |
| priority | VARCHAR | NO | 'Medium' | 優先級 | - |
| status | VARCHAR | NO | 'Pending' | Pending/Todo/Done/Ignored | - |
| source_type | VARCHAR | NO | - | Teams/File/Manual | - |
| source_ref | TEXT | YES | - | 原始引用路徑/ID | - |
| created_at | DATETIME | NO | NOW() | 建立時間 | - |

**Table: `document_metadata`**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| file_path | TEXT | NO | - | 檔案絕對路徑 | UNIQUE |
| file_hash | VARCHAR | NO | - | 用於比對內容更動 | - |
| last_modified | DATETIME | NO | - | 檔案最後修改時間 | - |

---

## 4. 模組設計

### 4.1 模組總覽
| 模組名稱 | 檔案路徑 | 職責 | 依賴模組 |
|----------|----------|------|----------|
| Database Service | `backend/app/models/` | 定義與操作 SQLite | SQLModel |
| Vector Service | `backend/app/services/vector_store.py` | 管理 ChromaDB 向量讀寫 | LangChain, OpenAI |
| File Processor | `backend/app/services/file_processor.py` | 解析 PDF/Word 並分段 | PyMuPDF, docx |
| AI Engine | `backend/app/services/ai_engine.py` | 任務提取與 RAG QA 鏈 | OpenAI, LangChain |
| Folder Watcher | `backend/app/services/monitor.py` | 即時監控本地目錄變動 | Watchdog |

### 4.2 AI Engine 模組設計 (`ai_engine.py`)

**職責：** 負責所有與 LLM 互動的邏輯，包括結構化任務提取與增強檢索問答。

**核心函數：**
| 函數名稱 | 輸入參數 | 回傳值 | 說明 |
|----------|----------|--------|------|
| `extract_tasks_from_text` | text: str | List[TaskSchema] | 透過 AI 從文本提取待辦事項 |
| `get_rag_response` | query: str | Dict | 檢索向量庫並生成含引用的答案 |
| `generate_weekly_report` | start_date: datetime | str (Markdown) | 彙整該時段內的任務與進度 |

---

## 5. 介面設計

### 5.1 使用者介面 (UI) 設計

**頁面清單：**
| 頁面名稱 | 路徑 | 功能說明 | 主要元件 |
|----------|------|----------|----------|
| Dashboard | `/` | 顯示待處理任務與系統狀態 | TaskCard, SyncStatus |
| Knowledge Base | `/chat` | AI 問答與知識檢索介面 | ChatWindow, SourceLink |
| Settings | `/settings` | 配置監控路徑與 API Key | PathList, ApiConfig |

### 5.2 API 詳細規格

**`POST /api/chat`**
- **功能**: 提交問題進行 RAG 檢索。
- **請求參數**: `{ "query": "上次關於專案 A 的會議結論是什麼？" }`
- **回應格式**:
  ```json
  {
    "answer": "會議結論如下...",
    "sources": [
      { "name": "meeting_notes.pdf", "page": 2 },
      { "name": "Teams: Project-Alpha", "time": "2024-05-15" }
    ]
  }
  ```

---

## 6. 安全設計
*   **本地認證**：由於是單機工具，預設不啟用複雜登入，但 API 限制僅接受 `localhost` 請求。
*   **金鑰管理**：所有 API Key (OpenAI, Microsoft Graph) 嚴禁存入資料庫，必須透過 `backend/.env` 讀取環境變數。
*   **路徑安全**：後端檔案讀取模組需驗證請求路徑是否在使用者指定的「監控目錄」內，防止目錄遍歷攻擊。

---

## 7. 測試策略
*   **單元測試**：針對 `file_processor.py` 的解析能力與 `ai_engine.py` 的 Prompt 穩定性進行測試。
*   **整合測試**：模擬「放入檔案 -> Watchdog 觸發 -> 向量化成功 -> 任務出現在 Dashboard」的完整流轉。

---

## 8. 實作路徑 (Implementation Roadmap)

**此章節供 AI Coding Agent 依序讀取並執行：**

### 階段 1: 環境建置與資料模型 (Day 1)
1.  **初始化專案**：建立 `backend` 與 `frontend` 資料夾。
2.  **後端依賴**：建立 `requirements.txt` (包含 fastapi, sqlmodel, watchdog, langchain, openai, chromadb, python-multipart, uvicorn)。
3.  **資料結構**：在 `backend/app/models/` 建立 `task.py` 與 `document.py` 的 SQLModel 定義。
4.  **DB 初始化**：在 `backend/app/main.py` 實作啟動時建立 SQLite 表格的邏輯。

### 階段 2: 檔案處理與向量服務 (Day 2)
1.  **向量庫封裝**：實作 `vector_store.py`，支援 ChromaDB 初始化與 `add_documents` 函數。
2.  **檔案解析**：實作 `file_processor.py`，處理 `.pdf` (PyMuPDF) 與 `.docx` (python-docx)。
3.  **監控模組**：實作 `monitor.py`，當監控資料夾有檔案新增時，非同步呼叫解析與向量化流程。

### 階段 3: AI 核心功能 (Day 3)
1.  **任務提取**：撰寫 `ai_engine.py` 呼叫 OpenAI 進行 JSON 格式化任務提取。
2.  **RAG 檢索**：建立 LangChain `RetrievalQA` 鏈，整合 ChromaDB 與 GPT-4o。
3.  **API 實作**：完成 `/api/tasks` (CRUD) 與 `/api/chat` (QA) 端點。

### 階段 4: 前端介面開發 (Day 4)
1.  **Vite 初始化**：使用 React + TypeScript，安裝 Tailwind CSS 與 shadcn/ui。
2.  **任務看板**：開發 `TaskBoard` 元件，顯示 `Pending` 狀態的 AI 建議任務。
3.  **對話介面**：開發 `ChatInterface`，支援 Markdown 渲染與來源標記顯示。

### 階段 5: 整合測試與調優 (Day 5)
1.  **聯調**：串接前後端，驗證「檔案存入資料夾 -> 前端自動出現建議任務」。
2.  **週報功能**：實作報表生成 API 並在前端提供下載/複製按鈕。

---
**文件結束**
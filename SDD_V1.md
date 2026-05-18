# 個人工作數位大腦 (Personal Work AI Brain) SDD V1.0

## 1. 技術棧
| 分層 | 技術選擇 |
|------|----------|
| 前端 | React (Vite), TypeScript, Tailwind CSS, Lucide Icons |
| 後端 | FastAPI (Python 3.10+), SQLModel, SQLite |
| AI SDK | **google-genai** (官方最新 SDK) |
| AI 模型 | **gemma-4-31b-it** (Generative), **text-embedding-004** (Embedding) |
| 向量庫 | ChromaDB |
| 監控 | Watchdog (Observer Pattern) |

## 2. 系統架構與資料流
1.  **MonitorService** 偵測檔案變動 -> **FileProcessor** 進行分段。
2.  **VectorStoreService** (Wrapper) 呼叫 `google-genai` Embedding 並儲存至 **ChromaDB**。
3.  **AIEngine** 呼叫 `gemma-4-31b-it` 進行任務提取或問答生成。
4.  **FastAPI** 提供 REST API 供前端 **React** 串接。

## 3. 資料庫設計 (SQLModel)
### 3.1 Table: `tasks`
*   `id`: PK
*   `content`: TEXT
*   `priority`: High/Medium/Low
*   `status`: Pending/Todo/Done/Ignored
*   `source_type`: File/Manual
*   `source_ref`: 檔案路徑或來源
*   `created_at`: DATETIME

### 3.2 Table: `document_metadata`
*   `id`: PK
*   `file_path`: UNIQUE Index
*   `file_hash`: MD5 字串
*   `last_modified`: DATETIME

## 4. 關鍵模組實作細節
### 4.1 動態監控重啟邏輯
實作 `MonitorManager` 類別，封裝 `watchdog.Observer`，支援透過 `update_path(new_path)` 動態停止舊監控並啟動新監控，解決瀏覽器無法直接傳遞檔案控制權的限制。

### 4.2 Google GenAI SDK 封裝
實作 `GoogleGenAIEmbeddingsWrapper` 以相容於 LangChain 的 `Chroma` 介面，統一使用官方 SDK 呼叫。

## 5. API 端點清單
*   `GET/POST /api/tasks/`: 任務管理。
*   `POST /api/chat/`: RAG 問答。
*   `GET/POST /api/settings/`: 取得/更新監控目錄與系統狀態。
*   `GET /api/reports/weekly`: 生成 AI 總結報表。

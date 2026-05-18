from google import genai
from .vector_store import vector_store_service
from ..core.config import settings
import json
from typing import List, Dict

class AIEngine:
    def __init__(self):
        # 使用最新的 google-genai SDK
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
        self.model_name = "gemma-4-31b-it"

    def extract_tasks(self, text: str) -> List[Dict]:
        prompt = f"""
        你是一個專業的任務提取助手。請從提供的文本中提取所有待辦事項（Action Items）。
        請以 JSON 格式回傳，格式如下：
        [
          {{"content": "任務內容", "priority": "High/Medium/Low"}}
        ]
        如果沒有發現任何任務，請回傳空陣列 []。
        
        文本內容：
        {text}
        """
        
        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            
            # 清理 Markdown JSON 標記
            content = response.text.replace("```json", "").replace("```", "").strip()
            tasks = json.loads(content)
            return tasks
        except Exception as e:
            print(f"AI Engine Error (extract_tasks): {e}")
            return []

    def get_rag_response(self, query: str) -> Dict:
        # 1. 檢索相關文件
        docs = vector_store_service.similarity_search(query, k=4)
        context = "\n\n".join([doc.page_content for doc in docs])
        sources = list(set([doc.metadata.get("source", "Unknown") for doc in docs]))

        # 2. 生成答案
        prompt = f"""
        你是一個名為「個人工作數位大腦」的 AI 助手。
        請根據以下提供的上下文（Context）來回答用戶的問題。
        如果你不知道答案，請誠實告知，不要捏造資訊。
        回答時請保持專業且簡潔。
        
        上下文：
        {context}
        
        用戶問題：
        {query}
        """
        
        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            
            return {
                "answer": response.text,
                "sources": sources
            }
        except Exception as e:
            print(f"AI Engine Error (get_rag_response): {e}")
            return {
                "answer": "抱歉，生成答案時發生錯誤。",
                "sources": sources
            }

ai_engine = AIEngine()

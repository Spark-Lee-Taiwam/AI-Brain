import os
from google import genai
from langchain_community.vectorstores import Chroma
from ..core.config import settings

class GoogleGenAIEmbeddingsWrapper:
    """為 Chroma 提供符合 LangChain 介面的 google-genai Embedding 包裝器"""
    def __init__(self, api_key):
        self.client = genai.Client(api_key=api_key)
        self.model = "text-embedding-004"

    def embed_documents(self, texts):
        responses = self.client.models.embed_content(
            model=self.model,
            contents=texts
        )
        return [item.values for item in responses.embeddings]

    def embed_query(self, text):
        response = self.client.models.embed_content(
            model=self.model,
            contents=text
        )
        return response.embeddings[0].values

class VectorStoreService:
    def __init__(self):
        self.embeddings = GoogleGenAIEmbeddingsWrapper(
            api_key=settings.GEMINI_API_KEY
        )
        self.persist_directory = settings.VECTOR_DB_PATH
        self.vector_db = self._init_db()

    def _init_db(self):
        if not os.path.exists(self.persist_directory):
            os.makedirs(self.persist_directory, exist_ok=True)
        
        return Chroma(
            persist_directory=self.persist_directory,
            embedding_function=self.embeddings,
            collection_name="brain_collection"
        )

    def add_texts(self, texts, metadatas=None):
        self.vector_db.add_texts(texts=texts, metadatas=metadatas)

    def similarity_search(self, query, k=5):
        return self.vector_db.similarity_search(query, k=k)

vector_store_service = VectorStoreService()

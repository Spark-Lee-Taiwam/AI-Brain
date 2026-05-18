from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    GEMINI_API_KEY: str
    DATABASE_URL: str = "sqlite:///./data/brain.db"
    VECTOR_DB_PATH: str = "./data/chroma"
    MONITOR_PATH: str = "./monitor_folder"

    class Config:
        env_file = ".env"

settings = Settings()

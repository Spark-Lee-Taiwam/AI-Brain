from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel

class DocumentMetadata(SQLModel, table=True):
    __tablename__ = "document_metadata"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    file_path: str = Field(unique=True, index=True)
    file_hash: str
    last_modified: datetime

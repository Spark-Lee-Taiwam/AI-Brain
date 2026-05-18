from sqlmodel import create_engine, SQLModel, Session
from .core.config import settings
import os

# Ensure the data directory exists
data_dir = os.path.dirname(settings.DATABASE_URL.replace("sqlite:///",""))
if data_dir and not os.path.exists(data_dir):
    os.makedirs(data_dir, exist_ok=True)

engine = create_engine(settings.DATABASE_URL, echo=True)

def init_db():
    from .models.task import Task
    from .models.document import DocumentMetadata
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

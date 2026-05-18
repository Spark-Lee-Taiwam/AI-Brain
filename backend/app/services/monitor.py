import time
import os
import hashlib
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
from ..core.config import settings
from .file_processor import file_processor
from .vector_store import vector_store_service
from ..models.document import DocumentMetadata
from ..db import engine
from sqlmodel import Session, select
from datetime import datetime
import threading

class FileHandler(FileSystemEventHandler):
    def on_created(self, event):
        if not event.is_directory:
            self.process(event.src_path)

    def on_modified(self, event):
        if not event.is_directory:
            self.process(event.src_path)

    def process(self, file_path):
        if file_path.endswith(('.tmp', '.crdownload', '~$')):
            return

        print(f"Processing: {file_path}")
        file_hash = self._get_file_hash(file_path)
        
        with Session(engine) as session:
            statement = select(DocumentMetadata).where(DocumentMetadata.file_path == file_path)
            doc_meta = session.exec(statement).first()

            if doc_meta and doc_meta.file_hash == file_hash:
                print(f"File {file_path} already indexed and unchanged.")
                return

            chunks = file_processor.process_file(file_path)
            if chunks:
                metadatas = [{"source": file_path, "index": i} for i in range(len(chunks))]
                vector_store_service.add_texts(chunks, metadatas=metadatas)
                
                if doc_meta:
                    doc_meta.file_hash = file_hash
                    doc_meta.last_modified = datetime.now()
                else:
                    new_doc = DocumentMetadata(
                        file_path=file_path,
                        file_hash=file_hash,
                        last_modified=datetime.now()
                    )
                    session.add(new_doc)
                session.commit()
                print(f"Indexed {len(chunks)} chunks from {file_path}")

    def _get_file_hash(self, file_path):
        hasher = hashlib.md5()
        try:
            with open(file_path, 'rb') as f:
                buf = f.read(65536)
                while len(buf) > 0:
                    hasher.update(buf)
                    buf = f.read(65536)
            return hasher.hexdigest()
        except Exception as e:
            print(f"Error hashing file: {e}")
            return ""

class MonitorManager:
    def __init__(self):
        self.observer = None
        self.current_path = settings.MONITOR_PATH
        self.thread = None
        self.is_running = False

    def start(self, path=None):
        if path:
            self.current_path = path
        
        if not os.path.exists(self.current_path):
            try:
                os.makedirs(self.current_path, exist_ok=True)
            except Exception as e:
                print(f"Error creating monitor directory: {e}")
                return

        if self.is_running:
            self.stop()

        self.observer = Observer()
        self.observer.schedule(FileHandler(), self.current_path, recursive=False)
        self.observer.start()
        self.is_running = True
        print(f"Started monitoring: {self.current_path}")

    def stop(self):
        if self.observer:
            self.observer.stop()
            self.observer.join()
            self.observer = None
            self.is_running = False
            print("Stopped monitoring.")

    def update_path(self, new_path):
        print(f"Updating monitor path to: {new_path}")
        self.start(new_path)

monitor_manager = MonitorManager()

def start_monitor():
    """相容舊有啟動腳本的函數"""
    monitor_manager.start()
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        monitor_manager.stop()

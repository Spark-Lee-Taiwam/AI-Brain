from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import init_db
from .core.config import settings
from .api import tasks, chat, reports, settings as api_settings
from .services.monitor import monitor_manager

app = FastAPI(title="Personal Work AI Brain API")

# Register Routers
app.include_router(tasks.router, prefix="/api")
app.include_router(chat.router, prefix="/api")
app.include_router(reports.router, prefix="/api")
app.include_router(api_settings.router, prefix="/api")

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()
    # Start monitor in the background
    monitor_manager.start()

@app.on_event("shutdown")
def on_shutdown():
    # Ensure monitor stops gracefully
    monitor_manager.stop()

@app.get("/")
def read_root():
    return {"message": "Welcome to Personal Work AI Brain API"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..services.monitor import monitor_manager
from ..core.config import settings
import os

router = APIRouter(prefix="/settings", tags=["settings"])

class SettingsUpdate(BaseModel):
    monitor_path: str

@router.get("/")
def get_settings():
    return {
        "monitor_path": monitor_manager.current_path,
        "is_monitoring": monitor_manager.is_running
    }

@router.post("/")
def update_settings(data: SettingsUpdate):
    # Validate path exists or can be created
    path = data.monitor_path
    if not os.path.isabs(path):
        # If relative, make it relative to the project root or backend dir
        # For simplicity, we suggest users provide absolute paths on Windows
        pass
    
    try:
        monitor_manager.update_path(path)
        # Update settings object so it's reflected in future requests
        settings.MONITOR_PATH = path
        return {"status": "success", "monitor_path": path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

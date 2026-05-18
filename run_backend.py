import subprocess
import time
import os
import sys

def start_backend():
    print("Starting FastAPI backend...")
    backend_process = subprocess.Popen(
        ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"],
        cwd="./backend"
    )
    return backend_process

def start_monitor():
    print("Starting file monitor...")
    # Use a separate script to run the monitor to avoid blocking
    monitor_process = subprocess.Popen(
        [sys.executable, "-c", "from app.services.monitor import start_monitor; start_monitor()"],
        cwd="./backend"
    )
    return monitor_process

if __name__ == "__main__":
    bp = start_backend()
    mp = start_monitor()
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("Shutting down...")
        bp.terminate()
        mp.terminate()

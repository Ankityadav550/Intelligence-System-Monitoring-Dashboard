from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime
import psutil
import time
import threading
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logs = []
MAX_LOGS = 10


# Response model for /status
class MonitorResponse(BaseModel):
    cpu: float
    disk: float
    memory: float


# Background monitoring function
def monitor_system():
    while True:
        cpu = psutil.cpu_percent(interval=1)
        disk = psutil.disk_usage('/').percent
        memory = psutil.virtual_memory().percent

        data = {
            "timestamp": datetime.now().strftime("%H:%M:%S"),
            "cpu": cpu,
            "disk": disk,
            "memory": memory
        }

        logs.append(data)

        # Keep only latest 10 logs
        if len(logs) > MAX_LOGS:
            logs.pop(0)

        print("updated:", data)
        print("logs size:", len(logs))

        time.sleep(5)


# Start background thread
threading.Thread(target=monitor_system, daemon=True).start()


# GET latest status (without timestamp)
@app.get("/status", response_model=MonitorResponse)
def status():
    if logs:
        return logs[-1]

    return {
        "cpu": 0,
        "disk": 0,
        "memory": 0
    }



@app.get("/data")
def status():
    if logs:
        return logs[-1]

    return {
        "time":0,
        "cpu": 0,
        "disk": 0,
        "memory": 0
    }


# GET all logs (with timestamp)
@app.get("/logs")
def get_logs():
    return logs
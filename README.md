# Intelligence-System-Monitoring-Dashboard

A simple system monitoring dashboard project (backend + frontend) — suitable for students.

## What this is
- Backend: a small FastAPI app that gathers CPU, memory, and disk usage and exposes simple endpoints.
- Frontend: a React + Vite dashboard that shows the monitoring data.

## Prerequisites
- Python 3.10+ installed
- Node.js and npm installed
- Git (optional)

## Quick setup (backend)
1. Open a terminal in the `backend` folder.
2. Create a virtual environment (optional but recommended):

	```powershell
	python -m venv .venv
	.\.venv\Scripts\Activate.ps1   # PowerShell
	```

3. Install Python dependencies:

	```powershell
	python -m pip install -r requirements.txt
	```

4. Start the backend server:

	```powershell
	python -m uvicorn monitor:app --reload
	```

5. Open the status endpoint in your browser: `http://127.0.0.1:8000/status`

## Quick setup (frontend)
1. Open a terminal in `frontend/react-dshbrd`.
2. Install node packages:

	```powershell
	npm install
	```

3. Start the dev server:

	```powershell
	npm run dev
	```

4. Open the frontend at `http://localhost:5173/`.

## Notes
- If `node_modules` or `.venv` are committed accidentally, add them to `.gitignore` and remove cached copies before committing.
- This README is intentionally simple so a beginner can follow the steps.

## Author
- Student project example

# VectorShift Frontend Technical Assessment (Ready-to-run)

This repo contains:
- `frontend/` — Create React App + ReactFlow pipeline builder
- `backend/` — FastAPI endpoint that counts nodes/edges and checks if the graph is a DAG

## Prereqs
- Node.js (v16+ recommended)
- Python 3.10+

## Run (backend)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Run (frontend)
```bash
cd frontend
npm i
npm start
```

Open `http://localhost:3000`.

## What’s implemented
- **Node abstraction:** a shared `BaseNode` that handles styling and handle rendering (so new nodes are fast to add)
- **Five extra nodes:** Delay, Transform, Merge, Condition, Logger
- **Text node logic:**
  - auto-resizes as you type
  - parses `{{variable}}` patterns and adds a left handle for each variable
- **Backend integration:** Submit sends nodes + edges to `/pipelines/parse` and shows an alert with `{num_nodes, num_edges, is_dag}`

## Notes
If your backend runs on a different URL, set:
```bash
REACT_APP_API_BASE=http://localhost:8000
```

from __future__ import annotations

from collections import defaultdict, deque
from typing import Any, Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="VectorShift Assessment Backend")

# Allow CRA dev server by default.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """Kahn's algorithm (topological sort). Returns True if graph has no cycle."""
    node_ids = {n.get("id") for n in nodes if n.get("id") is not None}

    adj: Dict[str, List[str]] = defaultdict(list)
    indegree: Dict[str, int] = {nid: 0 for nid in node_ids}

    for e in edges:
        src = e.get("source")
        tgt = e.get("target")
        if src not in node_ids or tgt not in node_ids:
            # Ignore dangling edges (frontend can be mid-edit)
            continue
        adj[src].append(tgt)
        indegree[tgt] += 1

    q = deque([nid for nid, deg in indegree.items() if deg == 0])
    visited = 0

    while q:
        nid = q.popleft()
        visited += 1
        for nxt in adj.get(nid, []):
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)

    return visited == len(node_ids)


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/pipelines/parse")
def parse_pipeline(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Expected shape:

    {
      "nodes": [...],
      "edges": [...]
    }

    Response:
    {num_nodes: int, num_edges: int, is_dag: bool}
    """

    nodes = payload.get("nodes") or []
    edges = payload.get("edges") or []

    # Keep it simple and robust against unexpected shapes.
    if not isinstance(nodes, list):
        nodes = []
    if not isinstance(edges, list):
        edges = []

    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag = _is_dag(nodes, edges)

    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}

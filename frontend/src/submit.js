const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8000';

export async function submitPipeline(nodes, edges) {
  const res = await fetch(`${API_BASE}/pipelines/parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Backend error (${res.status})`);
  }

  return res.json();
}

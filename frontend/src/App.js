import React, { useCallback, useMemo, useRef, useState } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { NODE_TYPES, PALETTE } from './flow/nodeRegistry';
import { initialNodes, initialEdges } from './flow/initial';
import { submitPipeline } from './submit';

function Toolbar({ onAddNode, onSubmit, status }) {
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="logo" />
        <div>
          <h1>Pipeline Builder</h1>
          <p>ReactFlow + reusable node abstraction</p>
        </div>
      </div>

      <div className="section">
        <div className="sectionTitle">Node palette</div>
        <div className="palette">
          {PALETTE.map((item) => (
            <button
              key={item.type}
              className="paletteBtn"
              onClick={() => onAddNode(item.type)}
              type="button"
            >
              {item.label}
              <span>{item.description}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="sectionTitle">Submit</div>
        <p className="hint">
          This sends your nodes + edges to the FastAPI backend and shows an alert with
          node/edge counts and whether the graph is a DAG.
        </p>
        <div className="ctaRow">
          <button className="primary" onClick={onSubmit} type="button">
            Submit pipeline
          </button>
        </div>
        {status ? (
          <div className={`status ${status.kind}`}>{status.message}</div>
        ) : null}
      </div>

      <div className="section">
        <div className="sectionTitle">Tips</div>
        <ul className="tips">
          <li>Drag nodes around and connect handles.</li>
          <li>Text node grows as you type.</li>
          <li>Use variables like <code>{{'{{query}}'}}</code> to auto-add handles.</li>
        </ul>
      </div>
    </div>
  );
}

function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [status, setStatus] = useState(null);
  const idRef = useRef(100);

  const nodeTypes = useMemo(() => NODE_TYPES, []);

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge({ ...connection, animated: true }, eds)),
    [setEdges]
  );

  const addNode = useCallback(
    (type) => {
      const id = `n${idRef.current++}`;
      const nextY = 80 + (idRef.current % 6) * 90;
      const nextX = 220 + (idRef.current % 3) * 280;

      const base = {
        id,
        type,
        position: { x: nextX, y: nextY },
        data: { label: type.toUpperCase() },
      };

      // friendlier defaults
      if (type === 'input') base.data = { label: 'Input', name: 'input', value: '' };
      if (type === 'output') base.data = { label: 'Output', name: 'output' };
      if (type === 'text') base.data = { label: 'Text', text: 'Hello {{input}}' };
      if (type === 'llm') base.data = { label: 'LLM', model: 'gpt-4o-mini', temperature: 0.4 };
      if (type === 'delay') base.data = { label: 'Delay', ms: 250 };
      if (type === 'transform') base.data = { label: 'Transform', expression: 'value.toUpperCase()' };
      if (type === 'merge') base.data = { label: 'Merge', strategy: 'concat' };
      if (type === 'condition') base.data = { label: 'Condition', rule: 'value.length > 0' };
      if (type === 'logger') base.data = { label: 'Logger', tag: 'debug' };

      setNodes((ns) => ns.concat(base));
    },
    [setNodes]
  );

  const onSubmit = useCallback(async () => {
    setStatus({ kind: 'pending', message: 'Submitting…' });
    try {
      const response = await submitPipeline(nodes, edges);
      const pretty = `Nodes: ${response.num_nodes}\nEdges: ${response.num_edges}\nDAG: ${response.is_dag ? 'Yes ✅' : 'No ❌'}`;
      alert(pretty);
      setStatus({ kind: 'ok', message: 'Submitted! Check the alert.' });
    } catch (e) {
      setStatus({ kind: 'bad', message: e.message || 'Something went wrong.' });
      alert(`Submit failed: ${e.message || 'Unknown error'}`);
    }
  }, [nodes, edges]);

  return (
    <div className="appShell">
      <Toolbar onAddNode={addNode} onSubmit={onSubmit} status={status} />

      <div className="canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
}

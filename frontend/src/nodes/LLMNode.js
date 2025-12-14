import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function LLMNode({ id, data }) {
  const update = useUpdateNodeData(id);

  const model = data?.model ?? 'gpt-4o-mini';
  const temperature = data?.temperature ?? 0.4;

  return (
    <BaseNode
      icon="🧠"
      title={data?.label || 'LLM'}
      subtitle="Takes prompt, returns text"
      handles={[
        { id: 'prompt', type: 'target', position: 'left', top: '35%' },
        { id: 'context', type: 'target', position: 'left', top: '65%' },
        { id: 'out', type: 'source', position: 'right' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Model</div>
        <input
          className="fieldInput"
          value={model}
          onChange={(e) => update({ model: e.target.value })}
          placeholder="gpt-4o-mini"
        />
      </label>

      <label className="field">
        <div className="fieldLabel">Temperature</div>
        <input
          className="fieldInput"
          type="number"
          min="0"
          max="2"
          step="0.1"
          value={temperature}
          onChange={(e) => update({ temperature: Number(e.target.value) })}
        />
      </label>

      <p className="tiny">
        This is a UI-only node for the assessment. It exists to show how quickly we can create
        nodes with the shared <strong>BaseNode</strong> layout.
      </p>
    </BaseNode>
  );
}

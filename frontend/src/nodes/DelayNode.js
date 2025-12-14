import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function DelayNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const ms = data?.ms ?? 250;

  return (
    <BaseNode
      icon="⏳"
      title={data?.label || 'Delay'}
      subtitle="Adds a pause"
      handles={[
        { id: 'in', type: 'target', position: 'left' },
        { id: 'out', type: 'source', position: 'right' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Milliseconds</div>
        <input
          className="fieldInput"
          type="number"
          min="0"
          step="50"
          value={ms}
          onChange={(e) => update({ ms: Number(e.target.value) })}
        />
      </label>
      <p className="tiny">Great for rate limits, retries, or just making demos feel real.</p>
    </BaseNode>
  );
}

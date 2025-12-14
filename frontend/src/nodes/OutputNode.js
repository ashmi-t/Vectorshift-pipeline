import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function OutputNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const name = data?.name ?? 'output';

  return (
    <BaseNode
      icon="✅"
      title={data?.label || 'Output'}
      subtitle="Consumes a value"
      handles={[{ id: 'in', type: 'target', position: 'left' }]}
    >
      <label className="field">
        <div className="fieldLabel">Name</div>
        <input
          className="fieldInput"
          value={name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. result"
        />
      </label>
      <p className="tiny">Wire something into <strong>in</strong> and give this output a label.</p>
    </BaseNode>
  );
}

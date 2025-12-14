import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function TransformNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const expression = data?.expression ?? 'value.toUpperCase()';

  return (
    <BaseNode
      icon="🧩"
      title={data?.label || 'Transform'}
      subtitle="Maps input -> output"
      handles={[
        { id: 'in', type: 'target', position: 'left' },
        { id: 'out', type: 'source', position: 'right' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Expression</div>
        <input
          className="fieldInput"
          value={expression}
          onChange={(e) => update({ expression: e.target.value })}
          placeholder="value => value.toUpperCase()"
        />
      </label>
      <p className="tiny">Think of <code>value</code> as the incoming payload.</p>
    </BaseNode>
  );
}

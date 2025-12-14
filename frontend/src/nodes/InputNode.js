import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function InputNode({ id, data }) {
  const update = useUpdateNodeData(id);

  const name = data?.name ?? 'input';
  const value = data?.value ?? '';

  return (
    <BaseNode
      icon="⬇️"
      title={data?.label || 'Input'}
      subtitle="Produces a value"
      handles={[{ id: 'out', type: 'source', position: 'right' }]}
    >
      <label className="field">
        <div className="fieldLabel">Name</div>
        <input
          className="fieldInput"
          value={name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. query"
        />
      </label>

      <label className="field">
        <div className="fieldLabel">Value</div>
        <input
          className="fieldInput"
          value={value}
          onChange={(e) => update({ value: e.target.value })}
          placeholder="optional default"
        />
      </label>
    </BaseNode>
  );
}

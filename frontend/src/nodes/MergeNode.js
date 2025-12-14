import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function MergeNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const strategy = data?.strategy ?? 'concat';

  return (
    <BaseNode
      icon="🧲"
      title={data?.label || 'Merge'}
      subtitle="Multiple inputs, one output"
      handles={[
        { id: 'a', type: 'target', position: 'left', top: '30%' },
        { id: 'b', type: 'target', position: 'left', top: '60%' },
        { id: 'out', type: 'source', position: 'right' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Strategy</div>
        <select
          className="fieldInput"
          value={strategy}
          onChange={(e) => update({ strategy: e.target.value })}
        >
          <option value="concat">Concat</option>
          <option value="json">JSON Object</option>
          <option value="latest">Latest wins</option>
        </select>
      </label>
      <p className="tiny">Use it to combine parallel branches back into one track.</p>
    </BaseNode>
  );
}

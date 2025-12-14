import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function LoggerNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const tag = data?.tag ?? 'debug';

  return (
    <BaseNode
      icon="📋"
      title={data?.label || 'Logger'}
      subtitle="Captures a value"
      handles={[
        { id: 'in', type: 'target', position: 'left' },
        { id: 'out', type: 'source', position: 'right' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Tag</div>
        <input
          className="fieldInput"
          value={tag}
          onChange={(e) => update({ tag: e.target.value })}
          placeholder="debug"
        />
      </label>
      <p className="tiny">Helpful when you want a checkpoint in the pipeline.</p>
    </BaseNode>
  );
}

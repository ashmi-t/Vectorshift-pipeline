import React from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

export default function ConditionNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const rule = data?.rule ?? 'value.length > 0';

  return (
    <BaseNode
      icon="🔀"
      title={data?.label || 'Condition'}
      subtitle="Routes based on a rule"
      handles={[
        { id: 'in', type: 'target', position: 'left' },
        { id: 'true', type: 'source', position: 'right', top: '35%' },
        { id: 'false', type: 'source', position: 'right', top: '65%' },
      ]}
    >
      <label className="field">
        <div className="fieldLabel">Rule</div>
        <input
          className="fieldInput"
          value={rule}
          onChange={(e) => update({ rule: e.target.value })}
          placeholder="value === 'ok'"
        />
      </label>
      <p className="tiny">
        If the rule passes, wire from <strong>true</strong>; otherwise from <strong>false</strong>.
      </p>
    </BaseNode>
  );
}

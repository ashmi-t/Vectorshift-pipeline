import React, { useEffect, useMemo, useRef } from 'react';
import BaseNode from './BaseNode';
import { useUpdateNodeData } from './nodeUtils';

const VAR_REGEX = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = new Set();
  if (!text) return [];
  let match;
  while ((match = VAR_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
}

export default function TextNode({ id, data }) {
  const update = useUpdateNodeData(id);
  const textareaRef = useRef(null);

  const text = data?.text ?? '';
  const vars = useMemo(() => extractVariables(text), [text]);

  // Part 3.1: grow/shrink the text area and node as you type.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(240, Math.max(68, el.scrollHeight))}px`;
  }, [text]);

  // Part 3.2: store vars in node data so submit payload includes them.
  useEffect(() => {
    update({ vars });
  }, [vars, update]);

  const handles = useMemo(() => {
    const base = [{ id: 'out', type: 'source', position: 'right' }];

    // Variable handles on the left, spaced evenly.
    const left = vars.map((v, idx) => {
      const top = `${20 + idx * 18}%`;
      return { id: v, type: 'target', position: 'left', top };
    });

    return left.concat(base);
  }, [vars]);

  return (
    <BaseNode
      icon="📝"
      title={data?.label || 'Text'}
      subtitle="Variables create handles"
      handles={handles}
    >
      <label className="field">
        <div className="fieldLabel">Text</div>
        <textarea
          ref={textareaRef}
          className="fieldTextarea"
          value={text}
          onChange={(e) => update({ text: e.target.value })}
          placeholder="Type text and include variables like {{myVar}}"
        />
      </label>

      {vars.length ? (
        <div className="chips">
          {vars.map((v) => (
            <span key={v} className="chip">
              {{/* show the variable in the same double-curly format */}}
              {'{{'}{v}{'}}'}
            </span>
          ))}
        </div>
      ) : (
        <p className="tiny">Tip: write <code>{{'{{input}}'}}</code> to auto-add a left handle.</p>
      )}
    </BaseNode>
  );
}

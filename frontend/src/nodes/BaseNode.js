import React from 'react';
import { Handle, Position } from 'reactflow';

/**
 * BaseNode
 * A tiny abstraction that keeps node layout, styles, and handle rendering consistent.
 *
 * Props:
 * - title, subtitle
 * - icon (emoji or short text)
 * - handles: Array<{ id, type: 'source'|'target', position: 'left'|'right'|'top'|'bottom', label? }>
 * - children: body content
 */
export default function BaseNode({ title, subtitle, icon, handles = [], children }) {
  return (
    <div className="node">
      <div className="nodeHeader">
        <div className="nodeIcon" aria-hidden>
          {icon}
        </div>
        <div className="nodeHeaderText">
          <div className="nodeTitle">{title}</div>
          {subtitle ? <div className="nodeSubtitle">{subtitle}</div> : null}
        </div>
      </div>

      <div className="nodeBody">{children}</div>

      {handles.map((h) => {
        const pos = {
          left: Position.Left,
          right: Position.Right,
          top: Position.Top,
          bottom: Position.Bottom,
        }[h.position];

        const style = h.position === 'left' || h.position === 'right'
          ? { top: h.top ?? '50%' }
          : { left: h.left ?? '50%' };

        return (
          <Handle
            key={h.id}
            id={h.id}
            type={h.type}
            position={pos}
            style={style}
            className={`handle handle-${h.type}`}
          />
        );
      })}
    </div>
  );
}

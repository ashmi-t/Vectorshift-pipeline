import { useCallback } from 'react';
import { useReactFlow } from 'reactflow';

export function useUpdateNodeData(id) {
  const { setNodes } = useReactFlow();

  return useCallback(
    (patch) => {
      setNodes((nodes) =>
        nodes.map((n) => {
          if (n.id !== id) return n;
          return { ...n, data: { ...n.data, ...patch } };
        })
      );
    },
    [id, setNodes]
  );
}

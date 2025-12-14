export const initialNodes = [
  {
    id: 'n1',
    type: 'input',
    position: { x: 50, y: 90 },
    data: { label: 'User Query', name: 'query', value: 'Summarize the key idea.' },
  },
  {
    id: 'n2',
    type: 'text',
    position: { x: 360, y: 60 },
    data: { label: 'Prompt', text: 'Write a response for {{query}} in 3 bullets.' },
  },
  {
    id: 'n3',
    type: 'llm',
    position: { x: 700, y: 80 },
    data: { label: 'LLM', model: 'gpt-4o-mini', temperature: 0.4 },
  },
  {
    id: 'n4',
    type: 'output',
    position: { x: 980, y: 110 },
    data: { label: 'Answer', name: 'result' },
  },
];

export const initialEdges = [
  { id: 'e1-2', source: 'n1', target: 'n2', sourceHandle: 'out', targetHandle: 'query' },
  { id: 'e2-3', source: 'n2', target: 'n3', sourceHandle: 'out', targetHandle: 'prompt' },
  { id: 'e3-4', source: 'n3', target: 'n4', sourceHandle: 'out', targetHandle: 'in' },
];

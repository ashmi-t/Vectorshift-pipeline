import InputNode from '../nodes/InputNode';
import OutputNode from '../nodes/OutputNode';
import LLMNode from '../nodes/LLMNode';
import TextNode from '../nodes/TextNode';

// demo nodes (Part 1)
import DelayNode from '../nodes/DelayNode';
import TransformNode from '../nodes/TransformNode';
import MergeNode from '../nodes/MergeNode';
import ConditionNode from '../nodes/ConditionNode';
import LoggerNode from '../nodes/LoggerNode';

export const NODE_TYPES = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  delay: DelayNode,
  transform: TransformNode,
  merge: MergeNode,
  condition: ConditionNode,
  logger: LoggerNode,
};

export const PALETTE = [
  {
    type: 'input',
    label: 'Input',
    description: 'Starts a pipeline with a named value',
  },
  {
    type: 'text',
    label: 'Text',
    description: 'Editable text with variable handles like {{myVar}}',
  },
  {
    type: 'llm',
    label: 'LLM',
    description: 'Pretend LLM call (prompt + settings)',
  },
  {
    type: 'transform',
    label: 'Transform',
    description: 'Maps one value into another',
  },
  {
    type: 'condition',
    label: 'Condition',
    description: 'Branch based on a simple rule',
  },
  {
    type: 'merge',
    label: 'Merge',
    description: 'Combines multiple inputs into one output',
  },
  {
    type: 'delay',
    label: 'Delay',
    description: 'Waits N ms before passing through',
  },
  {
    type: 'logger',
    label: 'Logger',
    description: 'Captures a value for debugging',
  },
  {
    type: 'output',
    label: 'Output',
    description: 'Ends a pipeline with a named sink',
  },
];

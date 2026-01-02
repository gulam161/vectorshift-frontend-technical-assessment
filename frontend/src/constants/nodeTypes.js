export const NODE_TYPES = {
  CUSTOM_INPUT: 'customInput',
  CUSTOM_OUTPUT: 'customOutput',
  TEXT: 'text',
  LLM: 'llm',
  CONDITION: 'condition',
  MATH: 'math',
  TRANSFORM: 'transform',
  FILTER: 'filter',
  MERGE: 'merge',
};

export const NODE_LABELS = {
  [NODE_TYPES.CUSTOM_INPUT]: 'Input',
  [NODE_TYPES.CUSTOM_OUTPUT]: 'Output',
  [NODE_TYPES.TEXT]: 'Text',
  [NODE_TYPES.LLM]: 'LLM',
  [NODE_TYPES.CONDITION]: 'Condition',
  [NODE_TYPES.MATH]: 'Math',
  [NODE_TYPES.TRANSFORM]: 'Transform',
  [NODE_TYPES.FILTER]: 'Filter',
  [NODE_TYPES.MERGE]: 'Merge',
};

export const NODE_DESCRIPTIONS = {
  [NODE_TYPES.CUSTOM_INPUT]: 'Pass data of different types into your workflow.',
  [NODE_TYPES.CUSTOM_OUTPUT]: 'Receive and display the final results of your workflow.',
};

// Node type to component mapping
export const createNodeTypesMap = (nodeComponents) => {
  return {
    [NODE_TYPES.CUSTOM_INPUT]: nodeComponents.InputNode,
    [NODE_TYPES.LLM]: nodeComponents.LLMNode,
    [NODE_TYPES.CUSTOM_OUTPUT]: nodeComponents.OutputNode,
    [NODE_TYPES.TEXT]: nodeComponents.TextNode,
    [NODE_TYPES.CONDITION]: nodeComponents.ConditionNode,
    [NODE_TYPES.MATH]: nodeComponents.MathNode,
    [NODE_TYPES.TRANSFORM]: nodeComponents.TransformNode,
    [NODE_TYPES.FILTER]: nodeComponents.FilterNode,
    [NODE_TYPES.MERGE]: nodeComponents.MergeNode,
  };
};


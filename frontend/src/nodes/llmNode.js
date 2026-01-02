import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      inputHandles={[
        { id: `${id}-system`, style: { top: '33%' } },
        { id: `${id}-prompt`, style: { top: '67%' } }
      ]}
      outputHandles={[{ id: `${id}-response` }]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ color: '#6b7280', fontSize: '13px' }}>This is a LLM.</div>
    </BaseNode>
  );
}

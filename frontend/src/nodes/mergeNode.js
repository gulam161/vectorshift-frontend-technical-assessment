import { BaseNode } from './baseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      inputHandles={[
        { id: `${id}-input1`, style: { top: '25%' } },
        { id: `${id}-input2`, style: { top: '50%' } },
        { id: `${id}-input3`, style: { top: '75%' } }
      ]}
      outputHandles={[{ id: `${id}-merged` }]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ fontSize: '13px', color: '#6b7280' }}>
        Combines multiple inputs into a single output.
      </div>
    </BaseNode>
  );
}


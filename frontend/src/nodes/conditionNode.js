import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { inputStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';

export const ConditionNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || '');

  useEffect(() => {
    updateNodeField(id, 'condition', condition);
  }, [condition, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      inputHandles={[
        { id: `${id}-input`, style: { top: '50%' } }
      ]}
      outputHandles={[
        { id: `${id}-true`, style: { top: '33%' } },
        { id: `${id}-false`, style: { top: '67%' } }
      ]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Condition:</span>
          <input
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            placeholder="e.g., value > 10"
            style={inputStyles.base}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          />
        </label>
      </div>
    </BaseNode>
  );
}


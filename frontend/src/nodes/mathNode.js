import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { selectStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';

export const MathNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [operation, setOperation] = useState(data?.operation || 'add');

  useEffect(() => {
    updateNodeField(id, 'operation', operation);
  }, [operation, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Math"
      inputHandles={[
        { id: `${id}-a`, style: { top: '33%' } },
        { id: `${id}-b`, style: { top: '67%' } }
      ]}
      outputHandles={[{ id: `${id}-result` }]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Operation:</span>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            style={selectStyles}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          >
            <option value="add">Add (+)</option>
            <option value="subtract">Subtract (-)</option>
            <option value="multiply">Multiply (×)</option>
            <option value="divide">Divide (÷)</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}


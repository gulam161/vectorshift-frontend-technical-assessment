import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { selectStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';

export const TransformNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');

  useEffect(() => {
    updateNodeField(id, 'transformType', transformType);
  }, [transformType, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[{ id: `${id}-output` }]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Transform:</span>
          <select
            value={transformType}
            onChange={(e) => setTransformType(e.target.value)}
            style={selectStyles}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          >
            <option value="uppercase">Uppercase</option>
            <option value="lowercase">Lowercase</option>
            <option value="capitalize">Capitalize</option>
            <option value="reverse">Reverse</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}


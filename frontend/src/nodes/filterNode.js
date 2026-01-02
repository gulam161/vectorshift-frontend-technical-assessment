import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { inputStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [filterCriteria, setFilterCriteria] = useState(data?.filterCriteria || '');

  useEffect(() => {
    updateNodeField(id, 'filterCriteria', filterCriteria);
  }, [filterCriteria, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[
        { id: `${id}-matched`, style: { top: '33%' } },
        { id: `${id}-filtered`, style: { top: '67%' } }
      ]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Filter Criteria:</span>
          <input
            type="text"
            value={filterCriteria}
            onChange={(e) => setFilterCriteria(e.target.value)}
            placeholder="e.g., contains 'test'"
            style={inputStyles.base}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          />
        </label>
      </div>
    </BaseNode>
  );
}


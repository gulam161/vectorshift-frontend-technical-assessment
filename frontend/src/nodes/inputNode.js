import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { inputStyles, selectStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';
import { NODE_DESCRIPTIONS, NODE_TYPES } from '../constants/nodeTypes';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  useEffect(() => {
    updateNodeField(id, 'inputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'inputType', inputType);
  }, [inputType, id, updateNodeField]);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      description={NODE_DESCRIPTIONS[NODE_TYPES.CUSTOM_INPUT]}
      outputHandles={[{ id: `${id}-value` }]}
      style={{ backgroundColor: '#ffffff' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Name:</span>
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange}
            style={inputStyles.base}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          />
        </label>
        <label style={labelStyles.container}>
          <span style={labelStyles.base}>Type:</span>
          <select 
            value={inputType} 
            onChange={handleTypeChange}
            style={selectStyles}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}

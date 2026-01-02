import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { inputStyles, selectStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';
import { NODE_DESCRIPTIONS, NODE_TYPES } from '../constants/nodeTypes';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  useEffect(() => {
    updateNodeField(id, 'outputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputType', outputType);
  }, [outputType, id, updateNodeField]);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      description={NODE_DESCRIPTIONS[NODE_TYPES.CUSTOM_OUTPUT]}
      inputHandles={[{ id: `${id}-value` }]}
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
            value={outputType} 
            onChange={handleTypeChange}
            style={selectStyles}
            onFocus={createFocusHandler()}
            onBlur={createBlurHandler()}
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}

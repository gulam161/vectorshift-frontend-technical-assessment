import { useState, useEffect, useRef, useMemo } from 'react';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { extractVariables } from '../utils/extractVariables';
import { textareaStyles, labelStyles } from '../constants/styles';
import { createFocusHandler, createBlurHandler } from '../utils/inputHandlers';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef(null);
  const prevTextRef = useRef('');
  const prevVariablesRef = useRef('');
  
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeHeight, setNodeHeight] = useState(80);
  const [nodeWidth, setNodeWidth] = useState(200);
  
  // Memoize variables to prevent unnecessary re-renders
  const variables = useMemo(() => extractVariables(currText), [currText]);
  const variablesString = useMemo(() => variables.join(','), [variables]);

  // Update store only when text actually changes
  useEffect(() => {
    if (prevTextRef.current !== currText) {
      prevTextRef.current = currText;
      updateNodeField(id, 'text', currText);
    }
  }, [currText, id, updateNodeField]);

  // Update store only when variables actually change
  useEffect(() => {
    if (prevVariablesRef.current !== variablesString) {
      prevVariablesRef.current = variablesString;
      updateNodeField(id, 'variables', variables);
    }
  }, [variablesString, id, updateNodeField, variables]);

  // Auto-resize textarea and update node dimensions
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const newHeight = Math.max(80, Math.min(300, scrollHeight + 40));
      
      // Adjust width based on content
      const lines = currText.split('\n');
      const maxLineLength = lines.length > 0 ? Math.max(...lines.map(line => line.length)) : 0;
      const newWidth = Math.max(200, Math.min(400, maxLineLength * 8 + 40));
      
      // Only update if dimensions actually changed
      if (newHeight !== nodeHeight) {
        setNodeHeight(newHeight);
      }
      if (newWidth !== nodeWidth) {
        setNodeWidth(newWidth);
      }
    }
  }, [currText, nodeHeight, nodeWidth]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Create input handles for each variable
  const inputHandles = variables.map((varName, index) => ({
    id: `${id}-${varName}`,
    style: { top: `${((index + 1) * 100) / (variables.length + 1)}%` }
  }));

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      inputHandles={inputHandles}
      outputHandles={[{ id: `${id}-output` }]}
      style={{ 
        backgroundColor: '#ffffff',
        width: nodeWidth,
        minHeight: nodeHeight
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={labelStyles.base}>Text:</label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text. Use {{variable}} for variables."
          style={textareaStyles}
          onFocus={createFocusHandler()}
          onBlur={createBlurHandler()}
        />
        {variables.length > 0 && (
          <div style={{ 
            fontSize: '11px', 
            color: '#6b7280', 
            marginTop: '4px',
            fontStyle: 'italic'
          }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
}

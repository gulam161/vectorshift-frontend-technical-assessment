import { Handle, Position } from 'reactflow';
import { nodeStyles } from '../constants/styles';

export const BaseNode = ({ 
  id, 
  data, 
  title,
  description,
  children,
  inputHandles = [],
  outputHandles = [],
  className = '',
  style = {}
}) => {

  const defaultStyle = {
    ...nodeStyles.base,
    ...style
  };

  return (
    <div className={`base-node ${className}`} style={defaultStyle}>
      {/* Input Handles */}
      {inputHandles.map((handle, index) => (
        <Handle
          key={handle.id || `input-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={handle.style || { top: `${((index + 1) * 100) / (inputHandles.length + 1)}%` }}
        />
      ))}

      {/* Node Header */}
      {title && (
        <div style={{
          marginBottom: '12px'
        }}>
          <div style={{
            ...nodeStyles.header,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: description ? '4px' : '0'
          }}>
            <span>{title}</span>
            {outputHandles.length > 0 && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: 'auto' }}>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </div>
          {description && (
            <div style={nodeStyles.description}>
              {description}
            </div>
          )}
        </div>
      )}

      {/* Node Content */}
      <div style={nodeStyles.content}>
        {children}
      </div>

      {/* Output Handles */}
      {outputHandles.map((handle, index) => (
        <Handle
          key={handle.id || `output-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={handle.style || { top: `${((index + 1) * 100) / (outputHandles.length + 1)}%` }}
        />
      ))}
    </div>
  );
};


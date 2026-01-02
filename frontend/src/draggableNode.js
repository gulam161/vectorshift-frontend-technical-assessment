import { useState } from 'react';
import { getNodeIcon } from './constants/icons';
import { cardStyles } from './constants/styles';

export const DraggableNode = ({ type, label }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => {
          event.target.style.cursor = 'grab';
        }}
        onMouseEnter={(e) => {
          setIsHovered(true);
          e.currentTarget.style.cursor = 'grab';
        }}
        onMouseLeave={(e) => {
          setIsHovered(false);
          e.currentTarget.style.cursor = 'grab';
        }}
        style={{ 
          ...cardStyles.base,
          ...(isHovered ? cardStyles.hover : cardStyles.default)
        }} 
        draggable
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flex: '1'
        }}>
          {getNodeIcon(type)}
        </div>
        <span style={cardStyles.label}>
          {label}
        </span>
      </div>
    );
  };
  
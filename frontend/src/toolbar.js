import { DraggableNode } from './draggableNode';
import { colors } from './constants/colors';

export const PipelineToolbar = () => {

    return (
        <div style={{ 
          padding: '20px', 
          backgroundColor: colors.background.toolbar, 
          borderBottom: `1px solid ${colors.border.default}`
        }}>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '12px',
              alignItems: 'flex-start'
            }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='condition' label='Condition' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='merge' label='Merge' />
            </div>
        </div>
    );
};

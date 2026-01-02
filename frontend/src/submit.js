import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { ResultModal } from './resultModal';
import { buttonStyles } from './constants/styles';
import { colors } from './constants/colors';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const pipelineData = {
        nodes: nodes,
        edges: edges
      };

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const resultData = await response.json();
      setResult(resultData);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert('Error submitting pipeline. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      backgroundColor: colors.background.submit,
      borderTop: `1px solid ${colors.border.default}`
    }}>
      <button 
        type="button"
        onClick={handleSubmit}
        disabled={isLoading}
        style={{
          ...buttonStyles.primary,
          ...(isLoading ? buttonStyles.disabled : {}),
          backgroundColor: isLoading ? colors.button.disabled : colors.purple.primary,
        }}
        onMouseEnter={(e) => {
          if (!isLoading) {
            Object.assign(e.target.style, buttonStyles.hover);
            e.target.style.backgroundColor = colors.purple.dark;
          }
        }}
        onMouseLeave={(e) => {
          if (!isLoading) {
            e.target.style.backgroundColor = colors.purple.primary;
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
          }
        }}
      >
        {isLoading ? 'Processing...' : 'Submit Pipeline'}
      </button>
      <ResultModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        result={result}
      />
    </div>
  );
}

import { colors } from "./constants/colors";

export const ResultModal = ({ isOpen, onClose, result }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '400px',
          width: '90%',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ marginTop: 0, marginBottom: '20px', color: '#333' }}>
          Pipeline Analysis Results
        </h2>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '8px 0',
            borderBottom: '1px solid #e0e0e0'
          }}>
            <span style={{ fontWeight: '500', color: '#666' }}>Number of Nodes:</span>
            <span style={{ fontWeight: '600', color: '#1976d2' }}>{result?.num_nodes || 0}</span>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '8px 0',
            borderBottom: '1px solid #e0e0e0'
          }}>
            <span style={{ fontWeight: '500', color: '#666' }}>Number of Edges:</span>
            <span style={{ fontWeight: '600', color: '#1976d2' }}>{result?.num_edges || 0}</span>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '8px 0'
          }}>
            <span style={{ fontWeight: '500', color: '#666' }}>Is DAG:</span>
            <span style={{ 
              fontWeight: '600', 
              color: result?.is_dag ? '#4caf50' : '#f44336'
            }}>
              {result?.is_dag ? 'Yes ✓' : 'No ✗'}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#fff',
            backgroundColor: colors.purple.primary,
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = colors.purple.dark}
          onMouseLeave={(e) => e.target.style.backgroundColor = colors.purple.dark}
        >
          Close
        </button>
      </div>
    </div>
  );
};


# VectorShift Frontend Technical Assessment

A pipeline builder application built with React and FastAPI, allowing users to create, connect, and analyze workflow nodes in a visual interface.

## Features

### Part 1: Node Abstraction ✅
- **BaseNode Component**: Reusable abstraction for all node types, reducing code duplication
- **9 Node Types**: 
  - Input, Output, Text, LLM (original)
  - Condition, Math, Transform, Filter, Merge (new)
- **Consistent Styling**: All nodes use the same base component with customizable props

### Part 2: Styling ✅
- **Modern UI**: Clean, professional design with purple-themed borders
- **Responsive Cards**: Toolbar cards with icons and hover effects
- **Unified Design**: Consistent color scheme and typography throughout

### Part 3: Text Node Logic ✅
- **Dynamic Sizing**: Text node automatically adjusts width and height based on content
- **Variable Parsing**: Detects `{{ variable }}` syntax and creates input handles dynamically
- **Real-time Updates**: Variables are extracted and displayed as the user types

### Part 4: Backend Integration ✅
- **Pipeline Analysis**: Sends pipeline data to backend for analysis
- **DAG Detection**: Checks if the pipeline forms a Directed Acyclic Graph
- **Results Modal**: Displays node count, edge count, and DAG status in a user-friendly modal

## Tech Stack

### Frontend
- **React 18.2.0**: UI framework
- **React Flow 11.8.3**: Node-based workflow visualization
- **Zustand 4.4.7**: State management
- **JavaScript/ES6+**: Programming language

### Backend
- **Python 3.12+**: Programming language
- **FastAPI 0.104.1**: Web framework
- **Uvicorn**: ASGI server
- **Pydantic 2.5.0**: Data validation

## Project Structure

```
frontend_technical_assessment/
├── frontend/
│   ├── src/
│   │   ├── constants/          # Centralized constants
│   │   │   ├── colors.js       # Color theme
│   │   │   ├── icons.js        # Node icons
│   │   │   ├── styles.js       # Reusable styles
│   │   │   └── nodeTypes.js    # Node type constants
│   │   ├── utils/              # Utility functions
│   │   │   ├── extractVariables.js
│   │   │   └── inputHandlers.js
│   │   ├── nodes/              # Node components
│   │   │   ├── baseNode.js     # Base abstraction
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── textNode.js
│   │   │   ├── llmNode.js
│   │   │   ├── conditionNode.js
│   │   │   ├── mathNode.js
│   │   │   ├── transformNode.js
│   │   │   ├── filterNode.js
│   │   │   └── mergeNode.js
│   │   ├── App.js
│   │   ├── store.js            # Zustand store
│   │   ├── ui.js               # React Flow canvas
│   │   ├── toolbar.js          # Node toolbar
│   │   ├── submit.js           # Submit button
│   │   └── resultModal.js      # Results display
│   └── package.json
├── backend/
│   ├── main.py                 # FastAPI application
│   └── requirements.txt
└── README.md
```

## Installation

### Prerequisites
- Node.js 16+ and npm
- Python 3.12+
- pip

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

Or use a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Running the Application

### Start the Backend

1. Navigate to the backend directory:
```bash
cd backend
```

2. Start the FastAPI server:
```bash
uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

- API Documentation: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/`

### Start the Frontend

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## Usage

### Creating a Pipeline

1. **Add Nodes**: Drag nodes from the toolbar onto the canvas
2. **Connect Nodes**: Click and drag from output handles to input handles
3. **Configure Nodes**: 
   - Input/Output nodes: Set name and type
   - Text node: Enter text, use `{{ variable }}` to create dynamic inputs
   - Other nodes: Configure their specific settings
4. **Submit**: Click "Submit Pipeline" to analyze the pipeline

### Text Node Variables

In the Text node, you can use the `{{ variable }}` syntax to create dynamic input handles:

- Example: `Hello {{ name }}, your score is {{ score }}`
- This creates two input handles: `name` and `score`
- The node automatically resizes based on content

### Pipeline Analysis

When you submit a pipeline, the backend analyzes:
- **Number of Nodes**: Total nodes in the pipeline
- **Number of Edges**: Total connections between nodes
- **Is DAG**: Whether the pipeline forms a Directed Acyclic Graph (no cycles)

## API Endpoints

### POST `/pipelines/parse`

Analyzes a pipeline and returns statistics.

**Request Body:**
```json
{
  "nodes": [
    {
      "id": "text-1",
      "type": "text",
      "position": { "x": 100, "y": 100 },
      "data": {}
    }
  ],
  "edges": [
    {
      "source": "input-1",
      "target": "text-1",
      "sourceHandle": "input-1-value",
      "targetHandle": "text-1-input"
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

## Code Organization

### Constants
All constants are centralized in the `/constants` folder:
- **colors.js**: Color theme for consistent styling
- **icons.js**: SVG icons for all node types
- **styles.js**: Reusable style objects
- **nodeTypes.js**: Node type constants and mappings

### Utilities
Reusable utility functions in `/utils`:
- **extractVariables.js**: Parses `{{ variable }}` syntax from text
- **inputHandlers.js**: Creates focus/blur handlers for inputs

### Node Components
All nodes extend the `BaseNode` component, which provides:
- Consistent styling
- Handle management
- Title and description support
- Customizable props

## Development

### Adding New Node Types

1. Create a new file in `frontend/src/nodes/`
2. Import and use `BaseNode` component
3. Add the node to `ui.js` nodeTypes mapping
4. Add icon to `constants/icons.js`
5. Add to toolbar in `toolbar.js`

Example:
```javascript
import { BaseNode } from './baseNode';

export const MyNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="My Node"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[{ id: `${id}-output` }]}
    >
      {/* Node content */}
    </BaseNode>
  );
};
```

## Troubleshooting

### Backend Issues

- **Port already in use**: Change the port in uvicorn command: `uvicorn main:app --reload --port 8001`
- **CORS errors**: Ensure backend is running and CORS is configured for `http://localhost:3000`

### Frontend Issues

- **Dependencies not installed**: Run `npm install` in the frontend directory
- **Build errors**: Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Stopping the Backend

If the backend is running in the background:
```bash
# Find the process
ps aux | grep uvicorn

# Kill the process
kill <process_id>

# Or kill all uvicorn processes
pkill -f uvicorn
```

## License

This project was created as part of the VectorShift Frontend Technical Assessment.


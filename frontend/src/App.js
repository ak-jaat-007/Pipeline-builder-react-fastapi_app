import { useState, useCallback } from 'react';
import ReactFlow, { Controls, Background, applyNodeChanges, applyEdgeChanges, addEdge } from 'reactflow';
import 'reactflow/dist/style.css';

// Import all node components
import InputNode from './nodes/inputNode';
import LLMNode from './nodes/llmNode';
import OutputNode from './nodes/outputNode';
import TextNode from './nodes/textNode';
import EmailNode from './nodes/EmailNode';
import FilterNode from './nodes/FilterNode';
import CsvNode from './nodes/CsvNode';
import SentimentNode from './nodes/SentimentNode';
import WebhookNode from './nodes/WebhookNode';

import UI from './ui';

const nodeTypes = {
  input: InputNode,
  llm: LLMNode,
  output: OutputNode,
  text: TextNode,
  email: EmailNode,
  filter: FilterNode,
  csv: CsvNode,
  sentiment: SentimentNode,
  webhook: WebhookNode,
};

function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: '#6366f1' } }, eds)),
    []
  );

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', overflow: 'hidden' }}>
      <UI nodes={nodes} edges={edges} setNodes={setNodes} />
      <div style={{ flex: 1, height: '100%' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          proOptions={{ hideAttribution: true }}
          fitView
        >
          <Controls style={{ background: '#1e263a', border: 'none', borderRadius: '12px' }} />
          <Background color="#1e293b" gap={20} />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
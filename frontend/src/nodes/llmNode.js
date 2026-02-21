// /frontend/src/nodes/LLMNode.js

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode'; // Import our new abstraction

const LLMNode = ({ data }) => {
  return (
    <BaseNode title="LLM">
      {/* This node has two handles, one on the left (target)
        and one on the right (source).
      */}
      LLM
      <Handle
        type="target"
        position={Position.Left}
        id="llm-prompt"
        style={{ background: '#555' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="llm-response"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(LLMNode);
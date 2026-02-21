// /frontend/src/nodes/InputNode.js

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode'; // Import our new abstraction

const InputNode = ({ data }) => {
  return (
    <BaseNode title="Input">
      {/* The content of the node (the "Text" string)
        and the Handle are passed as children to BaseNode.
      */}
      Text
      <Handle
        type="source"
        position={Position.Right}
        id="input-value"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(InputNode);
// /frontend/src/nodes/OutputNode.js

import { memo } from 'react';
import { Handle, Position} from 'reactflow';
import BaseNode from './BaseNode'; // Import our new abstraction

const OutputNode = ({ data }) => {
  return (
    <BaseNode title="Output">
      {/* This node only has a target handle on the left.
      */}
      Text
      <Handle
        type="target"
        position={Position.Left}
        id="output-value"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(OutputNode);
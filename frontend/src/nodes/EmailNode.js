// /frontend/src/nodes/EmailNode.js
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

const EmailNode = ({ data }) => {
  return (
    <BaseNode title="Email">
      Send Email
      <Handle
        type="target"
        position={Position.Left}
        id="email-input"
        style={{ background: '#555' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="email-status"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(EmailNode);
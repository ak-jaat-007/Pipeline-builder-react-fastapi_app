// /frontend/src/nodes/WebhookNode.js
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

const WebhookNode = ({ data }) => {
  return (
    <BaseNode title="Webhook">
      Receive Data
      <Handle
        type="target"
        position={Position.Left}
        id="webhook-input"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(WebhookNode);
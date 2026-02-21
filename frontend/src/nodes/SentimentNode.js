// /frontend/src/nodes/SentimentNode.js
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

const SentimentNode = ({ data }) => {
  return (
    <BaseNode title="Sentiment Analysis">
      Analyze Sentiment
      <Handle
        type="target"
        position={Position.Left}
        id="sentiment-input"
        style={{ background: '#555' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="sentiment-output"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(SentimentNode);
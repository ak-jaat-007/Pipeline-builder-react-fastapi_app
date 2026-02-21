// /frontend/src/nodes/CsvNode.js
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

const CsvNode = ({ data }) => {
  return (
    <BaseNode title="Load CSV">
      Read CSV File
      <Handle
        type="source"
        position={Position.Right}
        id="csv-output"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(CsvNode);
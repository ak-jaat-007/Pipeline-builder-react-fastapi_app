// /frontend/src/nodes/FilterNode.js
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

const FilterNode = ({ data }) => {
  return (
    <BaseNode title="Filter Data">
      Filter
      <Handle
        type="target"
        position={Position.Left}
        id="filter-input"
        style={{ background: '#555' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="filter-output"
        style={{ background: '#555' }}
      />
    </BaseNode>
  );
};

export default memo(FilterNode);
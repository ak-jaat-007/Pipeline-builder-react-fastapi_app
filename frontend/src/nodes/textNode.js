// /frontend/src/nodes/TextNode.js

import { memo, useState, useEffect, useCallback } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { Textarea } from '@chakra-ui/react';
import TextareaAutosize from 'react-textarea-autosize';
import BaseNode from './BaseNode';

// Regex to find all instances of {{variableName}}
const variableRegex = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;

const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();
  const [text, setText] = useState(data.text || 'Try typing {{input}}');
  const [variables, setVariables] = useState([]); // Start with empty

  // This is the new, combined effect hook
  useEffect(() => {
    const matches = [...text.matchAll(variableRegex)];
    const newVariables = Array.from(new Set(matches.map(match => match[1])));

    // We must use the function-form of setVariables to get the previous state
    setVariables(prevVariables => {
      // Compare the old and new variables
      const sortedPrev = [...prevVariables].sort();
      const sortedNew = [...newVariables].sort();

      // Only update state and node internals if the variables have changed
      if (JSON.stringify(sortedPrev) !== JSON.stringify(sortedNew)) {
        // This is the crucial part:
        // We call this to force React Flow to re-scan the node for handles
        updateNodeInternals(id);
        // And we return the new state
        return newVariables;
      }
      
      // Otherwise, return the old state to prevent an infinite loop
      return prevVariables;
    });
  }, [text, id, updateNodeInternals]); // Dependencies

  // Handle the text area change
  const onChange = useCallback((evt) => {
    setText(evt.target.value);
  }, []);

  return (
    <BaseNode title="Text">
      <Textarea
        as={TextareaAutosize}
        minRows={1}
        variant="outline"
        borderColor="gray.300"
        bg="white"
        size="sm"
        fontSize="sm"
        value={text}
        onChange={onChange}
      />
      
      {/* The original output handle on the right */}
      <Handle
        type="source"
        position={Position.Right}
        id="text-output"
        style={{ background: '#555' }}
      />
      
      {/* Dynamically create handles on the left for each variable */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={variable} // The ID must be the variable name
          style={{ 
            background: '#555',
            // Stagger the handles vertically
            // Start 40px from the top, then 20px for each new one
            top: `${40 + (index * 20)}px` 
          }}
        />
      ))}
    </BaseNode>
  );
};

export default memo(TextNode);
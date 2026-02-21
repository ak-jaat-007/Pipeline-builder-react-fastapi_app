// /frontend/src/ui.js

import { useCallback } from 'react';
import { Button, Box, VStack, Heading, Divider, Text } from '@chakra-ui/react';
import { SubmitButton } from './submit';

let id = 0;
const getNodeID = () => `node_${id++}`;

const UI = ({ nodes, edges, setNodes }) => {
  const addNode = useCallback(
    (nodeType) => {
      const newNode = {
        id: getNodeID(),
        type: nodeType,
        position: {
          x: Math.random() * 400,
          y: Math.random() * 400,
        },
        data: {},
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

const nodeButtonProps = {
  variant: 'outline',
  justifyContent: 'flex-start',
  size: 'md',
  fontSize: '14px',
  fontWeight: '600',
  borderRadius: '12px',
  borderColor: 'gray.200',
  bg: 'white',
  _hover: {
    bg: 'gray.50',
    borderColor: 'brand.500',
    transform: 'translateX(3px)',
  },
  _active: {
    bg: 'gray.100',
    transform: 'scale(0.98)',
  },
  transition: 'all 0.2s ease',
};

  return (
    <Box
      w="240px"
      h="100vh"
      bg="white"
      borderRight="1px solid"
      borderColor="gray.200"
      px={6}
      py={8}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      {/* TOP */}
      <Box>
        <SubmitButton
          nodes={nodes}
          edges={edges}
          props={{
            colorScheme: 'brand',
            size: 'md',
            width: '100%',
          }}
        />

        <Divider my={6} />

        <Heading
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.08em"
          color="dark-Green"
          mb={4}
        >
          Nodes
        </Heading>

        <VStack align="stretch" spacing={2}>
          <Button {...nodeButtonProps} onClick={() => addNode('input')} borderLeft="4px solid" borderLeftColor="brand.500">Input Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('llm')} borderLeft="4px solid" borderLeftColor="brand.500">LLM Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('output')} borderLeft="4px solid" borderLeftColor="brand.500">Output Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('text')} borderLeft="4px solid" borderLeftColor="brand.500">Text Node</Button>
        </VStack>
      </Box>

      {/* BOTTOM */}
      <Box>
        <Divider mb={6} />

        <Heading
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.08em"
          color="Dark-Green"
          mb={4}
        >
          New
        </Heading>

        <VStack align="stretch" spacing={2}>
          <Button {...nodeButtonProps} onClick={() => addNode('email')} borderLeft="4px solid" borderLeftColor="brand.500">Email Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('filter')}borderLeft="4px solid" borderLeftColor="brand.500">Filter Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('csv')} borderLeft="4px solid" borderLeftColor="brand.500">CSV Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('sentiment')} borderLeft="4px solid" borderLeftColor="brand.500">Sentiment Node</Button>
          <Button {...nodeButtonProps} onClick={() => addNode('webhook')} borderLeft="4px solid" borderLeftColor="brand.500">Webhook Node</Button>
        </VStack>
      </Box>
    </Box>
  );
};

export default UI;
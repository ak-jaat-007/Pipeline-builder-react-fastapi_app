// /frontend/src/submit.js

import {
  Button,
  Box,
  Text,
  VStack,
  Badge,
  Divider,
  Portal,
} from '@chakra-ui/react';
import { useState, useCallback } from 'react';

const API_URL = 'http://127.0.0.1:8000/pipelines/parse';

export const SubmitButton = ({ nodes, edges, props }) => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onClick = useCallback(async () => {
    const payload = { nodes, edges };

    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert(`Error submitting pipeline: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [nodes, edges]);

  return (
    <>
      <Button
        size="md"
        w="100%"
        borderRadius="lg"
        fontSize="sm"
        fontWeight="600"
        colorScheme="brand"
        isLoading={loading}
        onClick={onClick}
        {...props}
      >
        Analyze Pipeline
      </Button>

      {result && (
        <Portal>
          <Box
            position="fixed"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            bg="white"
            borderRadius="xl"
            boxShadow="2xl"
            p={6}
            minW="320px"
            zIndex={2000}
          >
            <VStack align="start" spacing={4}>
              <Text fontWeight="bold">Pipeline Analysis</Text>

              <Divider />

              <Text fontSize="sm">
                Total Nodes: <strong>{result.num_nodes}</strong>
              </Text>

              <Text fontSize="sm">
                Total Edges: <strong>{result.num_edges}</strong>
              </Text>

              <Badge
                colorScheme={result.is_dag ? 'green' : 'red'}
                borderRadius="full"
                px={3}
                py={1}
              >
                {result.is_dag
                  ? 'Valid DAG (No Cycles)'
                  : 'Cycle Detected'}
              </Badge>

              <Button
                size="sm"
                alignSelf="flex-end"
                onClick={() => setResult(null)}
              >
                Close
              </Button>
            </VStack>
          </Box>

          {/* Background Blur */}
          <Box
            position="fixed"
            inset="0"
            bg="blackAlpha.400"
            backdropFilter="blur(4px)"
            zIndex={1500}
            onClick={() => setResult(null)}
          />
        </Portal>
      )}
    </>
  );
};
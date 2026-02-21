// /frontend/src/draggableNode.js

import { Flex, Icon, Text, Box } from '@chakra-ui/react';

export const DraggableNode = ({ type, label, icon, color = "#8b5cf6" }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Flex
      as="div"
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
      cursor="grab"
      w="100%"
      py={3}
      px={4}
      bg="white"
      borderRadius="14px"
      border="1px solid"
      borderColor="gray.200"
      align="center"
      transition="all 0.25s cubic-bezier(.4,0,.2,1)"
      boxShadow="0 1px 2px rgba(0,0,0,0.04)"
      role="group"
      position="relative"
      overflow="hidden"
      _hover={{
        borderColor: color,
        boxShadow: "0 8px 20px rgba(99,102,241,0.15)",
        transform: "translateX(6px)",
      }}
      _active={{
        transform: "scale(0.97)",
        opacity: 0.9,
      }}
    >
      {/* Left Accent Line */}
      <Box
        position="absolute"
        left="0"
        top="0"
        bottom="0"
        width="4px"
        bg={color}
        borderTopLeftRadius="14px"
        borderBottomLeftRadius="14px"
        opacity="0"
        transition="opacity 0.2s"
        _groupHover={{ opacity: 1 }}
      />

      {/* Icon Container */}
      <Box
        p={2}
        borderRadius="10px"
        bg="gray.50"
        color="gray.500"
        mr={3}
        transition="all 0.2s ease"
        _groupHover={{
          bg: `${color}15`,
          color: color,
          transform: "scale(1.05)",
        }}
      >
        <Icon as={icon} w={4.5} h={4.5} display="block" />
      </Box>

      {/* Label */}
      <Text
        fontSize="14px"
        fontWeight="600"
        color="gray.700"
        letterSpacing="0.2px"
        _groupHover={{ color: "gray.900" }}
      >
        {label}
      </Text>
    </Flex>
  );
};
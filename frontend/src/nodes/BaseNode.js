import React, { memo } from 'react';
import { Box, Text, Flex, Icon, Badge } from '@chakra-ui/react';

const BaseNode = ({ title, children, icon, accentColor = "#6366f1", selected }) => {
  return (
    <Box
      minW="260px"
      bg="rgba(20, 25, 40, 0.8)"
      backdropFilter="blur(12px)"
      borderRadius="24px"
      border="2px solid"
      borderColor={selected ? accentColor : "rgba(255,255,255,0.1)"}
      boxShadow={selected ? `0 0 30px -5px ${accentColor}` : "0 20px 30px -10px rgba(0,0,0,0.5)"}
      transition="all 0.3s cubic-bezier(.4,0,.2,1)"
      _hover={{ transform: "scale(1.02)", boxShadow: `0 25px 35px -10px ${accentColor}` }}
      position="relative"
      overflow="visible"
    >
      {/* Glow dot */}
      <Box
        position="absolute"
        top="-6px"
        right="-6px"
        w="16px"
        h="16px"
        bg={accentColor}
        borderRadius="full"
        boxShadow={`0 0 15px ${accentColor}`}
      />

      <Flex
        align="center"
        justify="space-between"
        px={5}
        py={4}
        borderBottom="1px solid"
        borderColor="whiteAlpha.200"
      >
        <Flex align="center">
          {icon && <Icon as={icon} mr={2} color={accentColor} boxSize={5} />}
          <Text fontSize="xs" fontWeight="800" color="gray.200" textTransform="uppercase" letterSpacing="1.5px">
            {title}
          </Text>
        </Flex>
        <Badge bg={accentColor} color="white" borderRadius="full" px={2} py={0.5} fontSize="10px">
          LIVE
        </Badge>
      </Flex>

      <Box p={5} color="gray.300" fontSize="sm">
        {children}
      </Box>

      {/* Handle styling (via global CSS or sx) */}
      <style>{`
        .react-flow__handle {
          width: 12px !important;
          height: 12px !important;
          background: white !important;
          border: 2px solid ${accentColor} !important;
          transition: all 0.2s !important;
        }
        .react-flow__handle:hover {
          width: 16px !important;
          height: 16px !important;
          background: ${accentColor} !important;
        }
      `}</style>
    </Box>
  );
};

export default memo(BaseNode);
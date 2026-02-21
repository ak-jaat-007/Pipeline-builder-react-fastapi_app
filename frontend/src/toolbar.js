return (
  <Box
    w="220px"
    h="100vh"
    bg="white"
    px={5}
    py={8}                 // Equal top & bottom spacing
    borderRight="1px solid"
    borderColor="gray.200"
    display="flex"
    flexDirection="column"
    justifyContent="space-between"   // 🔥 KEY FIX
  >

    {/* TOP SECTION */}
    <Box>
      <Box mb={8}>
        <SubmitButton nodes={nodes} edges={edges} />
      </Box>

      <Box>
        <Heading
          fontSize="xs"
          mb={4}
          color="gray.400"
          fontWeight="600"
          textTransform="uppercase"
          letterSpacing="0.08em"
        >
          Nodes
        </Heading>

        <VStack spacing={3} align="stretch">
          <DraggableNode type='customInput' label='Input Node' icon={FiLogIn} color="#3B82F6" />
          <DraggableNode type='llm' label='LLM Node' icon={FiCpu} color="#8B5CF6" />
          <DraggableNode type='customOutput' label='Output Node' icon={FiLogOut} color="#10B981" />
          <DraggableNode type='text' label='Text Node' icon={FiType} color="#F59E0B" />
        </VStack>
      </Box>
    </Box>

    {/* BOTTOM SECTION */}
    <Box>
      <Divider mb={6} borderColor="gray.200" />

      <Heading
        fontSize="xs"
        mb={4}
        color="gray.400"
        fontWeight="600"
        textTransform="uppercase"
        letterSpacing="0.08em"
      >
        New
      </Heading>

      <VStack spacing={3} align="stretch">
        <DraggableNode type='email' label='Email Node' icon={FiMail} color="#EF4444" />
        <DraggableNode type='filter' label='Filter Node' icon={FiFilter} color="#6366F1" />
        <DraggableNode type='csv' label='CSV Node' icon={FiFileText} color="#0EA5E9" />
        <DraggableNode type='sentiment' label='Sentiment Node' icon={FiSmile} color="#F43F5E" />
        <DraggableNode type='webhook' label='Webhook Node' icon={FiZap} color="#84CC16" />
      </VStack>
    </Box>

  </Box>
);
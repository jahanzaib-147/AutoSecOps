import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  Icon,
  Avatar,
  Flex,
  Badge,
  Spinner,
  InputGroup,
  InputRightElement,
  IconButton,
  SimpleGrid,
} from '@chakra-ui/react';
import { MdSend, MdSmartToy, MdPerson, MdLightbulb, MdRefresh } from 'react-icons/md';
import mockAIData from '../data/mockAIData.json';

const AskAI = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m your AutoSecOops AI assistant. I can help you with dashboard setup, security analysis, troubleshooting, and more. What would you like to know?',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    'How do I create a custom dashboard?',
    'What do alert severity levels mean?',
    'How to connect my database?',
    'How to manage user roles?',
    'Troubleshooting connection issues',
    'How to export reports?',
  ];

  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Check against mock AI data
    for (const [key, data] of Object.entries(mockAIData.aiResponses)) {
      if (data.keywords.some(keyword => message.includes(keyword))) {
        return data.response;
      }
    }
    
    // Default response for unmatched queries
    return 'I understand you\'re asking about that topic. While I don\'t have a specific answer right now, I recommend checking our Support section for detailed documentation, or you can contact our support team for personalized assistance. Is there anything else about dashboards, alerts, or database connections I can help with?';
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: getAIResponse(inputMessage),
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        type: 'ai',
        content: 'Hello! I\'m your AutoSecOops AI assistant. I can help you with dashboard setup, security analysis, troubleshooting, and more. What would you like to know?',
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <VStack align="stretch" spacing={6} h="calc(100vh - 200px)">
      {/* Header */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between">
            <HStack>
              <Icon as={MdSmartToy} boxSize={6} color="brand.500" />
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="bold" fontSize="lg">
                  Ask AI Assistant
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Get instant help with AutoSecOops features and security questions
                </Text>
              </VStack>
            </HStack>
            <Button leftIcon={<MdRefresh />} size="sm" variant="outline" onClick={clearChat}>
              Clear Chat
            </Button>
          </HStack>
        </CardBody>
      </Card>

      {/* Quick Questions */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack mb={3}>
            <Icon as={MdLightbulb} color="brand.500" />
            <Text fontWeight="600" fontSize="sm">Quick Questions</Text>
          </HStack>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={2}>
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                size="sm"
                variant="outline"
                textAlign="left"
                h="auto"
                py={2}
                px={3}
                whiteSpace="normal"
                onClick={() => handleQuickQuestion(question)}
              >
                {question}
              </Button>
            ))}
          </SimpleGrid>
        </CardBody>
      </Card>

      {/* Chat Messages */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid" flex={1}>
        <CardBody p={0} display="flex" flexDirection="column" h="100%">
          <Box flex={1} overflowY="auto" p={4}>
            <VStack align="stretch" spacing={4}>
              {messages.map((message) => (
                <Flex
                  key={message.id}
                  justify={message.type === 'user' ? 'flex-end' : 'flex-start'}
                >
                  <HStack
                    maxW="70%"
                    align="flex-start"
                    spacing={3}
                    flexDirection={message.type === 'user' ? 'row-reverse' : 'row'}
                  >
                    <Avatar
                      size="sm"
                      icon={message.type === 'user' ? <MdPerson /> : <MdSmartToy />}
                      bg={message.type === 'user' ? 'brand.600' : 'gray.600'}
                    />
                    <Box
                      bg={message.type === 'user' ? 'brand.600' : 'gray.700'}
                      color="white"
                      px={4}
                      py={3}
                      borderRadius="lg"
                      borderTopLeftRadius={message.type === 'user' ? 'lg' : 'sm'}
                      borderTopRightRadius={message.type === 'user' ? 'sm' : 'lg'}
                    >
                      <Text fontSize="sm" lineHeight="1.5">
                        {message.content}
                      </Text>
                      <Text fontSize="xs" color="gray.300" mt={2}>
                        {message.timestamp.toLocaleTimeString()}
                      </Text>
                    </Box>
                  </HStack>
                </Flex>
              ))}
              
              {isTyping && (
                <Flex justify="flex-start">
                  <HStack align="flex-start" spacing={3}>
                    <Avatar size="sm" icon={<MdSmartToy />} bg="gray.600" />
                    <Box bg="gray.700" px={4} py={3} borderRadius="lg" borderTopLeftRadius="sm">
                      <HStack spacing={1}>
                        <Spinner size="xs" />
                        <Text fontSize="sm" color="gray.400">AI is typing...</Text>
                      </HStack>
                    </Box>
                  </HStack>
                </Flex>
              )}
              
              <div ref={messagesEndRef} />
            </VStack>
          </Box>

          {/* Input Area */}
          <Box p={4} borderTop="1px solid" borderColor="gray.700">
            <InputGroup>
              <Input
                placeholder="Ask me anything about AutoSecOops..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
                _focus={{
                  borderColor: 'brand.500',
                  boxShadow: '0 0 0 1px brand.500',
                }}
                pr="50px"
              />
              <InputRightElement>
                <IconButton
                  icon={<MdSend />}
                  size="sm"
                  onClick={handleSendMessage}
                  isDisabled={!inputMessage.trim() || isTyping}
                  variant="ghost"
                  color="brand.500"
                />
              </InputRightElement>
            </InputGroup>
            <Text fontSize="xs" color="gray.500" mt={2}>
              Press Enter to send, Shift+Enter for new line
            </Text>
          </Box>
        </CardBody>
      </Card>
    </VStack>
  );
};

export default AskAI;
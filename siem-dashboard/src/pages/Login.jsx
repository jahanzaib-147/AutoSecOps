import React, { useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  FormControl,
  FormLabel,
  useToast,
  Link,
  Icon,
  InputGroup,
  InputLeftElement,
  Divider
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
// Importing standard react-icons for that crisp enterprise utility look
import { FiLock, FiMail, FiShield, FiTerminal } from 'react-icons/fi';

const Login = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async () => {
    setIsSubmitting(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      toast({
        title: 'AUTHENTICATION_FAILURE',
        description: err?.response?.data?.message || err.message || 'Access Denied',
        status: 'error',
        duration: 4000,
        isClosable: true,
        variant: 'solid',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box 
      minH="100vh" 
      bg="#0a0e17" // Deep space/cyber navy background instead of generic gray
      display="flex" 
      flexDirection="column"
      alignItems="center" 
      justifyContent="center" 
      p={6}
      position="relative"
      _before={{
        content: '""',
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        // Added a subtle terminal scanline pattern to immediately yell "Security App"
        background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
        backgroundSize: '100% 4px, 6px 100%',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    >
      {/* Brand Identity Header above the card */}
      <VStack spacing={2} mb={6} zIndex={1} textAlign="center">
        <HStack spacing={3}>
          <Icon as={FiShield} boxSize={8} color="cyan.400" filter="drop-shadow(0 0 8px #22d3ee)" />
          <Text 
            fontSize="2xl" 
            fontWeight="black" 
            letterSpacing="wider" 
            color="white" 
            fontFamily="mono"
          >
            AUTO<Text as="span" color="cyan.400">SEC</Text>OPS
          </Text>
        </HStack>
        <HStack fontSize="xs" fontFamily="mono" color="cyan.500" spacing={1}>
          <Icon as={FiTerminal} />
          <Text uppercase>SOAR / SIEM Orchestrator v1.0.0</Text>
        </HStack>
      </VStack>

      <Card 
        bg="#111827" 
        borderColor="cyan.900" 
        borderWidth="1px"
        borderRadius="md"
        w="full" 
        maxW="420px"
        zIndex={1}
        boxShadow="0 0 25px rgba(0, 230, 255, 0.1)" // Soft neon blueprint glow
      >
        <CardBody p={8}>
          <VStack align="stretch" spacing={5}>
            <VStack spacing={1} align="flex-start">
              <Text fontSize="lg" fontWeight="bold" color="gray.100" fontFamily="mono">
                &gt;_ OPERATOR_AUTH
              </Text>
              <Text fontSize="xs" color="gray.500">
                Provide secure credentials to establish session
              </Text>
            </VStack>

            <Divider borderColor="gray.800" />

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Personnel Email
              </FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiMail} color="cyan.600" />
                </InputLeftElement>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  bg="#0d131f"
                  borderColor="gray.700"
                  color="cyan.100"
                  focusBorderColor="cyan.400"
                  _hover={{ borderColor: 'cyan.700' }}
                  type="email"
                  placeholder="analyst@autosecops.local"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Security Passkey
              </FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiLock} color="cyan.600" />
                </InputLeftElement>
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  bg="#0d131f"
                  borderColor="gray.700"
                  color="cyan.100"
                  focusBorderColor="cyan.400"
                  _hover={{ borderColor: 'cyan.700' }}
                  type="password"
                  placeholder="••••••••"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <Button 
              onClick={onSubmit} 
              isLoading={isSubmitting} 
              bg="cyan.600"
              color="white"
              _hover={{ bg: 'cyan.500' }}
              _active={{ bg: 'cyan.700' }}
              fontFamily="mono"
              fontSize="sm"
              borderRadius="sm"
              textTransform="uppercase"
              letterSpacing="wide"
              mt={2}
            >
              Initialize Session
            </Button>

            <Divider borderColor="gray.800" pt={2} />

            <HStack justify="space-between" pt={1}>
              <Text fontSize="xs" color="gray.500">
                Unregistered node?
              </Text>
              <Link 
                as={RouterLink} 
                to="/register" 
                fontSize="xs" 
                color="cyan.400"
                fontFamily="mono"
                _hover={{ color: 'cyan.300', textDecoration: 'underline' }}
              >
                [ Request Access ]
              </Link>
            </HStack>
          </VStack>
        </CardBody>
      </Card>

      {/* Security compliance banner at the bottom completes the enterprise feel */}
      <Text mt={8} fontSize="10px" color="gray.600" textAlign="center" fontFamily="mono" maxW="360px">
        WARNING: This system is restricted to authorized entities. All interactions are logged via automated audit trail.
      </Text>
    </Box>
  );
};

export default Login;
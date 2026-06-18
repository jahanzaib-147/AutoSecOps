import React, { useState } from 'react';
import {
  Box, Card, CardBody, VStack, HStack, Text, Input, Button,
  FormControl, FormLabel, useToast, Link, Icon, InputGroup,
  InputLeftElement, Divider,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { authAPI } from '../services/api';
import { FiLock, FiMail, FiShield, FiTerminal, FiUser, FiBriefcase } from 'react-icons/fi';

const Register = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { register } = useAuth();

  const [companyName, setCompanyName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async () => {
    if (!companyName.trim() || !name.trim() || !email.trim() || !password.trim()) {
      toast({ title: 'All fields are required', status: 'error', duration: 3000, isClosable: true });
      return;
    }
    setIsSubmitting(true);
    try {
      await authAPI.register({ company: { name: companyName }, user: { name, email, password } });
      
      // Clear any session cookies automatically set by the backend register endpoint
      try {
        await authAPI.logout();
      } catch (logoutErr) {
        // Ignore silent logout fail
      }
      
      toast({
        title: 'Account created successfully',
        description: 'Please sign in with your credentials.',
        status: 'success',
        duration: 4000,
        isClosable: true,
      });
      navigate('/login');
    } catch (err) {
      toast({
        title: 'Registration failed',
        description: err?.response?.data?.message || err.message || 'Could not create account',
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      minH="100vh"
      bg="#0a0e17"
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
        background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
        backgroundSize: '100% 4px, 6px 100%',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    >
      <VStack spacing={2} mb={6} zIndex={1} textAlign="center">
        <HStack spacing={3}>
          <Icon as={FiShield} boxSize={8} color="cyan.400" filter="drop-shadow(0 0 8px #22d3ee)" />
          <Text fontSize="2xl" fontWeight="black" letterSpacing="wider" color="white" fontFamily="mono">
            AUTO<Text as="span" color="cyan.400">SEC</Text>OPS
          </Text>
        </HStack>
        <HStack fontSize="xs" fontFamily="mono" color="cyan.500" spacing={1}>
          <Icon as={FiTerminal} />
          <Text>SOAR / SIEM Orchestrator v1.0.0</Text>
        </HStack>
      </VStack>

      <Card
        bg="#111827"
        borderColor="cyan.900"
        borderWidth="1px"
        borderRadius="md"
        w="full"
        maxW="440px"
        zIndex={1}
        boxShadow="0 0 25px rgba(0, 230, 255, 0.1)"
      >
        <CardBody p={8}>
          <VStack align="stretch" spacing={5}>
            <VStack spacing={1} align="flex-start">
              <Text fontSize="lg" fontWeight="bold" color="gray.100" fontFamily="mono">
                &gt;_ NEW_TENANT_SETUP
              </Text>
              <Text fontSize="xs" color="gray.500">
                Provide details to register your organization node
              </Text>
            </VStack>

            <Divider borderColor="gray.800" />

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Company Name
              </FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiBriefcase} color="cyan.600" />
                </InputLeftElement>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  bg="#0d131f"
                  borderColor="gray.700"
                  color="cyan.100"
                  focusBorderColor="cyan.400"
                  _hover={{ borderColor: 'cyan.700' }}
                  placeholder="e.g. Acme Security Corp"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Your Full Name
              </FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiUser} color="cyan.600" />
                </InputLeftElement>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  bg="#0d131f"
                  borderColor="gray.700"
                  color="cyan.100"
                  focusBorderColor="cyan.400"
                  _hover={{ borderColor: 'cyan.700' }}
                  placeholder="e.g. John Smith"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Email Address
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
                  placeholder="admin@company.com"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel color="gray.400" fontSize="xs" fontFamily="mono" textTransform="uppercase">
                Password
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
                  placeholder="Min. 6 characters"
                  fontSize="sm"
                  borderRadius="sm"
                />
              </InputGroup>
            </FormControl>

            <Button
              onClick={onSubmit}
              isLoading={isSubmitting}
              loadingText="Creating account..."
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
              Initialize Node
            </Button>

            <Divider borderColor="gray.800" />

            <HStack justify="space-between">
              <Text fontSize="xs" color="gray.500">Already have an account?</Text>
              <Link
                as={RouterLink}
                to="/login"
                fontSize="xs"
                color="cyan.400"
                fontFamily="mono"
                _hover={{ color: 'cyan.300', textDecoration: 'underline' }}
              >
                [ Sign In ]
              </Link>
            </HStack>
          </VStack>
        </CardBody>
      </Card>

      <Text mt={6} fontSize="10px" color="gray.600" textAlign="center" fontFamily="mono" maxW="360px">
        WARNING: This system is restricted to authorized entities. All interactions are logged.
      </Text>
    </Box>
  );
};

export default Register;

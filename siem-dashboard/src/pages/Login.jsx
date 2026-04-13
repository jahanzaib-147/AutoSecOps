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
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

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
        title: 'Login failed',
        description: err?.response?.data?.message || err.message || 'Unable to login',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box minH="100vh" bg="gray.900" display="flex" alignItems="center" justifyContent="center" p={6}>
      <Card bg="gray.800" borderColor="gray.700" border="1px solid" w="full" maxW="420px">
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <VStack spacing={1} align="flex-start">
              <Text fontSize="xl" fontWeight="bold" color="white">
                Login
              </Text>
              <Text fontSize="sm" color="gray.400">
                Sign in to your SOC dashboard
              </Text>
            </VStack>

            <FormControl>
              <FormLabel color="gray.300" fontSize="sm">
                Email
              </FormLabel>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                bg="gray.700"
                borderColor="gray.600"
                type="email"
              />
            </FormControl>

            <FormControl>
              <FormLabel color="gray.300" fontSize="sm">
                Password
              </FormLabel>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                bg="gray.700"
                borderColor="gray.600"
                type="password"
              />
            </FormControl>

            <Button onClick={onSubmit} isLoading={isSubmitting} colorScheme="blue">
              Login
            </Button>

            <HStack justify="space-between">
              <Text fontSize="sm" color="gray.400">
                New company?
              </Text>
              <Link as={RouterLink} to="/register" fontSize="sm" color="brand.400">
                Create account
              </Link>
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  );
};

export default Login;


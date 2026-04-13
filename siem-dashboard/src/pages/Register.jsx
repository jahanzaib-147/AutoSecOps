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
    setIsSubmitting(true);
    try {
      await register({
        company: { name: companyName },
        user: { name, email, password },
      });
      navigate('/dashboard');
    } catch (err) {
      toast({
        title: 'Registration failed',
        description: err?.response?.data?.message || err.message || 'Unable to register',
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
      <Card bg="gray.800" borderColor="gray.700" border="1px solid" w="full" maxW="520px">
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <VStack spacing={1} align="flex-start">
              <Text fontSize="xl" fontWeight="bold" color="white">
                Register
              </Text>
              <Text fontSize="sm" color="gray.400">
                Create your company and admin account
              </Text>
            </VStack>

            <FormControl>
              <FormLabel color="gray.300" fontSize="sm">
                Company name
              </FormLabel>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} bg="gray.700" borderColor="gray.600" />
            </FormControl>

            <HStack spacing={4}>
              <FormControl>
                <FormLabel color="gray.300" fontSize="sm">
                  Your name
                </FormLabel>
                <Input value={name} onChange={(e) => setName(e.target.value)} bg="gray.700" borderColor="gray.600" />
              </FormControl>
            </HStack>

            <FormControl>
              <FormLabel color="gray.300" fontSize="sm">
                Email
              </FormLabel>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} bg="gray.700" borderColor="gray.600" type="email" />
            </FormControl>

            <FormControl>
              <FormLabel color="gray.300" fontSize="sm">
                Password
              </FormLabel>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} bg="gray.700" borderColor="gray.600" type="password" />
            </FormControl>

            <Button onClick={onSubmit} isLoading={isSubmitting} colorScheme="blue">
              Create account
            </Button>

            <HStack justify="space-between">
              <Text fontSize="sm" color="gray.400">
                Already have an account?
              </Text>
              <Link as={RouterLink} to="/login" fontSize="sm" color="brand.400">
                Login
              </Link>
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  );
};

export default Register;


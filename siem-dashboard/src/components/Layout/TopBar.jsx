import React, { useState } from 'react';
import {
  Box,
  Flex,
  HStack,
  InputGroup,
  InputLeftElement,
  Input,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Icon,
  Badge,
  VStack,
  Text,
  useBreakpointValue,
} from '@chakra-ui/react';
import {
  MdSearch,
  MdNotifications,
  MdKeyboardArrowDown,
  MdLogout,
  MdSettings,
} from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const TopBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationCount] = useState(3);
  const isMobile = useBreakpointValue({ base: true, md: false });
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <Box
      bg="gray.800"
      borderBottom="1px solid"
      borderColor="gray.700"
      px={{ base: 4, md: 6 }}
      py={4}
      position="sticky"
      top={0}
      zIndex={5}
    >
      <Flex justify="space-between" align="center" gap={4}>
        {/* Search Bar */}
        <InputGroup maxW={isMobile ? '100%' : '400px'}>
          <InputLeftElement pointerEvents="none">
            <Icon as={MdSearch} color="gray.500" />
          </InputLeftElement>
          <Input
            placeholder="Search logs, alerts..."
            value={searchQuery}
            onChange={handleSearch}
            bg="gray.700"
            border="1px solid"
            borderColor="gray.600"
            _focus={{
              bg: 'gray.700',
              borderColor: 'brand.500',
              boxShadow: '0 0 0 1px brand.500',
            }}
            _placeholder={{ color: 'gray.500' }}
            color="gray.100"
            fontSize="sm"
          />
        </InputGroup>

        {/* Right Side Items */}
        <HStack spacing={4} ml="auto">
          {/* Notifications */}
          <Box position="relative" cursor="pointer">
            <Icon
              as={MdNotifications}
              boxSize={6}
              color="gray.400"
              _hover={{ color: 'gray.200' }}
              transition="color 0.2s"
            />
            {notificationCount > 0 && (
              <Badge
                position="absolute"
                top="-1"
                right="-2"
                bg="danger"
                color="white"
                borderRadius="full"
                fontSize="xs"
                minW="5"
              >
                {notificationCount}
              </Badge>
            )}
          </Box>

          {/* User Menu */}
          <Menu>
            <MenuButton
              as={Flex}
              align="center"
              gap={2}
              cursor="pointer"
              _hover={{ opacity: 0.8 }}
            >
              <Avatar
                name={user?.name || user?.email || 'User'}
                size="sm"
                bg="brand.600"
                color="white"
                fontSize="sm"
              />
              {!isMobile && (
                <HStack spacing={1}>
                  <VStack spacing={0} align="flex-start">
                    <Text fontSize="xs" fontWeight="600">
                      {user?.name || user?.email || 'User'}
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      {user?.role?.name || user?.role?.roleKey || 'Member'}
                    </Text>
                  </VStack>
                  <Icon as={MdKeyboardArrowDown} boxSize={5} color="gray.500" />
                </HStack>
              )}
            </MenuButton>
            <MenuList
              bg="gray.800"
              borderColor="gray.700"
              minW="200px"
            >
              <MenuItem
                bg="gray.800"
                _hover={{ bg: 'gray.700' }}
                color="gray.100"
                icon={<MdSettings />}
              >
                Profile Settings
              </MenuItem>
              <MenuDivider borderColor="gray.700" />
              <MenuItem
                bg="gray.800"
                _hover={{ bg: 'gray.700' }}
                color="gray.100"
                icon={<MdLogout />}
                onClick={async () => {
                  await logout();
                  navigate('/login');
                }}
              >
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>
    </Box>
  );
};

export default TopBar;
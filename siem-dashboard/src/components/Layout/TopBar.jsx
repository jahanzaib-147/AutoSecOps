import React, { useState } from 'react';
import { keyframes } from '@emotion/react';
import {
  Box,
  Flex,
  HStack,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Input,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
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
  MdBarChart,
  MdOutlineWifi,
} from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.5); }
  50%       { box-shadow: 0 0 0 5px rgba(244, 63, 94, 0); }
`;

const statusPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
  50%       { box-shadow: 0 0 0 4px rgba(34, 197, 94, 0); }
`;

const glow = keyframes`
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
`;

const TopBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationCount] = useState(3);
  const [isFocused, setIsFocused] = useState(false);
  const isMobile = useBreakpointValue({ base: true, md: false });
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const initials = (user?.name || user?.email || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Box
      bg="linear-gradient(135deg, #0f0f14 0%, #14141f 60%, #0f1420 100%)"
      borderBottom="1px solid"
      borderColor="rgba(99, 102, 241, 0.18)"
      px={{ base: 4, md: 7 }}
      h="64px"
      position="sticky"
      top={0}
      zIndex={5}
      _before={{
        content: '""',
        position: 'absolute',
        inset: 0,
        bgGradient:
          'radial(ellipse 60% 100% at 50% -20%, rgba(99,102,241,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}
      _after={{
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '1px',
        bgGradient:
          'linear(90deg, transparent 0%, rgba(139,92,246,0.5) 30%, rgba(99,102,241,0.7) 50%, rgba(139,92,246,0.5) 70%, transparent 100%)',
      }}
    >
      <Flex h="full" justify="space-between" align="center" gap={4}>

        {/* Search */}
        <InputGroup maxW={isMobile ? '100%' : '360px'}>
          <InputLeftElement pointerEvents="none" h="full">
            <Icon
              as={MdSearch}
              color={isFocused ? 'purple.400' : 'whiteAlpha.400'}
              boxSize={5}
              transition="color 0.2s"
            />
          </InputLeftElement>
          <Input
            placeholder="Search logs, alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor={isFocused ? 'purple.500' : 'whiteAlpha.100'}
            borderRadius="10px"
            _focus={{
              bg: 'rgba(99,102,241,0.08)',
              borderColor: 'purple.400',
              boxShadow: '0 0 0 3px rgba(99,102,241,0.15), inset 0 0 20px rgba(99,102,241,0.05)',
            }}
            _hover={{ borderColor: 'whiteAlpha.200' }}
            _placeholder={{ color: 'whiteAlpha.300', fontSize: 'sm' }}
            color="whiteAlpha.900"
            fontSize="sm"
            fontFamily="mono"
            h="38px"
            transition="all 0.25s ease"
          />
          {!isMobile && (
            <InputRightElement h="full" pr={2}>
              <Box
                bg="whiteAlpha.100"
                border="1px solid"
                borderColor="whiteAlpha.200"
                borderRadius="5px"
                px={1.5}
                py={0.5}
                fontSize="10px"
                color="whiteAlpha.400"
                fontFamily="mono"
                letterSpacing="wider"
              >
                ⌘K
              </Box>
            </InputRightElement>
          )}
        </InputGroup>

        {/* Right cluster */}
        <HStack spacing={2} ml="auto">

          {/* System status */}
          {!isMobile && (
            <Flex
              align="center"
              gap={2}
              px={3}
              py={1.5}
              bg="rgba(34,197,94,0.07)"
              border="1px solid"
              borderColor="rgba(34,197,94,0.2)"
              borderRadius="full"
              cursor="pointer"
              _hover={{ bg: 'rgba(34,197,94,0.12)', borderColor: 'rgba(34,197,94,0.35)' }}
              transition="all 0.2s"
            >
              <Box
                w="6px"
                h="6px"
                bg="green.400"
                borderRadius="full"
                animation={`${statusPulse} 1.8s ease-in-out infinite`}
              />
              <Text fontSize="10px" color="green.300" fontFamily="mono">
                All systems operational
              </Text>
            </Flex>
          )}

          {/* Divider */}
          {!isMobile && (
            <Box w="1px" h="24px" bg="whiteAlpha.100" mx={1} />
          )}

          {/* Activity */}
          <Flex
            align="center"
            justify="center"
            w="38px"
            h="38px"
            borderRadius="10px"
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.100"
            cursor="pointer"
            color="whiteAlpha.600"
            fontSize="18px"
            transition="all 0.2s"
            _hover={{
              bg: 'rgba(99,102,241,0.12)',
              borderColor: 'rgba(139,92,246,0.3)',
              color: 'purple.300',
              transform: 'translateY(-1px)',
            }}
          >
            <Icon as={MdBarChart} boxSize={5} />
          </Flex>

          {/* Notifications */}
          <Box position="relative">
            <Flex
              align="center"
              justify="center"
              w="38px"
              h="38px"
              borderRadius="10px"
              bg="whiteAlpha.50"
              border="1px solid"
              borderColor="whiteAlpha.100"
              cursor="pointer"
              color="whiteAlpha.600"
              transition="all 0.2s"
              _hover={{
                bg: 'rgba(99,102,241,0.12)',
                borderColor: 'rgba(139,92,246,0.3)',
                color: 'purple.300',
                transform: 'translateY(-1px)',
              }}
            >
              <Icon as={MdNotifications} boxSize={5} />
            </Flex>
            {notificationCount > 0 && (
              <Box
                position="absolute"
                top="6px"
                right="5px"
                bg="rose.500"
                bgColor="#f43f5e"
                color="white"
                borderRadius="full"
                fontSize="9px"
                fontWeight="700"
                minW="16px"
                h="16px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                border="1.5px solid"
                borderColor="gray.900"
                fontFamily="mono"
                animation={`${pulse} 2s ease-in-out infinite`}
                px={0.5}
              >
                {notificationCount}
              </Box>
            )}
          </Box>

          {/* Settings */}
          <Flex
            align="center"
            justify="center"
            w="38px"
            h="38px"
            borderRadius="10px"
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.100"
            cursor="pointer"
            color="whiteAlpha.600"
            transition="all 0.2s"
            _hover={{
              bg: 'rgba(99,102,241,0.12)',
              borderColor: 'rgba(139,92,246,0.3)',
              color: 'purple.300',
              transform: 'translateY(-1px)',
            }}
          >
            <Icon as={MdSettings} boxSize={5} />
          </Flex>

          {/* Divider */}
          <Box w="1px" h="24px" bg="whiteAlpha.100" mx={1} />

          {/* User menu */}
          <Menu placement="bottom-end">
            <MenuButton>
              <Flex
                align="center"
                gap={2.5}
                px={isMobile ? 1.5 : 3}
                py={1.5}
                pl={1.5}
                bg="whiteAlpha.50"
                border="1px solid"
                borderColor="whiteAlpha.100"
                borderRadius="full"
                cursor="pointer"
                transition="all 0.25s ease"
                _hover={{
                  bg: 'rgba(99,102,241,0.1)',
                  borderColor: 'rgba(139,92,246,0.3)',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.12)',
                }}
              >
                {/* Avatar with gradient ring */}
                <Box position="relative">
                  <Box
                    w="28px"
                    h="28px"
                    borderRadius="full"
                    bgGradient="linear(135deg, #6366f1, #8b5cf6)"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="10px"
                    fontWeight="700"
                    color="white"
                    letterSpacing="0.03em"
                  >
                    {initials}
                  </Box>
                  {/* Online dot */}
                  <Box
                    position="absolute"
                    bottom="-1px"
                    right="-1px"
                    w="8px"
                    h="8px"
                    bg="green.400"
                    borderRadius="full"
                    border="1.5px solid"
                    borderColor="gray.900"
                  />
                </Box>

                {!isMobile && (
                  <HStack spacing={1.5}>
                    <VStack spacing={0} align="flex-start">
                      <Text
                        fontSize="12px"
                        fontWeight="600"
                        color="whiteAlpha.900"
                        letterSpacing="0.01em"
                        lineHeight={1.1}
                      >
                        {user?.name || user?.email || 'User'}
                      </Text>
                      <Text
                        fontSize="10px"
                        color="purple.400"
                        fontFamily="mono"
                        lineHeight={1.1}
                      >
                        {user?.role?.name || user?.role?.roleKey || 'member'}
                      </Text>
                    </VStack>
                    <Icon as={MdKeyboardArrowDown} boxSize={4} color="whiteAlpha.400" />
                  </HStack>
                )}
              </Flex>
            </MenuButton>

            <MenuList
              bg="#14141f"
              border="1px solid"
              borderColor="rgba(99,102,241,0.2)"
              borderRadius="12px"
              boxShadow="0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1)"
              minW="200px"
              py={1.5}
              overflow="hidden"
            >
              {/* User info header */}
              <Box px={3} py={2.5} mb={1}>
                <Text fontSize="12px" fontWeight="600" color="whiteAlpha.800">
                  {user?.name || user?.email || 'User'}
                </Text>
                <Text fontSize="10px" color="purple.400" fontFamily="mono">
                  {user?.email || ''}
                </Text>
              </Box>

              <Box h="1px" bg="rgba(99,102,241,0.12)" mx={2} mb={1} />

              <MenuItem
                bg="transparent"
                _hover={{ bg: 'rgba(99,102,241,0.1)' }}
                color="whiteAlpha.700"
                fontSize="sm"
                icon={<Icon as={MdSettings} boxSize={4} color="purple.400" />}
                borderRadius="8px"
                mx={1}
                mb={0.5}
              >
                Profile Settings
              </MenuItem>

              <Box h="1px" bg="rgba(255,255,255,0.06)" mx={2} my={1} />

              <MenuItem
                bg="transparent"
                _hover={{ bg: 'rgba(244,63,94,0.1)' }}
                color="red.400"
                fontSize="sm"
                icon={<Icon as={MdLogout} boxSize={4} color="red.400" />}
                borderRadius="8px"
                mx={1}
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
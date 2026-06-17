import React, { useState, useEffect, useRef } from 'react';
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
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 59, 110, 0.5); }
  50%       { box-shadow: 0 0 0 5px rgba(255, 59, 110, 0); }
`;

const statusPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(0, 229, 160, 0.4); }
  50%       { box-shadow: 0 0 0 4px rgba(0, 229, 160, 0); }
`;

const glow = keyframes`
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
`;

const TopBar = () => {
  const [notificationCount] = useState(3);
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
      bg="rgba(7, 13, 26, 0.8)"
      backdropFilter="blur(16px)"
      borderBottom="1px solid"
      borderColor="rgba(0, 200, 255, 0.1)"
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
          'radial(ellipse 60% 100% at 50% -20%, rgba(0,200,255,0.06) 0%, transparent 70%)',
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
          'linear(90deg, transparent 0%, rgba(0,200,255,0.15) 30%, rgba(0,200,255,0.5) 50%, rgba(0,200,255,0.15) 70%, transparent 100%)',
      }}
    >
      <Flex h="full" justify="space-between" align="center" gap={4}>

        {/* Empty Box/Spacer on the left now that search is removed */}
        <Box />

        {/* Right cluster */}
        <HStack spacing={2} ml="auto">

          {/* System status */}
          {!isMobile && (
            <Flex
              align="center"
              gap={2}
              px={3}
              py={1.5}
              bg="rgba(0,229,160,0.05)"
              border="1px solid"
              borderColor="rgba(0,229,160,0.15)"
              borderRadius="full"
              cursor="pointer"
              _hover={{ bg: 'rgba(0,229,160,0.1)', borderColor: 'rgba(0,229,160,0.3)' }}
              transition="all 0.2s"
              onClick={() => navigate('/system-health')}
            >
              <Box
                w="6px"
                h="6px"
                bg="#00e5a0"
                borderRadius="full"
                animation={`${statusPulse} 1.8s ease-in-out infinite`}
              />
              <Text fontSize="10px" color="#00e5a0" fontFamily="mono" fontWeight="bold" letterSpacing="0.05em">
                ALL SYSTEMS OPERATIONAL
              </Text>
            </Flex>
          )}

          {/* Divider */}
          {!isMobile && (
            <Box w="1px" h="24px" bg="rgba(0,200,255,0.12)" mx={1} />
          )}

          {/* Activity / Dashboard */}
          <Flex
            align="center"
            justify="center"
            w="38px"
            h="38px"
            borderRadius="10px"
            bg="rgba(0,200,255,0.03)"
            border="1px solid"
            borderColor="rgba(0,200,255,0.1)"
            cursor="pointer"
            color="rgba(255,255,255,0.6)"
            fontSize="18px"
            transition="all 0.2s"
            _hover={{
              bg: 'rgba(0, 200, 255, 0.08)',
              borderColor: 'rgba(0, 200, 255, 0.25)',
              color: '#00c8ff',
              transform: 'translateY(-1px)',
            }}
            onClick={() => navigate('/dashboard')}
          >
            <Icon as={MdBarChart} boxSize={5} />
          </Flex>

          {/* Notifications / Alerts */}
          <Box position="relative">
            <Flex
              align="center"
              justify="center"
              w="38px"
              h="38px"
              borderRadius="10px"
              bg="rgba(0,200,255,0.03)"
              border="1px solid"
              borderColor="rgba(0,200,255,0.1)"
              cursor="pointer"
              color="rgba(255,255,255,0.6)"
              transition="all 0.2s"
              _hover={{
                bg: 'rgba(0, 200, 255, 0.08)',
                borderColor: 'rgba(0, 200, 255, 0.25)',
                color: '#00c8ff',
                transform: 'translateY(-1px)',
              }}
              onClick={() => navigate('/alerts')}
            >
              <Icon as={MdNotifications} boxSize={5} />
            </Flex>
            {notificationCount > 0 && (
              <Box
                position="absolute"
                top="6px"
                right="5px"
                bg="#ff3b6e"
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
                borderColor="#070d1a"
                fontFamily="mono"
                animation={`${pulse} 2s ease-in-out infinite`}
                px={0.5}
                cursor="pointer"
                onClick={() => navigate('/alerts')}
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
            bg="rgba(0,200,255,0.03)"
            border="1px solid"
            borderColor="rgba(0,200,255,0.1)"
            cursor="pointer"
            color="rgba(255,255,255,0.6)"
            transition="all 0.2s"
            _hover={{
              bg: 'rgba(0, 200, 255, 0.08)',
              borderColor: 'rgba(0, 200, 255, 0.25)',
              color: '#00c8ff',
              transform: 'translateY(-1px)',
            }}
            onClick={() => navigate('/settings')}
          >
            <Icon as={MdSettings} boxSize={5} />
          </Flex>

          {/* Divider */}
          <Box w="1px" h="24px" bg="rgba(0,200,255,0.12)" mx={1} />

          {/* User menu */}
          <Menu placement="bottom-end">
            <MenuButton>
              <Flex
                align="center"
                gap={2.5}
                px={isMobile ? 1.5 : 3}
                py={1.5}
                pl={1.5}
                bg="rgba(0,200,255,0.03)"
                border="1px solid"
                borderColor="rgba(0,200,255,0.1)"
                borderRadius="full"
                cursor="pointer"
                transition="all 0.25s ease"
                _hover={{
                  bg: 'rgba(0, 200, 255, 0.06)',
                  borderColor: 'rgba(0, 200, 255, 0.25)',
                  boxShadow: '0 4px 20px rgba(0, 200, 255, 0.12)',
                }}
              >
                {/* Avatar with gradient ring */}
                <Box position="relative">
                  <Box
                    w="28px"
                    h="28px"
                    borderRadius="full"
                    bgGradient="linear(135deg, #00c8ff, #2563eb)"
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
                    bg="#00e5a0"
                    borderRadius="full"
                    border="1.5px solid"
                    borderColor="#070d1a"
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
                        color="#00c8ff"
                        fontFamily="mono"
                        lineHeight={1.1}
                        fontWeight="bold"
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
              bg="#0c1525"
              border="1px solid"
              borderColor="rgba(0, 200, 255, 0.15)"
              borderRadius="12px"
              boxShadow="0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(0, 200, 255, 0.05)"
              minW="200px"
              py={1.5}
              overflow="hidden"
            >
              {/* User info header */}
              <Box px={3} py={2.5} mb={1}>
                <Text fontSize="12px" fontWeight="600" color="whiteAlpha.800">
                  {user?.name || user?.email || 'User'}
                </Text>
                <Text fontSize="10px" color="#00c8ff" fontFamily="mono">
                  {user?.email || ''}
                </Text>
              </Box>

              <Box h="1px" bg="rgba(0, 200, 255, 0.12)" mx={2} mb={1} />

              <MenuItem
                bg="transparent"
                _hover={{ bg: 'rgba(0, 200, 255, 0.08)' }}
                color="whiteAlpha.700"
                fontSize="sm"
                icon={<Icon as={MdSettings} boxSize={4} color="#00c8ff" />}
                borderRadius="8px"
                mx={1}
                mb={0.5}
              >
                Profile Settings
              </MenuItem>

              <Box h="1px" bg="rgba(255,255,255,0.06)" mx={2} my={1} />

              <MenuItem
                bg="transparent"
                _hover={{ bg: 'rgba(255,59,110,0.1)' }}
                color="red.400"
                fontSize="sm"
                icon={<Icon as={MdLogout} boxSize={4} color="#ff3b6e" />}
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
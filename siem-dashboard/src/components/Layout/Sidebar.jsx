import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Button,
  useDisclosure,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
} from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  MdDashboard,
  MdArticle,
  MdWarning,
  MdSettings,
  MdAssessment,
  MdMenu,
  MdClose,
  MdSecurity,
  MdBuild,
  MdStorage,
  MdHelp,
  MdSmartToy,
  MdAdminPanelSettings,
} from 'react-icons/md';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  const { user } = useAuth();

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: MdDashboard },
    { label: 'Custom Dashboard', path: '/custom-dashboard', icon: MdBuild },
    { label: 'Logs', path: '/logs', icon: MdArticle },
    { label: 'Alerts', path: '/alerts', icon: MdWarning },
    { label: 'Reports', path: '/reports', icon: MdAssessment },
    { label: 'Connect Database', path: '/connect-database', icon: MdStorage },
    { label: 'Ask AI', path: '/ask-ai', icon: MdSmartToy },
    { label: 'Support', path: '/support', icon: MdHelp },
    { label: 'Settings', path: '/settings', icon: MdSettings },
    { label: 'Admin Settings', path: '/admin-settings', icon: MdAdminPanelSettings },
    { label: 'Rule Engine', path: '/rules', icon: MdSecurity },
  ].filter((item) => {
    if (item.path === '/admin-settings') return user?.role?.roleKey === 'admin';
    return true;
  });

  const NavItem = ({ item, onNavClick }) => {
    const isActive = location.pathname === item.path;
    return (
      <Button
        w="full"
        justifyContent="flex-start"
        variant={isActive ? 'solid' : 'ghost'}
        bg={isActive ? 'brand.600' : 'transparent'}
        color={isActive ? 'white' : 'gray.400'}
        _hover={{
          bg: isActive ? 'brand.700' : 'gray.800',
          color: 'white',
        }}
        leftIcon={<Icon as={item.icon} boxSize={5} />}
        onClick={() => {
          navigate(item.path);
          if (onNavClick) onNavClick();
        }}
        mb={2}
        fontSize="sm"
        fontWeight={500}
        transition="all 0.2s"
        px={4}
        py={2}
      >
        {item.label}
      </Button>
    );
  };

  const SidebarContent = ({ onNavClick }) => (
    <VStack align="stretch" spacing={0} h="full">
      <Box p={6} borderBottom="1px solid" borderColor="gray.700" bg="gray.900">
        <HStack spacing={3}>
          <Box
            w={12}
            h={12}
            bg="linear-gradient(135deg, #0077CC 0%, #005599 100%)"
            borderRadius="lg"
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontWeight="bold"
            fontSize="xl"
            color="white"
            boxShadow="0 4px 12px rgba(0, 119, 204, 0.4)"
          >
            <Icon as={MdSecurity} boxSize={6} />
          </Box>
          <VStack spacing={0} align="flex-start">
            <Text fontWeight="bold" fontSize="sm" color="white">
              AutoSecOops
            </Text>
            <Text fontSize="xs" color="blue.400">
              Security Platform
            </Text>
          </VStack>
        </HStack>
      </Box>

      <VStack align="stretch" spacing={0} p={4} flex={1}>
        {menuItems.map((item) => (
          <NavItem key={item.path} item={item} onNavClick={onNavClick} />
        ))}
      </VStack>

      <Box p={4} borderTop="1px solid" borderColor="gray.700">
        <Text fontSize="xs" color="gray.500" textAlign="center">
          v1.0.0
        </Text>
      </Box>
    </VStack>
  );

  if (isMobile) {
    return (
      <>
        <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="xs">
          <DrawerOverlay />
          <DrawerContent bg="gray.800" borderRight="1px solid" borderColor="gray.700">
            <DrawerCloseButton color="gray.400" />
            <Box borderBottom="1px solid" borderColor="gray.700">
              <DrawerHeader p={6}>
                <HStack spacing={3}>
                  <Box
                    w={10}
                    h={10}
                    bg="linear-gradient(135deg, #0077CC 0%, #005599 100%)"
                    borderRadius="lg"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontWeight="bold"
                    fontSize="lg"
                    color="white"
                    boxShadow="0 4px 12px rgba(0, 119, 204, 0.4)"
                  >
                    <Icon as={MdSecurity} boxSize={5} />
                  </Box>
                  <VStack spacing={0} align="flex-start">
                    <Text fontWeight="bold" fontSize="sm" color="white">
                      AutoSecOops
                    </Text>
                    <Text fontSize="xs" color="blue.400">
                      Security Platform
                    </Text>
                  </VStack>
                </HStack>
              </DrawerHeader>
            </Box>
            <DrawerBody p={0}>
              <SidebarContent onNavClick={onClose} />
            </DrawerBody>
          </DrawerContent>
        </Drawer>
        <IconButton
          icon={isOpen ? <MdClose /> : <MdMenu />}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={isOpen ? onClose : onOpen}
          position="fixed"
          top={4}
          left={4}
          zIndex={10}
          bg="gray.800"
          color="gray.100"
          _hover={{ bg: 'gray.700' }}
        />
      </>
    );
  }

  return (
    <Box
      w="250px"
      bg="gray.800"
      borderRight="1px solid"
      borderColor="gray.700"
      display="flex"
      flexDirection="column"
      overflowY="auto"
      css={{
        '&::-webkit-scrollbar': {
          width: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#4A5568',
          borderRadius: '3px',
        },
      }}
    >
      <SidebarContent />
    </Box>
  );
};

export default Sidebar;
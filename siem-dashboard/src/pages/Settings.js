import React, { useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Input,
  Select,
  Button,
  Switch,
  Divider,
  FormControl,
  FormLabel,
  useToast,
  SimpleGrid,
  Icon,
} from '@chakra-ui/react';
import {
  MdSettings,
  MdNotifications,
  MdLock,
  MdPalette,
  MdApi,
} from 'react-icons/md';

const SettingSection = ({ title, description, icon, children }) => {
  return (
    <Card bg="gray.800" borderColor="gray.700" border="1px solid">
      <CardBody>
        <VStack align="stretch" spacing={4}>
          <HStack>
            <Icon as={icon} boxSize={6} color="brand.500" />
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="bold" fontSize="lg">
                {title}
              </Text>
              <Text fontSize="xs" color="gray.400">
                {description}
              </Text>
            </VStack>
          </HStack>
          <Divider borderColor="gray.700" />
          {children}
        </VStack>
      </CardBody>
    </Card>
  );
};

const Settings = () => {
  const [settings, setSettings] = useState({
    // General
    timeZone: 'UTC',
    dateFormat: 'YYYY-MM-DD',
    itemsPerPage: '10',

    // Notifications
    emailAlerts: true,
    criticialOnly: false,
    dailyDigest: true,
    notificationEmail: 'admin@example.com',

    // Security
    sessionTimeout: '30',
    requireMFA: false,
    apiKeyRotation: '90',

    // Appearance
    theme: 'dark',
    compactMode: false,

    // API
    apiBaseUrl: 'http://localhost:3001/api',
    apiTimeout: '10',
  });

  const toast = useToast();

  const handleSettingChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  const handleSave = () => {
    toast({
      title: 'Settings saved',
      description: 'Your settings have been updated successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <VStack align="stretch" spacing={6}>
      {/* General Settings */}
      <SettingSection
        title="General Settings"
        description="Configure basic application preferences"
        icon={MdSettings}
      >
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="100%">
          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              Timezone
            </FormLabel>
            <Select
              value={settings.timeZone}
              onChange={(e) => handleSettingChange('timeZone', e.target.value)}
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
            >
              <option>UTC</option>
              <option>EST</option>
              <option>CST</option>
              <option>MST</option>
              <option>PST</option>
              <option>GMT</option>
              <option>IST</option>
              <option>JST</option>
              <option>AEST</option>
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              Date Format
            </FormLabel>
            <Select
              value={settings.dateFormat}
              onChange={(e) =>
                handleSettingChange('dateFormat', e.target.value)
              }
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
            >
              <option>YYYY-MM-DD</option>
              <option>MM/DD/YYYY</option>
              <option>DD-MM-YYYY</option>
              <option>DD.MM.YYYY</option>
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              Items per Page
            </FormLabel>
            <Select
              value={settings.itemsPerPage}
              onChange={(e) =>
                handleSettingChange('itemsPerPage', e.target.value)
              }
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
            >
              <option>5</option>
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </Select>
          </FormControl>
        </SimpleGrid>
      </SettingSection>

      {/* Notification Settings */}
      <SettingSection
        title="Notifications"
        description="Manage alert and notification preferences"
        icon={MdNotifications}
      >
        <VStack align="stretch" spacing={4} w="100%">
          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Email Alerts
              </Text>
              <Text fontSize="xs" color="gray.400">
                Receive alerts via email
              </Text>
            </VStack>
            <Switch
              isChecked={settings.emailAlerts}
              onChange={(e) =>
                handleSettingChange('emailAlerts', e.target.checked)
              }
              colorScheme="brand"
            />
          </HStack>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Critical Only
              </Text>
              <Text fontSize="xs" color="gray.400">
                Only email critical severity alerts
              </Text>
            </VStack>
            <Switch
              isChecked={settings.criticialOnly}
              onChange={(e) =>
                handleSettingChange('criticialOnly', e.target.checked)
              }
              colorScheme="brand"
              isDisabled={!settings.emailAlerts}
            />
          </HStack>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Daily Digest
              </Text>
              <Text fontSize="xs" color="gray.400">
                Receive daily summary email
              </Text>
            </VStack>
            <Switch
              isChecked={settings.dailyDigest}
              onChange={(e) =>
                handleSettingChange('dailyDigest', e.target.checked)
              }
              colorScheme="brand"
              isDisabled={!settings.emailAlerts}
            />
          </HStack>

          <FormControl isDisabled={!settings.emailAlerts}>
            <FormLabel fontSize="xs" fontWeight="600">
              Notification Email
            </FormLabel>
            <Input
              value={settings.notificationEmail}
              onChange={(e) =>
                handleSettingChange('notificationEmail', e.target.value)
              }
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
              type="email"
            />
          </FormControl>
        </VStack>
      </SettingSection>

      {/* Security Settings */}
      <SettingSection
        title="Security"
        description="Configure security and access control settings"
        icon={MdLock}
      >
        <VStack align="stretch" spacing={4} w="100%">
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="100%">
            <FormControl>
              <FormLabel fontSize="xs" fontWeight="600">
                Session Timeout (minutes)
              </FormLabel>
              <Input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) =>
                  handleSettingChange('sessionTimeout', e.target.value)
                }
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
                fontSize="sm"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="xs" fontWeight="600">
                API Key Rotation (days)
              </FormLabel>
              <Input
                type="number"
                value={settings.apiKeyRotation}
                onChange={(e) =>
                  handleSettingChange('apiKeyRotation', e.target.value)
                }
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
                fontSize="sm"
              />
            </FormControl>
          </SimpleGrid>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Multi-Factor Authentication
              </Text>
              <Text fontSize="xs" color="gray.400">
                Require MFA for all users
              </Text>
            </VStack>
            <Switch
              isChecked={settings.requireMFA}
              onChange={(e) =>
                handleSettingChange('requireMFA', e.target.checked)
              }
              colorScheme="brand"
            />
          </HStack>

          <Button
            variant="outline"
            size="sm"
            w="fit-content"
            colorScheme="brand"
          >
            Change Password
          </Button>
        </VStack>
      </SettingSection>

      {/* Appearance Settings */}
      <SettingSection
        title="Appearance"
        description="Customize the look and feel of the dashboard"
        icon={MdPalette}
      >
        <VStack align="stretch" spacing={4} w="100%">
          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              Theme
            </FormLabel>
            <Select
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
            >
              <option>dark</option>
              <option>light</option>
              <option>system</option>
            </Select>
          </FormControl>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Compact Mode
              </Text>
              <Text fontSize="xs" color="gray.400">
                Reduce spacing and padding
              </Text>
            </VStack>
            <Switch
              isChecked={settings.compactMode}
              onChange={(e) =>
                handleSettingChange('compactMode', e.target.checked)
              }
              colorScheme="brand"
            />
          </HStack>
        </VStack>
      </SettingSection>

      {/* API Settings */}
      <SettingSection
        title="API Configuration"
        description="Configure API integration settings"
        icon={MdApi}
      >
        <VStack align="stretch" spacing={4} w="100%">
          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              API Base URL
            </FormLabel>
            <Input
              value={settings.apiBaseUrl}
              onChange={(e) =>
                handleSettingChange('apiBaseUrl', e.target.value)
              }
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
              fontFamily="mono"
            />
          </FormControl>

          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              API Timeout (seconds)
            </FormLabel>
            <Input
              type="number"
              value={settings.apiTimeout}
              onChange={(e) =>
                handleSettingChange('apiTimeout', e.target.value)
              }
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              fontSize="sm"
            />
          </FormControl>

          <Box>
            <Text fontSize="xs" fontWeight="600" mb={2}>
              API Keys
            </Text>
            <Button size="sm" variant="outline" colorScheme="brand">
              Manage API Keys
            </Button>
          </Box>
        </VStack>
      </SettingSection>

      {/* Save Button */}
      <HStack justify="flex-end" gap={3}>
        <Button variant="ghost">Cancel</Button>
        <Button
          variant="solid"
          onClick={handleSave}
          leftIcon={<Icon as={MdSettings} />}
        >
          Save Settings
        </Button>
      </HStack>
    </VStack>
  );
};

export default Settings;

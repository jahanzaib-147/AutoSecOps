import React, { useState, useEffect } from 'react';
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
  Spinner,
  Flex,
} from '@chakra-ui/react';
import {
  MdSettings,
  MdNotifications,
  MdLock,
  MdPalette,
  MdApi,
  MdSave,
} from 'react-icons/md';
import { settingsAPI } from '../services/api';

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
  const [settings, setSettings] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const res = await settingsAPI.get();
      setSettings(res.data);
    } catch (err) {
      toast({
        title: 'Error loading settings',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSettingChange = (section, key, value) => {
    setSettings({
      ...settings,
      [section]: {
        ...settings[section],
        [key]: value
      }
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await settingsAPI.update(settings);
      toast({
        title: 'Settings saved',
        description: 'Successfully updated in database.',
        status: 'success',
        duration: 3000,
      });
    } catch (err) {
      toast({
        title: 'Failed to save settings',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !settings) {
    return (
      <Flex h="400px" justify="center" align="center">
        <Spinner size="xl" color="brand.500" />
      </Flex>
    );
  }

  return (
    <VStack align="stretch" spacing={6}>
       <HStack justify="space-between">
        <VStack align="flex-start" spacing={0}>
          <Text fontSize="2xl" fontWeight="bold">Account Settings</Text>
          <Text color="gray.400">Configure your SIEM preferences and notifications.</Text>
        </VStack>
      </HStack>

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
                Receive alerts via email (System-wide)
              </Text>
            </VStack>
            <Switch
              isChecked={settings.notifications.emailEnabled}
              onChange={(e) =>
                handleSettingChange('notifications', 'emailEnabled', e.target.checked)
              }
              colorScheme="blue"
            />
          </HStack>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Critical Severity Only
              </Text>
              <Text fontSize="xs" color="gray.400">
                Only notify for critical severity logs
              </Text>
            </VStack>
            <Switch
              isChecked={settings.notifications.criticalOnly}
              onChange={(e) =>
                handleSettingChange('notifications', 'criticalOnly', e.target.checked)
              }
              colorScheme="blue"
            />
          </HStack>

          <FormControl>
            <FormLabel fontSize="xs" fontWeight="600">
              Digest Frequency
            </FormLabel>
            <Select
              value={settings.notifications.digestFrequency}
              onChange={(e) => handleSettingChange('notifications', 'digestFrequency', e.target.value)}
              bg="gray.700"
              borderColor="gray.600"
              fontSize="sm"
            >
              <option value="none">None</option>
              <option value="daily">Daily Summary</option>
              <option value="weekly">Weekly Summary</option>
            </Select>
          </FormControl>
        </VStack>
      </SettingSection>

      {/* Security Settings */}
      <SettingSection
        title="Security & Retention"
        description="Configure access control and data lifecycle"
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
                value={settings.security.sessionTimeout}
                onChange={(e) =>
                  handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))
                }
                bg="gray.700"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="xs" fontWeight="600">
                Log Retention (days)
              </FormLabel>
              <Input
                type="number"
                value={settings.retention.logDays}
                onChange={(e) =>
                  handleSettingChange('retention', 'logDays', parseInt(e.target.value))
                }
                bg="gray.700"
                borderColor="gray.600"
              />
            </FormControl>
          </SimpleGrid>

          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">
                Require MFA
              </Text>
              <Text fontSize="xs" color="gray.400">
                Force multi-factor authentication for all users
              </Text>
            </VStack>
            <Switch
              isChecked={settings.security.mfaRequired}
              onChange={(e) =>
                handleSettingChange('security', 'mfaRequired', e.target.checked)
              }
              colorScheme="blue"
            />
          </HStack>
        </VStack>
      </SettingSection>

      {/* Persistence Info */}
      <Box p={4} bg="blue.900" borderRadius="md" border="1px solid" borderColor="blue.700">
        <HStack>
          <Icon as={MdApi} color="blue.200" />
          <Text fontSize="xs" color="blue.100">
            Real-time Sync: Settings are now persistent in the SIEM database and affect background rule processing.
          </Text>
        </HStack>
      </Box>

      {/* Save Button */}
      <HStack justify="flex-end" py={10}>
        <Button
          variant="solid"
          colorScheme="blue"
          onClick={handleSave}
          isLoading={isSaving}
          leftIcon={<MdSave />}
          size="lg"
        >
          Save Changes
        </Button>
      </HStack>
    </VStack>
  );
};

export default Settings;
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Input,
  Icon,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  SimpleGrid,
  Button,
  Badge,
  InputGroup,
  InputLeftElement,
  Divider,
  Link,
} from '@chakra-ui/react';
import { 
  MdHelp, 
  MdSearch, 
  MdEmail, 
  MdPhone, 
  MdChat,
  MdBook,
  MdVideoLibrary,
  MdBugReport,
  MdFeedback,
} from 'react-icons/md';

const Support = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I set up my first dashboard?',
          answer: 'Navigate to the Custom Dashboard Builder from the sidebar. Click "Add Widget" to start creating your personalized security dashboard. You can choose from various chart types and data sources to visualize your security metrics.',
        },
        {
          question: 'How do I connect my database?',
          answer: 'Go to "Connect Database" in the sidebar. Enter your database credentials (host, port, username, password) and click "Test Connection". Once successful, you can select which tables to import for dashboard use.',
        },
        {
          question: 'What types of databases are supported?',
          answer: 'We support PostgreSQL, MySQL, MongoDB, SQL Server, and Oracle databases. More database types will be added in future updates.',
        },
      ],
    },
    {
      category: 'Dashboard Management',
      questions: [
        {
          question: 'How do I export my dashboard configuration?',
          answer: 'In the Custom Dashboard Builder, click the "Export" button in the top-right corner. This will download a JSON file containing your dashboard configuration that can be imported later or shared with team members.',
        },
        {
          question: 'Can I create multiple dashboards?',
          answer: 'Yes, you can create unlimited custom dashboards. Each dashboard can have different widgets, data sources, and layouts tailored to specific use cases or team requirements.',
        },
        {
          question: 'How do I share dashboards with my team?',
          answer: 'Export your dashboard as a JSON file and share it with team members. They can import it using the "Import" feature in the Custom Dashboard Builder.',
        },
      ],
    },
    {
      category: 'Security & Alerts',
      questions: [
        {
          question: 'How do I acknowledge an alert?',
          answer: 'In the Alerts page, click the "Acknowledge" button on any unacknowledged alert. This marks the alert as reviewed and removes it from the unacknowledged alerts list.',
        },
        {
          question: 'What do the different alert severity levels mean?',
          answer: 'Critical: Immediate action required, potential security breach. High: Significant security concern requiring prompt attention. Medium: Notable security event requiring investigation. Low: Minor security event for awareness.',
        },
        {
          question: 'How can I filter alerts by severity?',
          answer: 'Use the filter cards at the top of the Alerts page to quickly view alerts by severity level (Critical, High, Medium, Low) or status (Active, Resolved, Unacknowledged).',
        },
      ],
    },
    {
      category: 'User Management',
      questions: [
        {
          question: 'How do I manage user roles and permissions?',
          answer: 'Administrators can access the Admin Settings page to create and manage user roles. You can define custom permission sets for different analyst tiers and assign specific access levels to each role.',
        },
        {
          question: 'What are the default user roles?',
          answer: 'The system includes four default roles: Tier 1 Analyst (basic monitoring), Tier 2 Analyst (advanced analysis), Tier 3 Analyst (full access except admin), and Administrator (full system access).',
        },
        {
          question: 'Can I create custom user roles?',
          answer: 'Yes, administrators can create custom roles with specific permission combinations tailored to their organization\'s needs using the Role-Based Access Control panel.',
        },
      ],
    },
    {
      category: 'Troubleshooting',
      questions: [
        {
          question: 'Why can\'t I connect to my database?',
          answer: 'Check your network connectivity, ensure the database server is running, verify your credentials are correct, and confirm the database allows connections from your IP address. Also check if SSL is required for your connection.',
        },
        {
          question: 'Dashboard widgets are not loading data',
          answer: 'Verify your database connection is active, check if the selected tables have the required columns, and ensure your user account has read permissions on the selected tables.',
        },
        {
          question: 'I\'m getting permission denied errors',
          answer: 'Contact your administrator to verify your user role has the necessary permissions for the features you\'re trying to access. Check the Admin Settings page for role configurations.',
        },
      ],
    },
  ];

  const resources = [
    {
      title: 'User Guide',
      description: 'Complete documentation for all features',
      icon: MdBook,
      type: 'documentation',
    },
    {
      title: 'Video Tutorials',
      description: 'Step-by-step video guides',
      icon: MdVideoLibrary,
      type: 'video',
    },
    {
      title: 'API Documentation',
      description: 'Integration and API reference',
      icon: MdBook,
      type: 'api',
    },
  ];

  const contactOptions = [
    {
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      icon: MdEmail,
      contact: 'support@autosecoops.com',
      action: 'Send Email',
    },
    {
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: MdChat,
      contact: 'Available 9 AM - 6 PM EST',
      action: 'Start Chat',
    },
    {
      title: 'Phone Support',
      description: 'Call for urgent issues',
      icon: MdPhone,
      contact: '+1 (555) 123-4567',
      action: 'Call Now',
    },
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => 
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <VStack align="stretch" spacing={6}>
      {/* Header */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack>
            <Icon as={MdHelp} boxSize={6} color="brand.500" />
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="bold" fontSize="lg">
                Support & Help Center
              </Text>
              <Text fontSize="xs" color="gray.400">
                Find answers, guides, and get help with AutoSecOops
              </Text>
            </VStack>
          </HStack>
        </CardBody>
      </Card>

      {/* Search */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <Icon as={MdSearch} color="gray.500" />
            </InputLeftElement>
            <Input
              placeholder="Search for help articles, FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              bg="gray.700"
              border="1px solid"
              borderColor="gray.600"
              _focus={{
                borderColor: 'brand.500',
                boxShadow: '0 0 0 1px brand.500',
              }}
            />
          </InputGroup>
        </CardBody>
      </Card>

      {/* Quick Actions */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        {resources.map((resource, index) => (
          <Card key={index} bg="gray.800" borderColor="gray.700" border="1px solid" cursor="pointer" _hover={{ borderColor: 'brand.500' }}>
            <CardBody textAlign="center">
              <Icon as={resource.icon} boxSize={8} color="brand.500" mb={3} />
              <Text fontWeight="bold" mb={2}>{resource.title}</Text>
              <Text fontSize="sm" color="gray.400" mb={4}>{resource.description}</Text>
              <Button size="sm" variant="outline">View {resource.type === 'video' ? 'Videos' : 'Docs'}</Button>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>

      {/* FAQs */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <Text fontWeight="bold" fontSize="lg" mb={4}>
            Frequently Asked Questions
          </Text>
          
          {filteredFaqs.length === 0 ? (
            <Text color="gray.400" textAlign="center" py={8}>
              No FAQs found matching your search.
            </Text>
          ) : (
            <VStack align="stretch" spacing={4}>
              {filteredFaqs.map((category, categoryIndex) => (
                <Box key={categoryIndex}>
                  <HStack mb={3}>
                    <Text fontWeight="600" color="brand.400">{category.category}</Text>
                    <Badge bg="gray.700" color="gray.300">{category.questions.length}</Badge>
                  </HStack>
                  
                  <Accordion allowMultiple>
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} border="1px solid" borderColor="gray.700" borderRadius="md" mb={2}>
                        <AccordionButton _hover={{ bg: 'gray.700' }}>
                          <Box flex="1" textAlign="left">
                            <Text fontWeight="500">{faq.question}</Text>
                          </Box>
                          <AccordionIcon />
                        </AccordionButton>
                        <AccordionPanel pb={4}>
                          <Text color="gray.300" lineHeight="1.6">
                            {faq.answer}
                          </Text>
                        </AccordionPanel>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </Box>
              ))}
            </VStack>
          )}
        </CardBody>
      </Card>

      {/* Contact Support */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <Text fontWeight="bold" fontSize="lg" mb={4}>
            Contact Support
          </Text>
          
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            {contactOptions.map((option, index) => (
              <Card key={index} bg="gray.700" borderColor="gray.600" border="1px solid">
                <CardBody textAlign="center">
                  <Icon as={option.icon} boxSize={6} color="brand.500" mb={3} />
                  <Text fontWeight="600" mb={2}>{option.title}</Text>
                  <Text fontSize="sm" color="gray.400" mb={2}>{option.description}</Text>
                  <Text fontSize="sm" fontFamily="mono" color="brand.400" mb={4}>
                    {option.contact}
                  </Text>
                  <Button size="sm" w="full">{option.action}</Button>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </CardBody>
      </Card>

      {/* Additional Resources */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <Text fontWeight="bold" fontSize="lg" mb={4}>
            Additional Resources
          </Text>
          
          <VStack align="stretch" spacing={3}>
            <HStack justify="space-between" p={3} bg="gray.700" borderRadius="md">
              <HStack>
                <Icon as={MdBugReport} color="warning" />
                <VStack align="flex-start" spacing={0}>
                  <Text fontWeight="600" fontSize="sm">Report a Bug</Text>
                  <Text fontSize="xs" color="gray.400">Found an issue? Let us know</Text>
                </VStack>
              </HStack>
              <Button size="sm" variant="outline">Report</Button>
            </HStack>
            
            <HStack justify="space-between" p={3} bg="gray.700" borderRadius="md">
              <HStack>
                <Icon as={MdFeedback} color="brand.500" />
                <VStack align="flex-start" spacing={0}>
                  <Text fontWeight="600" fontSize="sm">Feature Request</Text>
                  <Text fontSize="xs" color="gray.400">Suggest new features or improvements</Text>
                </VStack>
              </HStack>
              <Button size="sm" variant="outline">Suggest</Button>
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
};

export default Support;
import { Email } from '@/types/email';

// Enhanced email data from the provided Excel data with comprehensive analysis
export const sampleEmails: Email[] = [
  {
    id: '1',
    sender: 'eve@startup.io',
    subject: 'Help required with account verification',
    body: 'Do you support integration with third-party APIs? Specifically, I\'m looking for CRM integration options.',
    sentDate: '2025-08-19T00:58:00Z',
    priority: 'normal',
    sentiment: 'neutral',
    category: 'Integration Support',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['eve@startup.io'],
      requirements: ['CRM integration', 'third-party API support', 'account verification'],
      sentimentIndicators: ['looking for', 'support']
    }
  },
  {
    id: '2',
    sender: 'diana@client.co',
    subject: 'General query about subscription',
    body: 'Hi team, I am unable to log into my account since yesterday. Could you please help me resolve this issue?',
    sentDate: '2025-08-25T00:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Login Issues',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['diana@client.co'],
      requirements: ['login assistance', 'account access', 'subscription query'],
      sentimentIndicators: ['unable', 'help me resolve', 'since yesterday']
    }
  },
  {
    id: '3',
    sender: 'eve@startup.io',
    subject: 'Immediate support needed for billing error',
    body: 'Hello, I wanted to understand the pricing tiers better. Could you share a detailed breakdown?',
    sentDate: '2025-08-20T12:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Billing Support',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['eve@startup.io'],
      requirements: ['billing error', 'pricing tiers', 'detailed breakdown'],
      sentimentIndicators: ['immediate support', 'billing error']
    }
  },
  {
    id: '4',
    sender: 'alice@example.com',
    subject: 'Urgent request: system access blocked',
    body: 'Hi team, I am unable to log into my account since yesterday. Could you please help me resolve this issue?',
    sentDate: '2025-08-21T21:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'System Access',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['system access', 'account recovery', 'login assistance'],
      sentimentIndicators: ['urgent', 'blocked', 'unable', 'since yesterday']
    }
  },
  {
    id: '5',
    sender: 'eve@startup.io',
    subject: 'Question: integration with API',
    body: 'Despite multiple attempts, I cannot reset my password. The reset link doesn\'t seem to work.',
    sentDate: '2025-08-20T04:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Password Reset',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['eve@startup.io'],
      requirements: ['password reset', 'API integration', 'reset link'],
      sentimentIndicators: ['multiple attempts', 'cannot reset', 'doesn\'t work']
    }
  },
  {
    id: '6',
    sender: 'alice@example.com',
    subject: 'Critical help needed for downtime',
    body: 'Hi team, I am unable to log into my account since yesterday. Could you please help me resolve this issue?',
    sentDate: '2025-08-18T08:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'System Downtime',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['downtime support', 'login assistance', 'critical help'],
      sentimentIndicators: ['critical', 'downtime', 'unable to log in']
    }
  },
  {
    id: '7',
    sender: 'diana@client.co',
    subject: 'Help required with account verification',
    body: 'There is a billing error where I was charged twice. This needs immediate correction.',
    sentDate: '2025-08-20T19:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Billing Error',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['diana@client.co'],
      requirements: ['billing error', 'double charge', 'immediate correction', 'account verification'],
      sentimentIndicators: ['billing error', 'charged twice', 'immediate correction']
    }
  },
  {
    id: '8',
    sender: 'diana@client.co',
    subject: 'Support needed for login issue',
    body: 'I am facing issues with verifying my account. The verification email never arrived. Can you assist?',
    sentDate: '2025-08-23T06:58:00Z',
    priority: 'normal',
    sentiment: 'negative',
    category: 'Account Verification',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['diana@client.co'],
      requirements: ['account verification', 'verification email', 'login issue'],
      sentimentIndicators: ['facing issues', 'never arrived', 'assist']
    }
  },
  {
    id: '9',
    sender: 'alice@example.com',
    subject: 'General query about subscription',
    body: 'Our servers are down, and we need immediate support. This is highly critical.',
    sentDate: '2025-08-26T02:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Server Downtime',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['server support', 'immediate assistance', 'subscription query'],
      sentimentIndicators: ['servers down', 'immediate support', 'highly critical']
    }
  },
  {
    id: '10',
    sender: 'alice@example.com',
    subject: 'Help required with account verification',
    body: 'Do you support integration with third-party APIs? Specifically, I\'m looking for CRM integration options.',
    sentDate: '2025-08-21T13:58:00Z',
    priority: 'normal',
    sentiment: 'neutral',
    category: 'Integration Support',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['CRM integration', 'third-party API support', 'account verification'],
      sentimentIndicators: ['looking for', 'support']
    }
  },
  {
    id: '11',
    sender: 'diana@client.co',
    subject: 'Support needed for login issue',
    body: 'Hi team, I am unable to log into my account since yesterday. Could you please help me resolve this issue?',
    sentDate: '2025-08-26T15:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Login Issues',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['diana@client.co'],
      requirements: ['login assistance', 'account access', 'support needed'],
      sentimentIndicators: ['unable', 'help me resolve', 'since yesterday']
    }
  },
  {
    id: '12',
    sender: 'alice@example.com',
    subject: 'Help required with account verification',
    body: 'Do you support integration with third-party APIs? Specifically, I\'m looking for CRM integration options.',
    sentDate: '2025-08-24T05:58:00Z',
    priority: 'normal',
    sentiment: 'neutral',
    category: 'Integration Support',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['CRM integration', 'third-party API support', 'account verification'],
      sentimentIndicators: ['looking for', 'support']
    }
  },
  {
    id: '13',
    sender: 'eve@startup.io',
    subject: 'Critical help needed for downtime',
    body: 'Our servers are down, and we need immediate support. This is highly critical.',
    sentDate: '2025-08-21T19:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Server Downtime',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['eve@startup.io'],
      requirements: ['server support', 'immediate assistance', 'critical help'],
      sentimentIndicators: ['servers down', 'immediate support', 'highly critical']
    }
  },
  {
    id: '14',
    sender: 'alice@example.com',
    subject: 'Query about product pricing',
    body: 'There is a billing error where I was charged twice. This needs immediate correction.',
    sentDate: '2025-08-24T13:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Billing Error',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['billing error', 'double charge', 'immediate correction', 'pricing query'],
      sentimentIndicators: ['billing error', 'charged twice', 'immediate correction']
    }
  },
  {
    id: '15',
    sender: 'alice@example.com',
    subject: 'General query about subscription',
    body: 'I am facing issues with verifying my account. The verification email never arrived. Can you assist?',
    sentDate: '2025-08-26T01:58:00Z',
    priority: 'normal',
    sentiment: 'negative',
    category: 'Account Verification',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['account verification', 'verification email', 'subscription query'],
      sentimentIndicators: ['facing issues', 'never arrived', 'assist']
    }
  },
  {
    id: '16',
    sender: 'alice@example.com',
    subject: 'Immediate support needed for billing error',
    body: 'Despite multiple attempts, I cannot reset my password. The reset link doesn\'t seem to work.',
    sentDate: '2025-08-19T07:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Password Reset',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['alice@example.com'],
      requirements: ['password reset', 'billing error', 'reset link', 'immediate support'],
      sentimentIndicators: ['multiple attempts', 'cannot reset', 'doesn\'t work', 'immediate support']
    }
  },
  {
    id: '17',
    sender: 'charlie@partner.org',
    subject: 'Help required with account verification',
    body: 'This is urgent – our system is completely inaccessible, and this is affecting our operations.',
    sentDate: '2025-08-18T00:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'System Access',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['charlie@partner.org'],
      requirements: ['system access', 'account verification', 'operations impact'],
      sentimentIndicators: ['urgent', 'completely inaccessible', 'affecting operations']
    }
  },
  {
    id: '18',
    sender: 'diana@client.co',
    subject: 'Request for refund process clarification',
    body: 'Could you clarify the steps involved in requesting a refund? I submitted one last week but have no update.',
    sentDate: '2025-08-22T17:58:00Z',
    priority: 'normal',
    sentiment: 'neutral',
    category: 'Refund Process',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['diana@client.co'],
      requirements: ['refund process', 'refund steps', 'status update'],
      sentimentIndicators: ['clarify', 'submitted', 'no update']
    }
  },
  {
    id: '19',
    sender: 'eve@startup.io',
    subject: 'Query about product pricing',
    body: 'Our servers are down, and we need immediate support. This is highly critical.',
    sentDate: '2025-08-22T09:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Server Downtime',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['eve@startup.io'],
      requirements: ['server support', 'immediate assistance', 'pricing query'],
      sentimentIndicators: ['servers down', 'immediate support', 'highly critical']
    }
  },
  {
    id: '20',
    sender: 'bob@customer.com',
    subject: 'Urgent request: system access blocked',
    body: 'Despite multiple attempts, I cannot reset my password. The reset link doesn\'t seem to work.',
    sentDate: '2025-08-19T13:58:00Z',
    priority: 'urgent',
    sentiment: 'negative',
    category: 'Password Reset',
    status: 'pending',
    extractedInfo: {
      contactDetails: ['bob@customer.com'],
      requirements: ['password reset', 'system access', 'reset link'],
      sentimentIndicators: ['urgent', 'multiple attempts', 'cannot reset', 'doesn\'t work']
    }
  }
];

// Knowledge Base for RAG (Retrieval-Augmented Generation)
export const knowledgeBase = {
  'Integration Support': {
    context: 'Our platform supports extensive third-party integrations including CRM systems, payment processors, and API connections.',
    solutions: [
      'We offer REST API endpoints for custom integrations',
      'Pre-built connectors for Salesforce, HubSpot, and Zapier',
      'Webhook support for real-time data synchronization',
      'Comprehensive API documentation available in our developer portal'
    ],
    escalation: 'For complex integration needs, our technical team can provide custom solutions within 2-3 business days.'
  },
  'Login Issues': {
    context: 'Login problems are typically caused by incorrect credentials, account lockouts, or browser cache issues.',
    solutions: [
      'Try clearing your browser cache and cookies',
      'Use the "Forgot Password" feature to reset your password',
      'Ensure you\'re using the correct email address associated with your account',
      'Check if your account has been temporarily locked due to multiple failed attempts'
    ],
    escalation: 'If issues persist, we can manually reset your account access within 1 hour.'
  },
  'Billing Support': {
    context: 'Billing inquiries include pricing questions, payment issues, and subscription management.',
    solutions: [
      'Our Basic plan starts at $29/month with core features',
      'Pro plan at $79/month includes advanced analytics and integrations',
      'Enterprise plan offers custom pricing and dedicated support',
      'All plans include 30-day money-back guarantee'
    ],
    escalation: 'Billing errors are resolved within 24 hours with immediate account credits applied.'
  },
  'System Access': {
    context: 'System access issues can be related to permissions, account status, or technical problems.',
    solutions: [
      'Verify your account is active and not suspended',
      'Check if you have the correct permissions for the requested features',
      'Try accessing from a different browser or device',
      'Ensure your internet connection is stable'
    ],
    escalation: 'Critical access issues are escalated to our infrastructure team for immediate resolution.'
  },
  'Password Reset': {
    context: 'Password reset issues are commonly caused by email delivery problems or expired reset links.',
    solutions: [
      'Check your spam/junk folder for the reset email',
      'Ensure the email address is correct and active',
      'Reset links expire after 24 hours for security',
      'Try requesting a new reset link if the current one is expired'
    ],
    escalation: 'If email delivery fails, we can manually reset your password and send new credentials.'
  },
  'Server Downtime': {
    context: 'Server downtime is rare but can occur during maintenance or unexpected technical issues.',
    solutions: [
      'Check our status page at status.ourcompany.com for real-time updates',
      'Most maintenance windows are scheduled during off-peak hours',
      'We provide advance notice for planned maintenance',
      'Emergency issues are resolved within 30 minutes of detection'
    ],
    escalation: 'Critical downtime issues trigger immediate escalation to our on-call engineering team.'
  },
  'Billing Error': {
    context: 'Billing errors include duplicate charges, incorrect amounts, or payment processing issues.',
    solutions: [
      'Duplicate charges are automatically detected and refunded within 24 hours',
      'Incorrect amounts are corrected immediately upon verification',
      'Payment processing issues are resolved by updating payment methods',
      'All billing corrections include detailed explanations'
    ],
    escalation: 'Billing errors are handled by our finance team with immediate resolution and compensation.'
  },
  'Account Verification': {
    context: 'Account verification ensures security and compliance with our terms of service.',
    solutions: [
      'Verification emails are sent immediately upon account creation',
      'Check spam/junk folders if verification email is not received',
      'Verification links are valid for 7 days',
      'Manual verification can be completed with valid ID documents'
    ],
    escalation: 'Verification issues are resolved within 2 hours by our support team.'
  },
  'Refund Process': {
    context: 'Our refund process is designed to be simple and customer-friendly.',
    solutions: [
      'Refund requests are processed within 5-7 business days',
      'Full refunds available within 30 days of purchase',
      'Partial refunds considered for unused portions of subscriptions',
      'Refund status can be tracked in your account dashboard'
    ],
    escalation: 'Refund requests are reviewed by our finance team within 24 hours.'
  }
};

export const generateAIResponse = (email: Email): string => {
  const knowledge = knowledgeBase[email.category as keyof typeof knowledgeBase];
  
  // Base response templates with enhanced context awareness
  const baseResponses = {
    urgent: {
      positive: `Thank you for reaching out! I understand this is urgent and I appreciate your patience. I'm prioritizing your ${email.category.toLowerCase()} request and will ensure immediate attention.`,
      negative: `I sincerely apologize for the urgent issue you're experiencing with ${email.category.toLowerCase()}. I understand how critical this is and I'm escalating this immediately to our technical team for rapid resolution.`,
      neutral: `I've received your urgent ${email.category.toLowerCase()} request and am treating it with high priority. I'll provide you with an update within the next hour.`
    },
    normal: {
      positive: `Thank you for your ${email.category.toLowerCase()} inquiry! I'm happy to help and appreciate your interest in our services.`,
      negative: `I apologize for the trouble you're experiencing with ${email.category.toLowerCase()}. I understand how frustrating this must be, and I'm here to help resolve this issue quickly.`,
      neutral: `Thank you for contacting us regarding your ${email.category.toLowerCase()}. I'll be happy to assist you with this matter.`
    }
  };

  // Get base response
  const baseResponse = baseResponses[email.priority][email.sentiment];
  
  // Add contextual information from knowledge base (RAG)
  let contextualInfo = '';
  if (knowledge) {
    contextualInfo = `\n\nBased on your ${email.category.toLowerCase()} inquiry, here's what I can help you with:\n\n`;
    
    // Add relevant solutions based on extracted requirements
    const relevantSolutions = knowledge.solutions.filter(solution => 
      email.extractedInfo.requirements.some(req => 
        solution.toLowerCase().includes(req.toLowerCase()) || 
        req.toLowerCase().includes(solution.toLowerCase().split(' ')[0])
      )
    );
    
    if (relevantSolutions.length > 0) {
      contextualInfo += relevantSolutions.slice(0, 2).map(solution => `• ${solution}`).join('\n');
    } else {
      contextualInfo += knowledge.solutions.slice(0, 2).map(solution => `• ${solution}`).join('\n');
    }
    
    // Add escalation information for urgent cases
    if (email.priority === 'urgent') {
      contextualInfo += `\n\n${knowledge.escalation}`;
    }
  }

  // Add specific context based on requirements
  let specificContext = '';
  if (email.extractedInfo.requirements.includes('login assistance') || email.extractedInfo.requirements.includes('account access')) {
    specificContext = '\n\nI\'ll guide you through the login process and ensure your account access is restored. Please try the suggested solutions above, and if the issue persists, I\'ll escalate this to our technical team.';
  } else if (email.extractedInfo.requirements.includes('billing error') || email.extractedInfo.requirements.includes('double charge')) {
    specificContext = '\n\nI\'ll review your billing details immediately and ensure any discrepancies are resolved promptly. You\'ll receive a detailed explanation of any corrections made to your account.';
  } else if (email.extractedInfo.requirements.includes('integration support') || email.extractedInfo.requirements.includes('API integration')) {
    specificContext = '\n\nI\'ll provide you with detailed integration documentation and connect you with our technical team if needed. Our API documentation includes code examples and best practices.';
  } else if (email.extractedInfo.requirements.includes('server support') || email.extractedInfo.requirements.includes('downtime support')) {
    specificContext = '\n\nI\'m immediately escalating this to our infrastructure team. We monitor our systems 24/7 and will resolve this as quickly as possible. You\'ll receive updates every 15 minutes until resolved.';
  }

  return baseResponse + contextualInfo + specificContext;
};
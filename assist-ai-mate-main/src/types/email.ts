export interface Email {
  id: string;
  sender: string;
  subject: string;
  body: string;
  sentDate: string;
  priority: 'urgent' | 'normal';
  sentiment: 'positive' | 'negative' | 'neutral';
  category: string;
  status: 'pending' | 'reviewed' | 'responded';
  aiResponse?: string;
  extractedInfo: {
    contactDetails: string[];
    requirements: string[];
    sentimentIndicators: string[];
  };
}

export interface EmailStats {
  total: number;
  urgent: number;
  pending: number;
  responded: number;
  sentimentBreakdown: {
    positive: number;
    negative: number;
    neutral: number;
  };
}
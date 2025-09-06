import { useState, useEffect } from 'react';
import { pipeline } from '@huggingface/transformers';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Email } from '@/types/email';
import { generateAIResponse, knowledgeBase } from '@/data/sampleEmails';
import { Bot, Sparkles, Brain, MessageSquare, Database, Zap } from 'lucide-react';

interface AIProcessorProps {
  emails: Email[];
  onProcessingComplete: (processedEmails: Email[]) => void;
}

export const AIProcessor = ({ emails, onProcessingComplete }: AIProcessorProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [classifier, setClassifier] = useState<any>(null);

  useEffect(() => {
    initializeAI();
  }, []);

  const initializeAI = async () => {
    try {
      setCurrentStep('Initializing AI models...');
      // Initialize sentiment analysis pipeline
      const sentimentClassifier = await pipeline(
        'sentiment-analysis',
        'Xenova/distilbert-base-uncased-finetuned-sst-2-english'
      );
      setClassifier(sentimentClassifier);
    } catch (error) {
      console.error('Failed to initialize AI:', error);
    }
  };

  const processSentiment = async (text: string): Promise<'positive' | 'negative' | 'neutral'> => {
    if (!classifier) return 'neutral';
    
    try {
      const result = await classifier(text);
      const sentiment = result[0];
      
      if (sentiment.label === 'POSITIVE' && sentiment.score > 0.6) return 'positive';
      if (sentiment.label === 'NEGATIVE' && sentiment.score > 0.6) return 'negative';
      return 'neutral';
    } catch (error) {
      console.error('Sentiment analysis error:', error);
      return 'neutral';
    }
  };

  const analyzeEmailPriority = (email: Email): 'urgent' | 'normal' => {
    const urgentKeywords = [
      'urgent', 'critical', 'immediate', 'emergency', 'asap', 'cannot access', 
      'blocked', 'down', 'broken', 'not working', 'failed', 'error', 'issue',
      'billing error', 'double charge', 'servers down', 'completely inaccessible'
    ];
    
    const emailText = `${email.subject} ${email.body}`.toLowerCase();
    const hasUrgentKeywords = urgentKeywords.some(keyword => emailText.includes(keyword));
    
    // Check for time-sensitive indicators
    const timeIndicators = ['since yesterday', 'multiple attempts', 'doesn\'t work', 'never arrived'];
    const hasTimeIndicators = timeIndicators.some(indicator => emailText.includes(indicator));
    
    return (hasUrgentKeywords || hasTimeIndicators) ? 'urgent' : 'normal';
  };

  const categorizeEmail = (email: Email): string => {
    const subject = email.subject.toLowerCase();
    const body = email.body.toLowerCase();
    const combinedText = `${subject} ${body}`;
    
    // Enhanced categorization logic
    if (combinedText.includes('login') || combinedText.includes('unable to log') || combinedText.includes('access blocked')) {
      return 'Login Issues';
    } else if (combinedText.includes('billing') || combinedText.includes('charged twice') || combinedText.includes('pricing')) {
      return 'Billing Support';
    } else if (combinedText.includes('integration') || combinedText.includes('api') || combinedText.includes('crm')) {
      return 'Integration Support';
    } else if (combinedText.includes('password') || combinedText.includes('reset link')) {
      return 'Password Reset';
    } else if (combinedText.includes('server') || combinedText.includes('downtime') || combinedText.includes('down')) {
      return 'Server Downtime';
    } else if (combinedText.includes('verification') || combinedText.includes('verify')) {
      return 'Account Verification';
    } else if (combinedText.includes('refund')) {
      return 'Refund Process';
    } else if (combinedText.includes('system access') || combinedText.includes('inaccessible')) {
      return 'System Access';
    } else {
      return 'General Support';
    }
  };

  const extractEnhancedInfo = (email: Email) => {
    const text = `${email.subject} ${email.body}`.toLowerCase();
    
    // Extract contact details
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const phoneRegex = /(\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g;
    const contactDetails = [
      ...(text.match(emailRegex) || []),
      ...(text.match(phoneRegex) || [])
    ];
    
    // Extract requirements based on context
    const requirements = [];
    if (text.includes('login') || text.includes('access')) requirements.push('login assistance');
    if (text.includes('billing') || text.includes('charge')) requirements.push('billing support');
    if (text.includes('integration') || text.includes('api')) requirements.push('integration support');
    if (text.includes('password') || text.includes('reset')) requirements.push('password reset');
    if (text.includes('server') || text.includes('downtime')) requirements.push('server support');
    if (text.includes('verification') || text.includes('verify')) requirements.push('account verification');
    if (text.includes('refund')) requirements.push('refund process');
    
    // Extract sentiment indicators
    const negativeWords = ['unable', 'cannot', 'failed', 'error', 'issue', 'problem', 'broken', 'not working'];
    const positiveWords = ['thank', 'appreciate', 'helpful', 'great', 'excellent'];
    const urgentWords = ['urgent', 'critical', 'immediate', 'asap', 'emergency'];
    
    const sentimentIndicators = [
      ...negativeWords.filter(word => text.includes(word)),
      ...positiveWords.filter(word => text.includes(word)),
      ...urgentWords.filter(word => text.includes(word))
    ];
    
    return {
      contactDetails: [...new Set(contactDetails)],
      requirements: [...new Set(requirements)],
      sentimentIndicators: [...new Set(sentimentIndicators)]
    };
  };

  const processEmails = async () => {
    if (!classifier || emails.length === 0) return;

    setIsProcessing(true);
    setProgress(0);
    
    const processedEmails: Email[] = [];

    for (let i = 0; i < emails.length; i++) {
      const email = emails[i];
      setCurrentStep(`Analyzing email ${i + 1} of ${emails.length}...`);
      setProgress((i / emails.length) * 80);

      // Enhanced sentiment analysis using HuggingFace
      const emailText = `${email.subject} ${email.body}`;
      const aiSentiment = await processSentiment(emailText);
      
      // Enhanced analysis with priority and categorization
      const priority = analyzeEmailPriority(email);
      const category = categorizeEmail(email);
      const extractedInfo = extractEnhancedInfo(email);
      
      // Generate contextual AI response using RAG
      const updatedEmail = {
        ...email,
        priority,
        category,
        sentiment: aiSentiment,
        extractedInfo,
        aiResponse: generateAIResponse({
          ...email,
          priority,
          category,
          sentiment: aiSentiment,
          extractedInfo
        })
      };

      processedEmails.push(updatedEmail);
      
      // Small delay to show progress
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    setCurrentStep('Finalizing AI processing...');
    setProgress(100);

    setTimeout(() => {
      onProcessingComplete(processedEmails);
      setIsProcessing(false);
      setProgress(0);
      setCurrentStep('');
    }, 500);
  };

  if (!classifier) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Brain className="w-4 h-4 text-primary animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Initializing AI Models</h3>
            <p className="text-sm text-muted-foreground">Loading HuggingFace transformers...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">AI Processing Engine</h3>
              <p className="text-sm text-muted-foreground">
                Enhanced sentiment analysis and response generation
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="gap-1">
              <Sparkles className="w-3 h-3" />
              HuggingFace
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <MessageSquare className="w-3 h-3" />
              GPT-like
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Brain className="w-6 h-6 text-primary mx-auto mb-2" />
            <h4 className="font-medium text-sm">Sentiment Analysis</h4>
            <p className="text-xs text-muted-foreground">DistilBERT Model</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Sparkles className="w-6 h-6 text-primary mx-auto mb-2" />
            <h4 className="font-medium text-sm">Priority Detection</h4>
            <p className="text-xs text-muted-foreground">Keyword Analysis</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Database className="w-6 h-6 text-primary mx-auto mb-2" />
            <h4 className="font-medium text-sm">RAG System</h4>
            <p className="text-xs text-muted-foreground">Knowledge Base</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Zap className="w-6 h-6 text-primary mx-auto mb-2" />
            <h4 className="font-medium text-sm">Auto-Response</h4>
            <p className="text-xs text-muted-foreground">Context-Aware</p>
          </div>
        </div>

        {isProcessing ? (
          <div className="space-y-3">
            <Progress value={progress} className="w-full" />
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100" />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
              <span className="text-sm text-muted-foreground ml-2">{currentStep}</span>
            </div>
          </div>
        ) : (
          <Button 
            onClick={processEmails} 
            className="w-full gap-2"
            disabled={emails.length === 0}
          >
            <Bot className="w-4 h-4" />
            Run AI Analysis ({emails.length} emails)
          </Button>
        )}
      </div>
    </Card>
  );
};
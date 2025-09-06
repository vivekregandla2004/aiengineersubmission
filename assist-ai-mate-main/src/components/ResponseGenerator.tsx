import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Email } from '@/types/email';
import { 
  Bot, 
  Wand2, 
  Send, 
  Copy, 
  ThumbsUp, 
  ThumbsDown,
  Sparkles,
  MessageSquare,
  Clock
} from 'lucide-react';

interface ResponseGeneratorProps {
  email: Email;
  onResponseUpdate: (response: string) => void;
}

export const ResponseGenerator = ({ email, onResponseUpdate }: ResponseGeneratorProps) => {
  const [currentResponse, setCurrentResponse] = useState(email.aiResponse || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [responseVariants, setResponseVariants] = useState<string[]>([]);

  const ragKnowledgeBase = {
    'login assistance': {
      steps: [
        'Visit our login page at app.example.com/login',
        'Enter your registered email address',
        'Click "Forgot Password" if needed',
        'Check your email for the reset link'
      ],
      commonIssues: 'Login issues are often caused by password expiration or account lockouts.'
    },
    'billing support': {
      steps: [
        'Review your billing statement in Account Settings',
        'Check for any duplicate charges',
        'Contact billing@example.com for refunds',
        'Allow 3-5 business days for processing'
      ],
      commonIssues: 'Billing discrepancies usually occur due to proration or plan changes.'
    },
    'integration support': {
      steps: [
        'Access our API documentation at docs.example.com',
        'Generate your API key in the developer portal',
        'Test the connection using our sandbox environment',
        'Contact tech@example.com for advanced support'
      ],
      commonIssues: 'Integration issues often stem from incorrect API endpoints or authentication.'
    }
  };

  const generateRAGResponse = () => {
    const relevantKnowledge = email.extractedInfo.requirements
      .map(req => ragKnowledgeBase[req as keyof typeof ragKnowledgeBase])
      .filter(Boolean)[0];

    if (!relevantKnowledge) return null;

    let ragResponse = `I'd be happy to help you with ${email.category.toLowerCase()}. `;
    
    if (email.sentiment === 'negative') {
      ragResponse += `I understand how frustrating this must be, and I'm here to resolve this quickly. `;
    }
    
    ragResponse += `Here are the specific steps to resolve your issue:\n\n`;
    
    relevantKnowledge.steps.forEach((step, index) => {
      ragResponse += `${index + 1}. ${step}\n`;
    });
    
    ragResponse += `\n${relevantKnowledge.commonIssues}\n\n`;
    ragResponse += `If you continue to experience issues, please don't hesitate to reach out. I'm here to ensure you have a smooth experience with our platform.`;

    return ragResponse;
  };

  const generateVariants = async () => {
    setIsGenerating(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const baseResponse = currentResponse;
    const ragResponse = generateRAGResponse();
    
    const variants = [
      // Professional variant
      `Dear ${email.sender.split('@')[0]},\n\nThank you for contacting our support team regarding your ${email.category.toLowerCase()}. I understand ${email.sentiment === 'negative' ? 'the frustration this may cause' : 'your inquiry'} and I'm committed to providing you with a swift resolution.\n\n${ragResponse ? ragResponse : baseResponse}\n\nBest regards,\nSupport Team`,
      
      // Friendly variant
      `Hi there!\n\nThanks for reaching out! ${email.sentiment === 'negative' ? 'I can see you\'re having some trouble, and I\'m here to help get this sorted out for you.' : 'I\'m excited to help you with your question!'}\n\n${ragResponse ? ragResponse : baseResponse}\n\nLet me know if you need anything else!\nCheers,\nSupport Team`,
      
      // Concise variant
      `Hello,\n\nI've received your ${email.category.toLowerCase()} request. ${email.priority === 'urgent' ? 'I\'m treating this as high priority and will resolve it quickly.' : 'I\'ll help you resolve this.'}\n\n${ragResponse ? ragResponse.split('\n\n')[1] : baseResponse}\n\nSupport Team`
    ];
    
    setResponseVariants(variants);
    setIsGenerating(false);
  };

  const selectVariant = (variant: string) => {
    setCurrentResponse(variant);
    onResponseUpdate(variant);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      {/* Current Response */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Bot className="w-4 h-4 text-primary" />
            AI-Generated Response
          </h4>
          <div className="flex gap-2">
            <Badge variant="outline" className="gap-1">
              <Sparkles className="w-3 h-3" />
              {email.sentiment}
            </Badge>
            <Badge variant={email.priority === 'urgent' ? 'destructive' : 'secondary'}>
              {email.priority}
            </Badge>
          </div>
        </div>
        
        <Textarea
          value={currentResponse}
          onChange={(e) => {
            setCurrentResponse(e.target.value);
            onResponseUpdate(e.target.value);
          }}
          rows={8}
          className="resize-none mb-4"
          placeholder="AI response will appear here..."
        />
        
        <div className="flex gap-2">
          <Button onClick={generateVariants} disabled={isGenerating} className="gap-2">
            <Wand2 className="w-4 h-4" />
            {isGenerating ? 'Generating...' : 'Generate Variants'}
          </Button>
          <Button variant="outline" onClick={() => copyToClipboard(currentResponse)} className="gap-2">
            <Copy className="w-4 h-4" />
            Copy
          </Button>
          <Button variant="default" className="gap-2">
            <Send className="w-4 h-4" />
            Send Response
          </Button>
        </div>
      </Card>

      {/* Response Variants */}
      {responseVariants.length > 0 && (
        <Card className="p-6">
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Response Variants
          </h4>
          
          <div className="space-y-4">
            {responseVariants.map((variant, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">
                    {index === 0 ? 'Professional' : index === 1 ? 'Friendly' : 'Concise'}
                  </Badge>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => selectVariant(variant)}>
                      Use This
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => copyToClipboard(variant)}>
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded max-h-32 overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans">{variant}</pre>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* RAG Knowledge Base Info */}
      <Card className="p-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Knowledge Base Context
        </h4>
        
        <div className="space-y-3">
          <div className="text-sm">
            <span className="font-medium text-foreground">Detected Requirements:</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {email.extractedInfo.requirements.map((req, i) => (
                <Badge key={i} variant="outline">{req}</Badge>
              ))}
            </div>
          </div>
          
          <Separator />
          
          <div className="text-sm">
            <span className="font-medium text-foreground">Available Solutions:</span>
            <div className="mt-2 space-y-1">
              {email.extractedInfo.requirements
                .filter(req => ragKnowledgeBase[req as keyof typeof ragKnowledgeBase])
                .map((req, i) => (
                  <div key={i} className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span className="capitalize">{req}</span>
                    <Badge variant="secondary" className="text-xs">Available</Badge>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Response Quality Feedback */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Rate response quality:</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="gap-1">
              <ThumbsUp className="w-3 h-3" />
              Good
            </Button>
            <Button size="sm" variant="outline" className="gap-1">
              <ThumbsDown className="w-3 h-3" />
              Improve
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
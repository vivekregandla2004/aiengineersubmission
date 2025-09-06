import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Email } from '@/types/email';
import { ResponseGenerator } from './ResponseGenerator';
import { 
  X, 
  User, 
  Calendar, 
  AlertTriangle, 
  Clock,
  Sparkles,
  Mail,
  Phone,
  MessageSquare
} from 'lucide-react';

interface EmailDetailProps {
  email: Email;
  onClose: () => void;
}

export const EmailDetail = ({ email, onClose }: EmailDetailProps) => {
  const [currentEmail, setCurrentEmail] = useState(email);

  const handleResponseUpdate = (response: string) => {
    setCurrentEmail(prev => ({
      ...prev,
      aiResponse: response
    }));
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-success bg-success-light border-success/20';
      case 'negative': return 'text-negative bg-urgent-light border-urgent/20';
      default: return 'text-neutral bg-warning-light border-warning/20';
    }
  };

  const getPriorityIcon = (priority: string) => {
    return priority === 'urgent' ? (
      <AlertTriangle className="w-4 h-4 text-urgent" />
    ) : (
      <Clock className="w-4 h-4 text-muted-foreground" />
    );
  };

  return (
    <div className="w-1/2 bg-card backdrop-blur-sm">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-foreground">Email Details</h2>
            {getPriorityIcon(currentEmail.priority)}
            <Badge className={getSentimentColor(currentEmail.sentiment)}>
              {currentEmail.sentiment}
            </Badge>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6 max-h-[calc(100vh-140px)] overflow-y-auto">
        {/* Email Header */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">{currentEmail.sender}</h3>
                <p className="text-sm text-muted-foreground">Sender</p>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h4 className="font-semibold text-foreground mb-2">{currentEmail.subject}</h4>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(currentEmail.sentDate).toLocaleString()}
                </div>
                <Badge variant="outline">{currentEmail.category}</Badge>
                <Badge variant={currentEmail.priority === 'urgent' ? 'destructive' : 'secondary'}>
                  {currentEmail.priority}
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Email Body */}
        <Card className="p-6">
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Message Content
          </h4>
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-foreground leading-relaxed">{currentEmail.body}</p>
          </div>
        </Card>

        {/* Extracted Information */}
        <Card className="p-6">
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI-Extracted Information
          </h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-foreground mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Contact Details
              </h5>
              <div className="flex flex-wrap gap-2">
                {currentEmail.extractedInfo.contactDetails.map((contact, i) => (
                  <Badge key={i} variant="outline">{contact}</Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-foreground mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Requirements
              </h5>
              <div className="flex flex-wrap gap-2">
                {currentEmail.extractedInfo.requirements.map((req, i) => (
                  <Badge key={i} variant="secondary">{req}</Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-foreground mb-2">Sentiment Indicators</h5>
              <div className="flex flex-wrap gap-2">
                {currentEmail.extractedInfo.sentimentIndicators.map((indicator, i) => (
                  <Badge key={i} className={getSentimentColor(currentEmail.sentiment)}>
                    {indicator}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Enhanced AI Response Generator */}
        <ResponseGenerator 
          email={currentEmail}
          onResponseUpdate={handleResponseUpdate}
        />
      </div>
    </div>
  );
};
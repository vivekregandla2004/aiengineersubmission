import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Email } from '@/types/email';
import { 
  Search, 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  User,
  Mail,
  Calendar
} from 'lucide-react';
import { useState } from 'react';

interface EmailListProps {
  emails: Email[];
  selectedEmail: Email | null;
  onSelectEmail: (email: Email) => void;
}

export const EmailList = ({ emails, selectedEmail, onSelectEmail }: EmailListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<'all' | 'urgent' | 'normal'>('all');

  const filteredEmails = emails
    .filter(email => 
      email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.body.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(email => filterPriority === 'all' || email.priority === filterPriority)
    .sort((a, b) => {
      // Urgent emails first
      if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
      if (b.priority === 'urgent' && a.priority !== 'urgent') return 1;
      // Then by date (newest first)
      return new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime();
    });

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'responded':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'reviewed':
        return <Mail className="w-4 h-4 text-primary" />;
      default:
        return <Clock className="w-4 h-4 text-warning" />;
    }
  };

  return (
    <div className="w-1/2 border-r border-border bg-card/50 backdrop-blur-sm">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-xl font-bold text-foreground">Support Emails</h2>
          <Badge variant="secondary">{filteredEmails.length} emails</Badge>
        </div>
        
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search emails..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={filterPriority === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterPriority('all')}
            >
              All
            </Button>
            <Button
              variant={filterPriority === 'urgent' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterPriority('urgent')}
              className="gap-2"
            >
              <AlertTriangle className="w-3 h-3" />
              Urgent
            </Button>
            <Button
              variant={filterPriority === 'normal' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterPriority('normal')}
            >
              Normal
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
        {filteredEmails.map((email) => (
          <Card
            key={email.id}
            className={`p-4 cursor-pointer transition-all hover:shadow-soft border ${
              selectedEmail?.id === email.id 
                ? 'ring-2 ring-primary border-primary/50 bg-primary-glow/10' 
                : 'hover:border-primary/30'
            }`}
            onClick={() => onSelectEmail(email)}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-sm text-foreground">
                    {email.sender}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {getPriorityIcon(email.priority)}
                  {getStatusIcon(email.status)}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                  {email.subject}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {email.body}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className={getSentimentColor(email.sentiment)}>
                    {email.sentiment}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {email.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {new Date(email.sentDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
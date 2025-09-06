import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmailList } from './EmailList';
import { EmailDetail } from './EmailDetail';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { EmailUpload } from './EmailUpload';
import { AIProcessor } from './AIProcessor';
import { PriorityQueue } from './PriorityQueue';
import { sampleEmails } from '@/data/sampleEmails';
import { Email } from '@/types/email';
import { 
  Mail, 
  BarChart3, 
  MessageCircle, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Upload,
  Bot
} from 'lucide-react';

export const EmailDashboard = () => {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'emails' | 'analytics' | 'queue'>('upload');
  const [emails, setEmails] = useState<Email[]>(sampleEmails);
  const [hasUploadedData, setHasUploadedData] = useState(false);

  const handleEmailsProcessed = (processedEmails: Email[]) => {
    setEmails(processedEmails);
    setHasUploadedData(true);
    setActiveTab('emails');
  };

  const handleAIProcessingComplete = (processedEmails: Email[]) => {
    setEmails(processedEmails);
  };

  const handleEmailProcessed = (emailId: string) => {
    setEmails(prev => prev.map(email => 
      email.id === emailId ? { ...email, status: 'responded' as const } : email
    ));
  };

  const stats = {
    total: emails.length,
    urgent: emails.filter(e => e.priority === 'urgent').length,
    pending: emails.filter(e => e.status === 'pending').length,
    responded: emails.filter(e => e.status === 'responded').length,
    sentimentBreakdown: {
      positive: emails.filter(e => e.sentiment === 'positive').length,
      negative: emails.filter(e => e.sentiment === 'negative').length,
      neutral: emails.filter(e => e.sentiment === 'neutral').length,
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/50 to-primary-glow/20">
      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border bg-card/80 backdrop-blur-sm min-h-screen">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-foreground">AI Assistant</h1>
                <p className="text-sm text-muted-foreground">Email Management</p>
              </div>
            </div>

            <nav className="space-y-2">
              <Button
                variant={activeTab === 'upload' ? 'default' : 'ghost'}
                className="w-full justify-start gap-3"
                onClick={() => setActiveTab('upload')}
              >
                <Upload className="w-4 h-4" />
                Upload Data
                {!hasUploadedData && <Badge variant="secondary" className="ml-auto">Start</Badge>}
              </Button>
              <Button
                variant={activeTab === 'emails' ? 'default' : 'ghost'}
                className="w-full justify-start gap-3"
                onClick={() => setActiveTab('emails')}
                disabled={emails.length === 0}
              >
                <Mail className="w-4 h-4" />
                Emails
                <Badge variant="secondary" className="ml-auto">
                  {stats.pending}
                </Badge>
              </Button>
              <Button
                variant={activeTab === 'analytics' ? 'default' : 'ghost'}
                className="w-full justify-start gap-3"
                onClick={() => setActiveTab('analytics')}
                disabled={emails.length === 0}
              >
                <BarChart3 className="w-4 h-4" />
                Analytics
              </Button>
              <Button
                variant={activeTab === 'queue' ? 'default' : 'ghost'}
                className="w-full justify-start gap-3"
                onClick={() => setActiveTab('queue')}
                disabled={emails.length === 0}
              >
                <Bot className="w-4 h-4" />
                Priority Queue
                <Badge variant="secondary" className="ml-auto">
                  {emails.filter(e => e.status === 'pending').length}
                </Badge>
              </Button>
            </nav>

            {/* AI Processing */}
            {emails.length > 0 && (
              <div className="mt-6">
                <AIProcessor 
                  emails={emails}
                  onProcessingComplete={handleAIProcessingComplete}
                />
              </div>
            )}

            {/* Quick Stats */}
            {stats.total > 0 && (
              <div className="mt-8 space-y-4">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-urgent-light border border-urgent/20">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-urgent" />
                      <span className="text-sm font-medium">Urgent</span>
                    </div>
                    <span className="font-bold text-urgent">{stats.urgent}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-warning-light border border-warning/20">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-warning" />
                      <span className="text-sm font-medium">Pending</span>
                    </div>
                    <span className="font-bold text-warning">{stats.pending}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-success-light border border-success/20">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm font-medium">Resolved</span>
                    </div>
                    <span className="font-bold text-success">{stats.responded}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === 'upload' && (
            <div className="p-8 max-w-2xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  AI-Powered Email Assistant
                </h1>
                <p className="text-muted-foreground">
                  Upload your email data for intelligent analysis, sentiment detection, and automated response generation
                </p>
              </div>
              <EmailUpload onEmailsProcessed={handleEmailsProcessed} />
            </div>
          )}
          
          {activeTab === 'emails' && emails.length > 0 && (
            <div className="flex">
              <EmailList 
                emails={emails} 
                selectedEmail={selectedEmail}
                onSelectEmail={setSelectedEmail}
              />
              {selectedEmail && (
                <EmailDetail 
                  email={selectedEmail} 
                  onClose={() => setSelectedEmail(null)}
                />
              )}
            </div>
          )}
          
          {activeTab === 'analytics' && emails.length > 0 && (
            <AnalyticsDashboard emails={emails} stats={stats} />
          )}
          
          {activeTab === 'queue' && emails.length > 0 && (
            <div className="p-6">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Priority Queue
                </h1>
                <p className="text-muted-foreground">
                  Intelligent email processing based on urgency, sentiment, and business impact
                </p>
              </div>
              <PriorityQueue 
                emails={emails} 
                onEmailProcessed={handleEmailProcessed}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
import { useState, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Email } from '@/types/email';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

interface EmailUploadProps {
  onEmailsProcessed: (emails: Email[]) => void;
}

export const EmailUpload = ({ onEmailsProcessed }: EmailUploadProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processingStep, setProcessingStep] = useState('');
  const { toast } = useToast();

  const processCSVContent = useCallback(async (content: string): Promise<Email[]> => {
    const lines = content.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    setProcessingStep('Parsing CSV data...');
    setProgress(20);

    const emails: Email[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      
      const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
      const emailData: any = {};
      
      headers.forEach((header, index) => {
        emailData[header] = values[index] || '';
      });

      // Filter support-related emails
      const supportKeywords = ['support', 'query', 'request', 'help', 'urgent', 'critical'];
      const isSupport = supportKeywords.some(keyword => 
        emailData.subject?.toLowerCase().includes(keyword) ||
        emailData.body?.toLowerCase().includes(keyword)
      );

      if (isSupport) {
        setProcessingStep(`Processing email ${i}/${lines.length - 1}...`);
        setProgress(20 + (i / lines.length) * 40);

        // Determine priority based on keywords
        const urgentKeywords = ['urgent', 'critical', 'immediately', 'cannot access', 'blocked', 'down'];
        const priority = urgentKeywords.some(keyword => 
          emailData.subject?.toLowerCase().includes(keyword) ||
          emailData.body?.toLowerCase().includes(keyword)
        ) ? 'urgent' : 'normal';

        // Basic sentiment analysis (will be enhanced with HuggingFace)
        const negativeSentiment = ['unable', 'cannot', 'error', 'problem', 'issue', 'frustrated', 'blocked'];
        const positiveSentiment = ['thank', 'appreciate', 'great', 'excellent', 'love'];
        
        let sentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
        const text = `${emailData.subject} ${emailData.body}`.toLowerCase();
        
        if (negativeSentiment.some(word => text.includes(word))) {
          sentiment = 'negative';
        } else if (positiveSentiment.some(word => text.includes(word))) {
          sentiment = 'positive';
        }

        // Extract information
        const contactDetails = [emailData.sender];
        const requirements = extractRequirements(emailData.body);
        const sentimentIndicators = extractSentimentIndicators(emailData.body, sentiment);

        // Categorize email
        const category = categorizeEmail(emailData.subject, emailData.body);

        emails.push({
          id: `email-${i}`,
          sender: emailData.sender || 'unknown@example.com',
          subject: emailData.subject || 'No Subject',
          body: emailData.body || '',
          sentDate: emailData.sent_date || new Date().toISOString(),
          priority: priority as 'urgent' | 'normal',
          sentiment,
          category,
          status: 'pending',
          extractedInfo: {
            contactDetails,
            requirements,
            sentimentIndicators
          }
        });
      }
    }

    setProcessingStep('Finalizing processing...');
    setProgress(100);

    return emails;
  }, []);

  const extractRequirements = (body: string): string[] => {
    const requirements: string[] = [];
    const text = body.toLowerCase();

    // Common requirement patterns
    if (text.includes('login') || text.includes('log in')) requirements.push('login assistance');
    if (text.includes('password') || text.includes('reset')) requirements.push('password reset');
    if (text.includes('billing') || text.includes('charged')) requirements.push('billing support');
    if (text.includes('integration') || text.includes('api')) requirements.push('integration support');
    if (text.includes('account') || text.includes('verification')) requirements.push('account verification');
    if (text.includes('refund')) requirements.push('refund processing');
    if (text.includes('pricing') || text.includes('cost')) requirements.push('pricing information');
    if (text.includes('server') || text.includes('downtime')) requirements.push('technical support');

    return requirements.length > 0 ? requirements : ['general inquiry'];
  };

  const extractSentimentIndicators = (body: string, sentiment: string): string[] => {
    const text = body.toLowerCase();
    const indicators: string[] = [];

    if (sentiment === 'negative') {
      if (text.includes('unable')) indicators.push('unable');
      if (text.includes('cannot')) indicators.push('cannot');
      if (text.includes('frustrated')) indicators.push('frustrated');
      if (text.includes('critical')) indicators.push('critical');
      if (text.includes('urgent')) indicators.push('urgent');
    } else if (sentiment === 'positive') {
      if (text.includes('thank')) indicators.push('thankful');
      if (text.includes('appreciate')) indicators.push('appreciative');
      if (text.includes('great')) indicators.push('satisfied');
    } else {
      if (text.includes('looking for')) indicators.push('seeking information');
      if (text.includes('wondering')) indicators.push('curious');
    }

    return indicators;
  };

  const categorizeEmail = (subject: string, body: string): string => {
    const text = `${subject} ${body}`.toLowerCase();

    if (text.includes('login') || text.includes('password') || text.includes('access')) return 'Login Issues';
    if (text.includes('billing') || text.includes('payment') || text.includes('charged')) return 'Billing Support';
    if (text.includes('integration') || text.includes('api') || text.includes('crm')) return 'Technical Support';
    if (text.includes('account') || text.includes('verification')) return 'Account Support';
    if (text.includes('refund')) return 'Refund Requests';
    if (text.includes('pricing') || text.includes('subscription')) return 'Sales Inquiry';
    if (text.includes('server') || text.includes('downtime')) return 'System Issues';

    return 'General Support';
  };

  const handleFileUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid file type",
        description: "Please upload a CSV file",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    setProcessingStep('Reading file...');

    try {
      const content = await file.text();
      setProgress(10);
      
      const processedEmails = await processCSVContent(content);
      
      setTimeout(() => {
        setProcessingStep('Processing complete!');
        onEmailsProcessed(processedEmails);
        
        toast({
          title: "Emails processed successfully",
          description: `${processedEmails.length} support emails found and processed`,
        });
        
        setIsProcessing(false);
        setProgress(0);
        setProcessingStep('');
      }, 500);

    } catch (error) {
      console.error('Error processing file:', error);
      toast({
        title: "Processing failed",
        description: "Failed to process the CSV file",
        variant: "destructive"
      });
      setIsProcessing(false);
      setProgress(0);
      setProcessingStep('');
    }
  }, [processCSVContent, onEmailsProcessed, toast]);

  return (
    <Card className="p-8 text-center">
      <div className="space-y-6">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
            <FileSpreadsheet className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Upload Email Data</h2>
          <p className="text-muted-foreground mb-4">
            Upload your CSV file containing email data for AI-powered analysis
          </p>
          <div className="flex justify-center gap-2">
            <Badge variant="secondary">CSV Format</Badge>
            <Badge variant="secondary">Auto-filtering</Badge>
            <Badge variant="secondary">AI Analysis</Badge>
          </div>
        </div>

        {isProcessing ? (
          <div className="space-y-4">
            <Progress value={progress} className="w-full" />
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">{processingStep}</span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 transition-colors hover:border-primary/50">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <Upload className="w-8 h-8 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Click to upload CSV file</p>
                  <p className="text-sm text-muted-foreground">Supports CSV files with email data</p>
                </div>
              </label>
            </div>

            <div className="text-sm text-muted-foreground">
              <p className="mb-2">Expected CSV format:</p>
              <code className="bg-muted px-2 py-1 rounded text-xs">
                sender,subject,body,sent_date
              </code>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
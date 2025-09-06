import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Email } from '@/types/email';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  Pause, 
  RotateCcw,
  Zap,
  Users,
  MessageSquare
} from 'lucide-react';

interface PriorityQueueProps {
  emails: Email[];
  onEmailProcessed: (emailId: string) => void;
}

interface QueueItem {
  email: Email;
  priority: number;
  processingTime: number;
  status: 'pending' | 'processing' | 'completed';
}

export const PriorityQueue = ({ emails, onEmailProcessed }: PriorityQueueProps) => {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [processingStats, setProcessingStats] = useState({
    total: 0,
    completed: 0,
    urgent: 0,
    averageTime: 0
  });

  // Initialize queue with priority scoring
  useEffect(() => {
    const queueItems: QueueItem[] = emails
      .filter(email => email.status === 'pending')
      .map(email => {
        let priority = 0;
        
        // Priority scoring algorithm
        if (email.priority === 'urgent') priority += 100;
        if (email.sentiment === 'negative') priority += 50;
        if (email.category.includes('Billing') || email.category.includes('Server')) priority += 30;
        if (email.category.includes('Login') || email.category.includes('System')) priority += 25;
        
        // Time-based priority (older emails get higher priority)
        const emailAge = Date.now() - new Date(email.sentDate).getTime();
        const hoursOld = emailAge / (1000 * 60 * 60);
        priority += Math.min(hoursOld * 2, 20); // Max 20 points for age
        
        // Estimate processing time based on complexity
        let processingTime = 30; // Base 30 seconds
        if (email.extractedInfo.requirements.length > 3) processingTime += 20;
        if (email.sentiment === 'negative') processingTime += 15;
        if (email.priority === 'urgent') processingTime += 10;
        
        return {
          email,
          priority,
          processingTime,
          status: 'pending' as const
        };
      })
      .sort((a, b) => b.priority - a.priority); // Sort by priority (highest first)

    setQueue(queueItems);
    setProcessingStats({
      total: queueItems.length,
      completed: 0,
      urgent: queueItems.filter(item => item.email.priority === 'urgent').length,
      averageTime: queueItems.reduce((sum, item) => sum + item.processingTime, 0) / queueItems.length
    });
  }, [emails]);

  const processNextEmail = async () => {
    if (currentIndex >= queue.length || isProcessing) return;

    const currentItem = queue[currentIndex];
    if (!currentItem) return;

    setIsProcessing(true);
    
    // Update status to processing
    setQueue(prev => prev.map((item, index) => 
      index === currentIndex ? { ...item, status: 'processing' } : item
    ));

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, currentItem.processingTime * 100));

    // Mark as completed
    setQueue(prev => prev.map((item, index) => 
      index === currentIndex ? { ...item, status: 'completed' } : item
    ));

    // Update stats
    setProcessingStats(prev => ({
      ...prev,
      completed: prev.completed + 1
    }));

    // Notify parent component
    onEmailProcessed(currentItem.email.id);

    // Move to next email
    setCurrentIndex(prev => prev + 1);
    setIsProcessing(false);
  };

  const processAllEmails = async () => {
    for (let i = currentIndex; i < queue.length; i++) {
      await processNextEmail();
    }
  };

  const resetQueue = () => {
    setCurrentIndex(0);
    setQueue(prev => prev.map(item => ({ ...item, status: 'pending' })));
    setProcessingStats(prev => ({ ...prev, completed: 0 }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing': return 'bg-primary text-primary-foreground';
      case 'completed': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority: number) => {
    if (priority >= 100) return 'text-urgent';
    if (priority >= 70) return 'text-warning';
    return 'text-muted-foreground';
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-light flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Priority Queue</h3>
              <p className="text-sm text-muted-foreground">
                Intelligent email processing based on urgency and sentiment
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="gap-1">
              <AlertTriangle className="w-3 h-3" />
              {processingStats.urgent} Urgent
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Users className="w-3 h-3" />
              {processingStats.total} Total
            </Badge>
          </div>
        </div>

        {/* Processing Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold text-foreground">{processingStats.total}</div>
            <div className="text-xs text-muted-foreground">Total Emails</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold text-urgent">{processingStats.urgent}</div>
            <div className="text-xs text-muted-foreground">Urgent</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold text-success">{processingStats.completed}</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold text-primary">{Math.round(processingStats.averageTime)}s</div>
            <div className="text-xs text-muted-foreground">Avg. Time</div>
          </div>
        </div>

        {/* Progress Bar */}
        {processingStats.total > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Processing Progress</span>
              <span className="font-medium">
                {processingStats.completed} / {processingStats.total}
              </span>
            </div>
            <Progress 
              value={(processingStats.completed / processingStats.total) * 100} 
              className="w-full" 
            />
          </div>
        )}

        {/* Queue List */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Email Queue</h4>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {queue.slice(0, 10).map((item, index) => (
              <div
                key={item.email.id}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  index === currentIndex ? 'border-primary bg-primary/5' : 'border-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(item.status)}`} />
                  <div>
                    <div className="font-medium text-sm">{item.email.sender}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-48">
                      {item.email.subject}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getPriorityColor(item.priority)}`}
                  >
                    {item.priority}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    {item.processingTime}s
                  </div>
                </div>
              </div>
            ))}
            {queue.length > 10 && (
              <div className="text-center text-sm text-muted-foreground py-2">
                +{queue.length - 10} more emails in queue
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <Button
            onClick={processNextEmail}
            disabled={isProcessing || currentIndex >= queue.length}
            className="flex-1 gap-2"
          >
            {isProcessing ? (
              <>
                <Pause className="w-4 h-4" />
                Processing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Process Next
              </>
            )}
          </Button>
          <Button
            onClick={processAllEmails}
            disabled={isProcessing || currentIndex >= queue.length}
            variant="outline"
            className="gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            Process All
          </Button>
          <Button
            onClick={resetQueue}
            disabled={isProcessing}
            variant="outline"
            size="icon"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        {/* Current Processing Info */}
        {isProcessing && currentIndex < queue.length && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-medium text-sm">Currently Processing</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <div>From: {queue[currentIndex]?.email.sender}</div>
              <div>Subject: {queue[currentIndex]?.email.subject}</div>
              <div>Priority: {queue[currentIndex]?.priority} | Est. Time: {queue[currentIndex]?.processingTime}s</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};


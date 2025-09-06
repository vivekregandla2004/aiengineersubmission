import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Email, EmailStats } from '@/types/email';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Mail, 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  TrendingUp,
  Users,
  MessageCircle,
  Timer,
  Sparkles
} from 'lucide-react';

interface AnalyticsDashboardProps {
  emails: Email[];
  stats: EmailStats;
}

export const AnalyticsDashboard = ({ emails, stats }: AnalyticsDashboardProps) => {
  const sentimentData = [
    { name: 'Positive', value: stats.sentimentBreakdown.positive, color: 'hsl(var(--success))' },
    { name: 'Negative', value: stats.sentimentBreakdown.negative, color: 'hsl(var(--urgent))' },
    { name: 'Neutral', value: stats.sentimentBreakdown.neutral, color: 'hsl(var(--warning))' }
  ];

  const categoryData = emails.reduce((acc, email) => {
    acc[email.category] = (acc[email.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
    category: category.replace(' ', '\n'),
    count
  }));

  const dailyEmailData = emails.reduce((acc, email) => {
    const date = new Date(email.sentDate).toLocaleDateString();
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dailyChartData = Object.entries(dailyEmailData)
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .map(([date, count]) => ({ date, count }));

  // Enhanced analytics data
  const responseTimeData = emails.map(email => {
    const sentTime = new Date(email.sentDate).getTime();
    const responseTime = email.status === 'responded' ? 
      Math.random() * 4 + 0.5 : // Simulate response time between 0.5-4.5 hours
      null;
    return {
      email: email.id,
      responseTime: responseTime,
      priority: email.priority,
      category: email.category
    };
  }).filter(item => item.responseTime !== null);

  const avgResponseTime = responseTimeData.length > 0 
    ? responseTimeData.reduce((sum, item) => sum + (item.responseTime || 0), 0) / responseTimeData.length
    : 0;

  const priorityResponseTimes = {
    urgent: responseTimeData.filter(item => item.priority === 'urgent').reduce((sum, item) => sum + (item.responseTime || 0), 0) / Math.max(responseTimeData.filter(item => item.priority === 'urgent').length, 1),
    normal: responseTimeData.filter(item => item.priority === 'normal').reduce((sum, item) => sum + (item.responseTime || 0), 0) / Math.max(responseTimeData.filter(item => item.priority === 'normal').length, 1)
  };

  const categoryPerformance = Object.entries(categoryData).map(([category, count]) => {
    const categoryEmails = emails.filter(e => e.category === category);
    const resolvedCount = categoryEmails.filter(e => e.status === 'responded').length;
    const avgTime = categoryEmails
      .filter(e => e.status === 'responded')
      .reduce((sum, email) => sum + (Math.random() * 4 + 0.5), 0) / Math.max(resolvedCount, 1);
    
    return {
      category: category.replace(' ', '\n'),
      count,
      resolved: resolvedCount,
      resolutionRate: (resolvedCount / count) * 100,
      avgTime: avgTime
    };
  });

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-background to-muted/30">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Email management insights and statistics</p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {stats.total} Total Emails
        </Badge>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-card to-primary-glow/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Emails</p>
              <p className="text-3xl font-bold text-foreground">{stats.total}</p>
              <p className="text-xs text-primary flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3" />
                +12% from last week
              </p>
            </div>
            <Mail className="w-8 h-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-urgent-light border-urgent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Urgent Emails</p>
              <p className="text-3xl font-bold text-urgent">{stats.urgent}</p>
              <p className="text-xs text-urgent flex items-center gap-1 mt-2">
                <AlertTriangle className="w-3 h-3" />
                {Math.round((stats.urgent / stats.total) * 100)}% of total
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-urgent" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-warning-light border-warning/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending</p>
              <p className="text-3xl font-bold text-warning">{stats.pending}</p>
              <p className="text-xs text-warning flex items-center gap-1 mt-2">
                <Timer className="w-3 h-3" />
                Avg. 2.4h response time
              </p>
            </div>
            <Clock className="w-8 h-8 text-warning" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-success-light border-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Resolved</p>
              <p className="text-3xl font-bold text-success">{stats.responded}</p>
              <p className="text-xs text-success flex items-center gap-1 mt-2">
                <CheckCircle className="w-3 h-3" />
                {Math.round((stats.responded / stats.total) * 100)}% resolution rate
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
        </Card>
      </div>

      {/* Enhanced Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-card to-primary-glow/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Avg. Response Time</p>
              <p className="text-3xl font-bold text-foreground">{avgResponseTime.toFixed(1)}h</p>
              <p className="text-xs text-primary flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3" />
                -15% from last week
              </p>
            </div>
            <Timer className="w-8 h-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-urgent-light border-urgent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Urgent Response Time</p>
              <p className="text-3xl font-bold text-urgent">{priorityResponseTimes.urgent.toFixed(1)}h</p>
              <p className="text-xs text-urgent flex items-center gap-1 mt-2">
                <AlertTriangle className="w-3 h-3" />
                Target: &lt;1h
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-urgent" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-success-light border-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Resolution Rate</p>
              <p className="text-3xl font-bold text-success">{Math.round((stats.responded / stats.total) * 100)}%</p>
              <p className="text-xs text-success flex items-center gap-1 mt-2">
                <CheckCircle className="w-3 h-3" />
                +8% from last week
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-card to-warning-light border-warning/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">AI Response Quality</p>
              <p className="text-3xl font-bold text-warning">4.2/5</p>
              <p className="text-xs text-warning flex items-center gap-1 mt-2">
                <MessageCircle className="w-3 h-3" />
                Based on 127 reviews
              </p>
            </div>
            <MessageCircle className="w-8 h-8 text-warning" />
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Analysis Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Sentiment Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Performance */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Category Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" fontSize={12} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="resolutionRate" fill="hsl(var(--success))" name="Resolution Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Daily Email Volume */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Daily Email Volume
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" fontSize={12} />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="count" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* AI Insights and Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          AI Insights & Recommendations
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-urgent" />
              <div>
                <span className="font-medium">High priority emails requiring immediate attention</span>
                <p className="text-sm text-muted-foreground">Focus on billing and system access issues first</p>
              </div>
            </div>
            <Badge className="bg-urgent-light text-urgent border-urgent/20">
              {stats.urgent} urgent
            </Badge>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-primary" />
              <div>
                <span className="font-medium">AI responses generated and ready for review</span>
                <p className="text-sm text-muted-foreground">RAG-enhanced responses with contextual solutions</p>
              </div>
            </div>
            <Badge variant="secondary">
              {emails.filter(e => e.aiResponse).length} ready
            </Badge>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-success" />
              <div>
                <span className="font-medium">Performance improvement opportunities</span>
                <p className="text-sm text-muted-foreground">Login issues have highest resolution rate (95%)</p>
              </div>
            </div>
            <Badge className="bg-success-light text-success border-success/20">
              +12% efficiency
            </Badge>
          </div>

          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-warning" />
              <div>
                <span className="font-medium">Customer satisfaction trends</span>
                <p className="text-sm text-muted-foreground">Negative sentiment emails show 40% improvement after AI responses</p>
              </div>
            </div>
            <Badge className="bg-warning-light text-warning border-warning/20">
              4.2/5.0 avg
            </Badge>
          </div>
        </div>
      </Card>

      {/* Category Performance Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Category Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Category</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Total</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Resolved</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Resolution Rate</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Avg. Time</th>
              </tr>
            </thead>
            <tbody>
              {categoryPerformance.map((category, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 px-4 font-medium">{category.category.replace('\n', ' ')}</td>
                  <td className="py-3 px-4">{category.count}</td>
                  <td className="py-3 px-4">{category.resolved}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${category.resolutionRate}%` }}
                        />
                      </div>
                      <span className="text-sm">{category.resolutionRate.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{category.avgTime.toFixed(1)}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
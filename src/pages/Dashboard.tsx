import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  Shield, 
  AlertTriangle, 
  Users, 
  Clock,
  Eye,
  CheckCircle2,
  XCircle
} from 'lucide-react';

const Dashboard = () => {
  // Mock data for demonstration
  const stats = [
    {
      title: 'Total Analyses',
      value: '12,847',
      change: '+23%',
      icon: BarChart3,
      color: 'text-primary'
    },
    {
      title: 'Accuracy Rate',
      value: '99.2%',
      change: '+0.3%',
      icon: Shield,
      color: 'text-accent'
    },
    {
      title: 'Fake News Detected',
      value: '3,204',
      change: '-12%',
      icon: AlertTriangle,
      color: 'text-destructive'
    },
    {
      title: 'Active Users',
      value: '45,231',
      change: '+15%',
      icon: Users,
      color: 'text-secondary'
    }
  ];

  const recentAnalyses = [
    {
      id: 1,
      content: 'Breaking: Scientists discover new species in Amazon rainforest',
      result: 'Real',
      confidence: 94,
      timestamp: '2 minutes ago',
      sources: 8
    },
    {
      id: 2,
      content: 'Celebrity announces shocking career change on social media',
      result: 'Fake',
      confidence: 87,
      timestamp: '15 minutes ago',
      sources: 3
    },
    {
      id: 3,
      content: 'New technology breakthrough promises faster internet speeds',
      result: 'Real',
      confidence: 91,
      timestamp: '1 hour ago',
      sources: 12
    },
    {
      id: 4,
      content: 'Government announces major policy changes in healthcare',
      result: 'Real',
      confidence: 96,
      timestamp: '2 hours ago',
      sources: 15
    },
    {
      id: 5,
      content: 'Viral video claims to show alien spacecraft landing',
      result: 'Fake',
      confidence: 98,
      timestamp: '3 hours ago',
      sources: 2
    }
  ];

  const topSources = [
    { name: 'Reuters', analyses: 1247, accuracy: 98 },
    { name: 'BBC News', analyses: 892, accuracy: 97 },
    { name: 'Associated Press', analyses: 743, accuracy: 99 },
    { name: 'NPR', analyses: 654, accuracy: 96 },
    { name: 'The Guardian', analyses: 589, accuracy: 95 }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Analytics <span className="text-gradient-primary">Dashboard</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Real-time insights into fake news detection patterns and system performance.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card hover-lift animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className={`text-sm ${stat.change.startsWith('+') ? 'text-accent' : 'text-destructive'}`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`p-3 rounded-xl gradient-primary`}>
                    <stat.icon className={`h-6 w-6 text-primary-foreground`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Analyses */}
          <div className="lg:col-span-2">
            <Card className="glass-card hover-lift animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-6 w-6 text-primary" />
                  <span>Recent Analyses</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAnalyses.map((analysis) => (
                    <div key={analysis.id} className="p-4 rounded-lg glass border border-border hover-lift">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 mr-4">
                          <p className="text-sm font-medium mb-2 line-clamp-2">
                            {analysis.content}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {analysis.timestamp}
                            </span>
                            <span className="flex items-center">
                              <Eye className="h-3 w-3 mr-1" />
                              {analysis.sources} sources
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Badge 
                            variant={analysis.result === 'Real' ? 'default' : 'destructive'}
                            className="flex items-center space-x-1"
                          >
                            {analysis.result === 'Real' ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <XCircle className="h-3 w-3" />
                            )}
                            <span>{analysis.result}</span>
                          </Badge>
                          <div className="text-xs text-right">
                            <div className="font-semibold">{analysis.confidence}%</div>
                            <div className="text-muted-foreground">confidence</div>
                          </div>
                        </div>
                      </div>
                      <Progress value={analysis.confidence} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Sources */}
          <div>
            <Card className="glass-card hover-lift animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  <span>Top News Sources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg glass border border-border hover-lift">
                      <div>
                        <div className="font-medium text-sm">{source.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {source.analyses} analyses
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-accent">
                          {source.accuracy}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          accuracy
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real-time Stats */}
            <Card className="glass-card hover-lift animate-fade-in mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6 text-primary" />
                  <span>Real-time Statistics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Real News</span>
                      <span>68%</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Fake News</span>
                      <span>32%</span>
                    </div>
                    <Progress value={32} className="h-2" />
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gradient-primary mb-1">
                      147
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Articles analyzed today
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
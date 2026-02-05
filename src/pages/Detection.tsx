import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  FileText, 
  Link2, 
  AlertCircle, 
  CheckCircle2, 
  Shield,
  TrendingUp,
  Clock,
  User
} from 'lucide-react';

const Detection = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [inputText, setInputText] = useState('');
  const [inputUrl, setInputUrl] = useState('');

  const analyzeContent = async (type: 'text' | 'url') => {
    setIsAnalyzing(true);
    
    // Simulate API call
    setTimeout(() => {
      const fakeResult = {
        credibilityScore: Math.floor(Math.random() * 40) + 60, // 60-100%
        classification: Math.random() > 0.3 ? 'Real' : 'Fake',
        confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
        analysis: {
          sentiment: 'Neutral',
          sources: Math.floor(Math.random() * 5) + 3,
          factCheck: Math.random() > 0.5 ? 'Verified' : 'Unverified',
          bias: Math.random() > 0.7 ? 'Left' : Math.random() > 0.5 ? 'Right' : 'Center'
        },
        timestamp: new Date().toISOString()
      };
      
      setResult(fakeResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const ResultCard = () => (
    <Card className="glass-card hover-lift animate-fade-in mt-8">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {result.classification === 'Real' ? (
            <CheckCircle2 className="h-6 w-6 text-accent" />
          ) : (
            <AlertCircle className="h-6 w-6 text-destructive" />
          )}
          <span>Analysis Results</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Classification */}
        <div className="text-center space-y-4">
          <div className={`text-6xl font-bold ${
            result.classification === 'Real' ? 'text-gradient-accent' : 'text-destructive'
          }`}>
            {result.credibilityScore}%
          </div>
          <Badge 
            variant={result.classification === 'Real' ? 'default' : 'destructive'}
            className="text-lg px-4 py-2"
          >
            {result.classification === 'Real' ? 'Likely Real' : 'Likely Fake'}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Credibility Score</span>
            <span>{result.credibilityScore}%</span>
          </div>
          <Progress 
            value={result.credibilityScore} 
            className="h-3"
          />
        </div>

        {/* Detailed Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Confidence Level</span>
              <span className="font-semibold">{result.confidence}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Sources Found</span>
              <Badge variant="outline">{result.analysis.sources}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Fact Check Status</span>
              <Badge variant={result.analysis.factCheck === 'Verified' ? 'default' : 'secondary'}>
                {result.analysis.factCheck}
              </Badge>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Sentiment</span>
              <span className="font-semibold">{result.analysis.sentiment}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Political Bias</span>
              <Badge variant="outline">{result.analysis.bias}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Analyzed</span>
              <span className="text-sm flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {new Date(result.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-6 p-4 rounded-lg glass border border-border">
          <h4 className="font-semibold mb-2 flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Recommendations
          </h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Cross-reference with multiple reliable sources</li>
            <li>• Check publication date and author credentials</li>
            <li>• Look for corroborating evidence from fact-checkers</li>
            <li>• Consider the source's historical accuracy</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-gradient-primary">AI-Powered</span> Detection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit text or URLs for real-time fake news detection using our advanced 
            machine learning algorithms.
          </p>
        </div>

        {/* Detection Interface */}
        <Card className="glass-card hover-lift animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-6 w-6 text-primary" />
              <span>Content Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="text" className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Text Analysis</span>
                </TabsTrigger>
                <TabsTrigger value="url" className="flex items-center space-x-2">
                  <Link2 className="h-4 w-4" />
                  <span>URL Analysis</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Enter news text or article content
                  </label>
                  <Textarea
                    placeholder="Paste your news article or text content here..."
                    className="min-h-[200px] glass"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={() => analyzeContent('text')}
                  disabled={isAnalyzing || !inputText.trim()}
                  className="w-full gradient-primary hover-glow"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-glow">Analyzing...</div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5" />
                      <span>Analyze Text</span>
                    </div>
                  )}
                </Button>
              </TabsContent>

              <TabsContent value="url" className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Enter article URL
                  </label>
                  <Input
                    placeholder="https://example.com/news-article"
                    className="glass"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={() => analyzeContent('url')}
                  disabled={isAnalyzing || !inputUrl.trim()}
                  className="w-full gradient-primary hover-glow"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-glow">Analyzing...</div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Link2 className="h-5 w-5" />
                      <span>Analyze URL</span>
                    </div>
                  )}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Results */}
        {result && <ResultCard />}

        {/* Recent Analyses */}
        <Card className="glass-card hover-lift animate-fade-in mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-6 w-6 text-primary" />
              <span>Recent Community Analyses</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 rounded-lg glass border border-border hover-lift">
                  <div className="flex items-start space-x-3">
                    <User className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                      <p className="text-sm font-medium">
                        "Breaking: Major political announcement expected..."
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Analyzed 2 hours ago
                      </p>
                    </div>
                  </div>
                  <Badge variant={item % 2 === 0 ? 'default' : 'destructive'}>
                    {item % 2 === 0 ? 'Real' : 'Fake'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Detection;
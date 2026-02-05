import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Database, 
  Shield, 
  Zap, 
  Users, 
  Target,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Network,
  Search
} from 'lucide-react';

const About = () => {
  const howItWorks = [
    {
      step: '01',
      title: 'Data Collection',
      description: 'Our system continuously gathers news articles from thousands of sources across the internet, creating a comprehensive database.',
      icon: Database,
      color: 'text-primary'
    },
    {
      step: '02',
      title: 'AI Processing',
      description: 'Advanced natural language processing algorithms analyze text patterns, sentiment, and linguistic markers.',
      icon: Brain,
      color: 'text-secondary'
    },
    {
      step: '03',
      title: 'Cross-Verification',
      description: 'Multiple AI models cross-reference claims with fact-checking databases and reliable sources.',
      icon: Search,
      color: 'text-accent'
    },
    {
      step: '04',
      title: 'Result Generation',
      description: 'The system generates a confidence score and detailed analysis report with source citations.',
      icon: Target,
      color: 'text-primary'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Advanced Security',
      description: 'Enterprise-grade security measures protect user data and ensure system integrity.'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Lightning-fast analysis delivers results in under 100 milliseconds.'
    },
    {
      icon: Network,
      title: 'Multi-source Verification',
      description: 'Cross-references multiple databases and fact-checking organizations.'
    },
    {
      icon: Cpu,
      title: 'Machine Learning',
      description: 'Continuously improving algorithms learn from new data patterns.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'User feedback and expert validation enhance detection accuracy.'
    },
    {
      icon: Database,
      title: 'Comprehensive Database',
      description: 'Access to millions of verified articles and fact-checked content.'
    }
  ];

  const technologies = [
    'Natural Language Processing',
    'Deep Learning',
    'Sentiment Analysis',
    'Named Entity Recognition',
    'Fact Verification',
    'Source Credibility Analysis',
    'Bias Detection',
    'Temporal Analysis'
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-gradient-primary">FakeGuard</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            FakeGuard is an advanced AI-powered platform designed to combat misinformation 
            by detecting fake news with unprecedented accuracy and speed. Our mission is 
            to restore trust in digital information.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="glass-card hover-lift animate-fade-in mb-16">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="inline-flex p-4 gradient-primary rounded-full mb-6 glow-button">
              <Shield className="h-12 w-12 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              In an era of information overload, we believe everyone deserves access to 
              verified, trustworthy news. Our cutting-edge AI technology democratizes 
              fact-checking, making it accessible to individuals, organizations, and 
              platforms worldwide.
            </p>
          </CardContent>
        </Card>

        {/* How It Works */}
        <div className="mb-16">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="text-gradient-secondary">It Works</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Our sophisticated AI pipeline processes content through multiple layers of analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <Card key={index} className="glass-card hover-lift animate-fade-in relative">
                <CardContent className="p-6 text-center">
                  <div className="absolute -top-4 -right-4 bg-background border-4 border-border rounded-full w-12 h-12 flex items-center justify-center text-sm font-bold gradient-primary text-primary-foreground">
                    {step.step}
                  </div>
                  <div className={`inline-flex p-4 gradient-primary rounded-xl mb-4 glow-button`}>
                    <step.icon className={`h-8 w-8 text-primary-foreground`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.description}
                  </p>
                </CardContent>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-primary" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Key <span className="text-gradient-accent">Features</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Advanced capabilities that set FakeGuard apart from traditional fact-checking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift animate-fade-in">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 gradient-primary rounded-lg glow-button">
                      <feature.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <Card className="glass-card hover-lift animate-fade-in">
          <CardHeader>
            <CardTitle className="text-center">
              <h2 className="text-3xl font-bold mb-4">
                Powered by <span className="text-gradient-primary">Advanced AI</span>
              </h2>
              <p className="text-muted-foreground font-normal">
                Our detection system leverages cutting-edge technologies and methodologies
              </p>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {technologies.map((tech, index) => (
                <div key={index} className="text-center">
                  <Badge variant="outline" className="px-3 py-2 text-sm hover-lift">
                    <CheckCircle2 className="h-3 w-3 mr-2 text-accent" />
                    {tech}
                  </Badge>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-gradient-primary mb-2">99.2%</div>
                  <div className="text-sm text-muted-foreground">Detection Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient-secondary mb-2">1M+</div>
                  <div className="text-sm text-muted-foreground">Articles Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient-accent mb-2">&lt;100ms</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
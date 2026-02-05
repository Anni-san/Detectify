import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Shield, Zap, BarChart3, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning algorithms analyze text patterns and identify potential misinformation with high accuracy.'
    },
    {
      icon: Zap,
      title: 'Real-time Analysis',
      description: 'Get instant results with our optimized processing pipeline that delivers verdicts in milliseconds.'
    },
    {
      icon: BarChart3,
      title: 'Comprehensive Analytics',
      description: 'Detailed confidence scores, source analysis, and historical tracking for better insights.'
    },
    {
      icon: Users,
      title: 'Collaborative Platform',
      description: 'Community-driven approach with expert verification and crowd-sourced validation.'
    }
  ];

  const stats = [
    { value: '99.2%', label: 'Accuracy Rate' },
    { value: '1M+', label: 'Articles Analyzed' },
    { value: '50K+', label: 'Active Users' },
    { value: '<0.1s', label: 'Response Time' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="container mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Combat <span className="text-gradient-primary">Misinformation</span><br />
              with <span className="text-gradient-secondary">AI Precision</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
              Detectify uses cutting-edge artificial intelligence to detect fake news and misinformation 
              in real-time, helping you stay informed with verified, trustworthy content.
            </p>
          </div>

          <div className="animate-fade-in space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link to="/detection">
              <Button size="lg" className="gradient-primary hover-glow transition-smooth group">
                Start Detection
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="glass hover-lift">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-fade-in">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-gradient-primary">Detectify</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI system combines multiple detection techniques to provide 
              the most accurate and reliable fake news detection available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift animate-fade-in">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-4 gradient-primary rounded-xl mb-4 glow-button">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="container mx-auto">
          <Card className="glass-card hover-lift animate-fade-in">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 gradient-accent rounded-full glow-button">
                  <CheckCircle2 className="h-12 w-12 text-accent-foreground" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Fight <span className="text-gradient-secondary">Fake News</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of users who trust FakeGuard to verify their news sources. 
                Start your free analysis today and experience the power of AI-driven truth detection.
              </p>
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                <Link to="/signup">
                  <Button size="lg" className="gradient-primary hover-glow">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button size="lg" variant="outline" className="glass hover-lift">
                    View Demo
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
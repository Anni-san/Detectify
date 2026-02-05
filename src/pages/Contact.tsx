import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Send, MessageCircle, Headphones } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us an email and we\'ll respond within 24 hours',
      contact: 'hello@fakeguard.ai',
      color: 'text-primary'
    },
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak directly with our support team',
      contact: '+1 (555) 123-4567',
      color: 'text-secondary'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'Come visit our headquarters',
      contact: 'San Francisco, CA',
      color: 'text-accent'
    }
  ];

  const faqs = [
    {
      question: 'How accurate is the fake news detection?',
      answer: 'Our AI system maintains a 99.2% accuracy rate across various content types and sources.'
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Yes, we use enterprise-grade encryption and do not store personal content after analysis.'
    },
    {
      question: 'Can I integrate FakeGuard into my platform?',
      answer: 'Absolutely! We offer API access and custom integration solutions for businesses.'
    }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Get in <span className="text-gradient-primary">Touch</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about FakeGuard? Need support or want to discuss partnerships? 
            We're here to help and would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card hover-lift animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-6 w-6 text-primary" />
                  <span>Send us a Message</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="John" className="glass" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" className="glass" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="john@example.com" className="glass" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input placeholder="How can we help you?" className="glass" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea 
                    placeholder="Tell us more about your inquiry..."
                    className="min-h-[150px] glass"
                  />
                </div>
                
                <Button className="w-full gradient-primary hover-glow">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Methods */}
          <div className="space-y-6">
            {contactMethods.map((method, index) => (
              <Card key={index} className="glass-card hover-lift animate-fade-in">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 gradient-primary rounded-lg glow-button">
                      <method.icon className={`h-6 w-6 text-primary-foreground`} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{method.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {method.description}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {method.contact}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Support Hours */}
            <Card className="glass-card hover-lift animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 gradient-secondary rounded-lg glow-button">
                    <Headphones className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Support Hours</h3>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday</span>
                        <span>9 AM - 6 PM PST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday</span>
                        <span>10 AM - 4 PM PST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="glass-card hover-lift animate-fade-in">
          <CardHeader>
            <CardTitle className="text-center">
              <h2 className="text-3xl font-bold mb-4">
                Frequently Asked <span className="text-gradient-primary">Questions</span>
              </h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="p-6 rounded-lg glass border border-border hover-lift">
                <h3 className="font-semibold mb-3 text-lg">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
            
            <div className="text-center pt-6">
              <p className="text-muted-foreground mb-4">
                Don't see your question here?
              </p>
              <Button variant="outline" className="glass hover-lift">
                View All FAQs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;
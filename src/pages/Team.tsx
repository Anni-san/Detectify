import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Anushka V Shukla',
      role: 'Lead AI Researcher',
      bio: 'Currently pursuing BTech in CSE with a focus on misinformation detection and ethical AI.',
      image: '/api/placeholder/300/300',
      skills: ['Machine Learning', 'NLP', 'Research'],
      social: {
        github: '#',
        linkedin: '#',
        twitter: '#',
        email: 'sarah@fakeguard.ai'
      }
    },
    {
      name: 'Animesh Verma',
      role: 'Full Stack Developer',
      bio: 'Senior developer with expertise in React, Node.js, and scalable system architecture.',
      image: '/api/placeholder/300/300',
      skills: ['React', 'Node.js', 'System Design'],
      social: {
        github: '#',
        linkedin: '#',
        email: 'alex@fakeguard.ai'
      }
    },
    {
      name: 'Muskan Yadav',
      role: 'Data Scientist',
      bio: 'Specialist in data analysis, statistical modeling, and AI algorithm optimization.',
      image: '/api/placeholder/300/300',
      skills: ['Data Science', 'Python', 'Statistics'],
      social: {
        github: '#',
        linkedin: '#',
        email: 'emily@fakeguard.ai'
      }
    },
    {
      name: 'Srishti Rastogi',
      role: 'UI/UX Designer',
      bio: 'Creative designer focused on user experience and interface design for AI applications.',
      image: '/api/placeholder/300/300',
      skills: ['UI/UX Design', 'Figma', 'User Research'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'michael@fakeguard.ai'
      }
    }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Meet Our <span className="text-gradient-primary">Team</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A dedicated group of researchers, developers, and designers working together 
            to build the future of fake news detection and combat misinformation.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <Card key={index} className="glass-card hover-lift animate-fade-in">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full gradient-primary p-1 glow-button">
                    <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <Badge variant="outline" className="mb-4">
                    {member.role}
                  </Badge>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-3">
                  {member.social.github && (
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover-glow">
                      <Github className="h-4 w-4" />
                    </Button>
                  )}
                  {member.social.linkedin && (
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover-glow">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                  )}
                  {member.social.twitter && (
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover-glow">
                      <Twitter className="h-4 w-4" />
                    </Button>
                  )}
                  {member.social.email && (
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover-glow">
                      <Mail className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Join Us Section */}
        <Card className="glass-card hover-lift animate-fade-in">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Join Our <span className="text-gradient-secondary">Mission</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who share our passion for 
              fighting misinformation. Whether you're a researcher, developer, or designer, 
              we'd love to hear from you.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button className="gradient-primary hover-glow">
                View Open Positions
              </Button>
              <Button variant="outline" className="glass hover-lift">
                Contact Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Team;
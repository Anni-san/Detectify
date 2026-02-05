import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Shield, X } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Detection', path: '/detection' },
    { name: 'Image Authenticity', path: '/image-authenticity' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Team', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ];

  const NavLink = ({ item, mobile = false }: { item: typeof navItems[0]; mobile?: boolean }) => (
    <Link
      to={item.path}
      onClick={() => mobile && setIsOpen(false)}
      className={`relative px-4 py-2 text-sm font-medium transition-smooth hover:text-primary ${
        location.pathname === item.path
          ? 'text-primary'
          : 'text-muted-foreground hover:text-foreground'
      } ${mobile ? 'block w-full text-left' : ''}`}
    >
      {item.name}
      {location.pathname === item.path && (
        <div className="absolute -bottom-1 left-0 w-full h-0.5 gradient-primary rounded-full" />
      )}
    </Link>
  );

  return (
    <nav className={`fixed top-0 w-full z-50 transition-smooth ${
      scrolled ? 'glass-card' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 gradient-primary rounded-lg glow-button">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-gradient-primary">Detectify</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            <Link to="/login">
              <Button variant="ghost" size="sm" className="hover-glow">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="default" size="sm" className="gradient-primary hover-glow">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] glass-card border-border">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2">
                  <div className="p-2 gradient-primary rounded-lg">
                    <Shield className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="text-lg font-bold text-gradient-primary">Detectify</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <NavLink key={item.path} item={item} mobile />
                ))}
                
                <div className="pt-4 border-t border-border space-y-3">
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)}>
                    <Button variant="default" className="w-full gradient-primary">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
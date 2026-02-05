import { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
  showNavigation?: boolean;
}

const Layout = ({ children, showNavigation = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background gradient-hero">
      <div className="grid-background fixed inset-0" />
      <div className="relative z-10">
        {showNavigation && <Navigation />}
        <main className={showNavigation ? 'pt-16' : ''}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
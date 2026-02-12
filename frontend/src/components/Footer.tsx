import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import logoImg from '@/assets/logo.png';

export const Footer = () => {
  return (
    <footer className="border-t bg-gradient-to-b from-card to-muted/30">
      <div className="container mx-auto px-4 py-12">
        {/* Top row */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logoImg} alt="Fresh To Home" className="h-10 w-10 rounded-full object-cover" />
              <span className="text-xl font-bold tracking-tight">Fresh To Home</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Connecting local farmers directly with customers for the freshest produce, fair prices, and a sustainable future.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="transition-colors hover:text-primary">Home</Link>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-primary">Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-primary">Sign Up</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">Contact</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                support@freshtohome.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Bengaluru, India
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-border" />

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2025 Fresh To Home. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with
            <Leaf className="mx-1 h-4 w-4 text-primary" />
            for a greener world
          </div>
        </div>
      </div>
    </footer>
  );
};

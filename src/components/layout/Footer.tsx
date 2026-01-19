import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => (
    <span className="text-2xl font-bold text-foreground tracking-tight">CA MONK</span>
);


export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              It takes a village to build an empire
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm text-muted-foreground">Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">VC Teams</Link></li>
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Private Equity</Link></li>
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Banking</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm text-muted-foreground">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Teams</Link></li>
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm text-muted-foreground">Policy</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="text-foreground hover:text-primary transition-colors">Acceptable Use Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} CA MONK. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/" className="hover:text-primary transition-colors">Twitter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

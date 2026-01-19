import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Logo = () => (
    <span className="text-2xl font-bold text-foreground tracking-tight">CA MONK</span>
);

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link to={to} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        {children}
    </Link>
);

export default function Header() {
  return (
    <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
                     <Link to="/" className="flex items-center gap-2.5">
                    <Logo />
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                         <NavLink to="/">Suppliers</NavLink>
                         <NavLink to="/">Products</NavLink>
                         <NavLink to="/">Pricing</NavLink>
                         <NavLink to="/">About</NavLink>
                         <NavLink to="/blogs">Blog</NavLink>
                         <NavLink to="/">Resources</NavLink>
                </nav>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost">Log In</Button>
                <Button>Start a free trial</Button>
            </div>
        </div>
    </header>
  );
}

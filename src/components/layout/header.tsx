"use client";

import { useState } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LogoIcon } from '@/components/icons/logo';
import { cn } from '@/lib/utils';
import { ThemeSwitcher } from './theme-switcher';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/custom-order", label: "Custom Orders" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const NavLink = ({ href, label, className }: { href: string; label: string, className?: string }) => {
    const isActive = pathname === href;
    return (
      <Link href={href} passHref>
        <Button
          variant="link"
          className={cn(
            "text-base font-medium transition-colors hover:text-primary",
            isActive ? "text-primary font-semibold" : "text-foreground/70",
            className
          )}
          onClick={() => setIsOpen(false)}
        >
          {label}
        </Button>
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" passHref>
          <LogoIcon className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">Crumbtastic Orders</span>
        </Link>
        
        <nav className="hidden items-center space-x-2 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs bg-background p-6">
                <div className="flex flex-col space-y-6">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                            <LogoIcon className="h-8 w-8 text-primary" />
                            <span className="font-headline text-lg font-bold text-primary">Crumbtastic Orders</span>
                        </Link>
                        <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Close menu</span>
                        </Button>
                        </SheetTrigger>
                    </div>
                    <nav className="flex flex-col items-start space-y-2">
                    {navLinks.map((link) => (
                        <NavLink key={link.href} {...link} className="text-lg"/>
                    ))}
                    </nav>
                </div>
                </SheetContent>
            </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}

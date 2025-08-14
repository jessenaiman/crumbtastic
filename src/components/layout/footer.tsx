import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";
import { LogoIcon } from "@/components/icons/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2">
                <LogoIcon className="h-8 w-8 text-primary" />
                <span className="font-headline text-xl font-bold text-primary">Crumbtastic Orders</span>
            </Link>
            <p className="mt-2 text-center text-sm text-foreground/70 md:text-left">
              Baking memories, one cookie at a time.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-headline font-semibold text-primary">Quick Links</h3>
            <ul className="mt-2 space-y-1">
              <li><Link href="/about" className="text-sm text-foreground/70 hover:text-primary">About Us</Link></li>
              <li><Link href="/custom-order" className="text-sm text-foreground/70 hover:text-primary">Custom Orders</Link></li>
              <li><Link href="/faq" className="text-sm text-foreground/70 hover:text-primary">FAQ</Link></li>
            </ul>
          </div>
          <div className="text-center md:text-right">
            <h3 className="font-headline font-semibold text-primary">Follow Us</h3>
            <div className="mt-2 flex justify-center gap-4 md:justify-end">
              <Link href="#" className="text-foreground/70 hover:text-primary"><Twitter className="h-6 w-6" /></Link>
              <Link href="#" className="text-foreground/70 hover:text-primary"><Instagram className="h-6 w-6" /></Link>
              <Link href="#" className="text-foreground/70 hover:text-primary"><Facebook className="h-6 w-6" /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-foreground/60">
          <p>&copy; {year} Crumbtastic Orders. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

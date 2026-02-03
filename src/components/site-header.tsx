'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  ShoppingCart,
  User,
  Share2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const baseNavLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/jamones', label: 'Catálogo' },
  { href: '/qui-som', label: 'Quiénes Somos' },
  { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
];

const privateNavLinks = [
  { href: '/dashboard', label: 'Área Cliente' },
];

export function SiteHeader() {
  const { itemCount } = useCart();
  const { toast } = useToast();
  const logo = PlaceHolderImages.find((p) => p.id === 'main-logo');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkLoginStatus = () => {
      const userData = localStorage.getItem('userData');
      setIsLoggedIn(!!userData);
    };

    checkLoginStatus();

    // Listen for storage changes from other tabs or same tab updates
    window.addEventListener('storage', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, [pathname]);

  const navLinks = isLoggedIn ? [...baseNavLinks, ...privateNavLinks] : baseNavLinks;

  const handleShare = () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      toast({
        title: "¡Enlace copiado!",
        description: "Ya puedes compartir la experiencia gourmet.",
      });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo copiar el enlace.",
      });
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center space-x-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-primary hover:bg-primary/10"
                aria-label="Toggle Navigation"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-card border-r border-primary/10">
              <div className="flex flex-col space-y-4">
                <Link href="/" className="flex items-center space-x-2">
                  {logo && (
                    <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
                  )}
                </Link>
                <nav className="flex flex-col space-y-2">
                  {navLinks.map(({ href, label }) => (
                    <Link
                      key={label}
                      href={href}
                      className="px-2 py-1 text-lg hover:text-primary transition-colors font-body"
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="items-center space-x-2 hidden md:flex">
             {logo && (
              <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
            )}
          </Link>

          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                className={`transition-colors hover:text-primary font-body ${pathname === href ? 'text-primary font-bold' : 'text-foreground/80'}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
             <Button variant="ghost" size="icon" onClick={handleShare} className="text-primary hover:text-primary/80 hover:bg-primary/10">
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Compartir</span>
            </Button>
            <Button asChild variant="ghost" size="icon" className="relative text-primary hover:text-primary/80 hover:bg-primary/10">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-none">
                    {itemCount}
                  </Badge>
                )}
                <span className="sr-only">Shopping Cart</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:text-primary/80 hover:bg-primary/10">
              <Link href={isLoggedIn ? "/dashboard" : "/login"}>
                <User className="h-5 w-5" />
                <span className="sr-only">User Account</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

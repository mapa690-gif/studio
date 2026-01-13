'use client';

import Link from 'next/link';
import {
  Menu,
  ShoppingCart,
  User,
  Share2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { JamonIcon } from './icons';
import { useCart } from '@/hooks/use-cart';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/jamones', label: 'Catálogo' },
  { href: '/qui-som', label: 'Quiénes Somos' },
  { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
  { href: '/tracking', label: 'Seguimiento' },
];

export function SiteHeader() {
  const { itemCount } = useCart();
  const { toast } = useToast();
  const logo = PlaceHolderImages.find((p) => p.id === 'main-logo');

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      toast({
        title: "¡Enlace copiado!",
        description: "Ya puedes compartir la página donde quieras.",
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
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              {logo ? (
                <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
              ) : (
                <>
                  <JamonIcon className="h-8 w-8 text-primary" />
                  <span className="hidden font-bold sm:inline-block font-headline text-lg">
                    FCT Gourmet
                  </span>
                </>
              )}
            </Link>
            <nav className="flex items-center space-x-6 text-sm font-medium">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="transition-colors hover:text-primary text-foreground/80"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Toggle Navigation"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col space-y-4">
                  <Link href="/" className="flex items-center space-x-2">
                    {logo ? (
                      <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
                    ) : (
                      <>
                        <JamonIcon className="h-8 w-8 text-primary" />
                        <span className="font-bold font-headline text-lg">FCT Gourmet</span>
                      </>
                    )}
                  </Link>
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map(({ href, label }) => (
                      <Link
                        key={label}
                        href={href}
                        className="px-2 py-1 text-lg"
                      >
                        {label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Logo for mobile view */}
          <div className="md:hidden">
             <Link href="/" className="flex items-center">
               {logo ? (
                  <Image src={logo.imageUrl} alt="FCT Gourmet" width={120} height={35} className="object-contain" />
                ) : (
                   <JamonIcon className="h-8 w-8 text-primary" />
                )}
             </Link>
          </div>
          
          <div className="flex items-center space-x-1">
             <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Compartir</span>
            </Button>
            <Button asChild variant="ghost" size="icon" className="relative">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {itemCount}
                  </Badge>
                )}
                <span className="sr-only">Shopping Cart</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <Link href="/login">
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

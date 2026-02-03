'use client';

import * as React from 'react';
import Link from 'next/link';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function SiteFooter() {
  const logo = PlaceHolderImages.find((p) => p.id === 'main-logo');
  // Initialize with a static value to avoid hydration mismatch
  const [year, setYear] = React.useState<number>(2024);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-card text-card-foreground border-t border-primary/10">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
             {logo && (
              <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
            )}
          </Link>
          <p className="text-sm text-muted-foreground">
            El auténtico sabor de la dehesa, directo a tu mesa.
          </p>
        </div>

        <div>
          <h3 className="font-headline font-semibold mb-4 text-primary">Navegación</h3>
          <ul className="space-y-2">
            <li><Link href="/jamones" className="text-sm hover:text-primary transition-colors">Catálogo</Link></li>
            <li><Link href="/blog" className="text-sm hover:text-primary transition-colors">Blog</Link></li>
            <li><Link href="/qui-som" className="text-sm hover:text-primary transition-colors">Quiénes Somos</Link></li>
            <li><Link href="/contacto" className="text-sm hover:text-primary transition-colors">Contacto</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4 text-primary">Legal</h3>
          <ul className="space-y-2">
            <li><Link href="/legal/aviso-legal" className="text-sm hover:text-primary transition-colors">Aviso Legal</Link></li>
            <li><Link href="/legal/privacidad" className="text-sm hover:text-primary transition-colors">Política de Privacidad</Link></li>
            <li><Link href="/legal/cookies" className="text-sm hover:text-primary transition-colors">Política de Cookies</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4 text-primary">Newsletter</h3>
          <p className="text-sm text-muted-foreground mb-2">Suscríbete y recibe ofertas exclusivas.</p>
          <form className="flex space-x-2">
            <Input type="email" placeholder="tu@email.com" className="bg-background border-primary/20" />
            <Button type="submit">Suscribir</Button>
          </form>
        </div>
      </div>
      <div className="border-t border-primary/10">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © {year} FCT Gourmet. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

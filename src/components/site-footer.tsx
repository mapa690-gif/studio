import Link from 'next/link';
import { JamonIcon } from './icons';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function SiteFooter() {
  const logo = PlaceHolderImages.find((p) => p.id === 'main-logo');
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
             {logo ? (
              <Image src={logo.imageUrl} alt="FCT Gourmet" width={140} height={40} className="object-contain" />
            ) : (
              <>
                <JamonIcon className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">FCT Gourmet</span>
              </>
            )}
          </Link>
          <p className="text-sm text-muted-foreground">
            El auténtico sabor de la dehesa, directo a tu mesa.
          </p>
        </div>

        <div>
          <h3 className="font-headline font-semibold mb-4">Navegación</h3>
          <ul className="space-y-2">
            <li><Link href="/jamones" className="text-sm hover:text-primary transition-colors">Catálogo</Link></li>
            <li><Link href="/blog" className="text-sm hover:text-primary transition-colors">Blog</Link></li>
            <li><Link href="/qui-som" className="text-sm hover:text-primary transition-colors">Quiénes Somos</Link></li>
            <li><Link href="/contacto" className="text-sm hover:text-primary transition-colors">Contacto</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><Link href="/legal/aviso-legal" className="text-sm hover:text-primary transition-colors">Aviso Legal</Link></li>
            <li><Link href="/legal/privacidad" className="text-sm hover:text-primary transition-colors">Política de Privacidad</Link></li>
            <li><Link href="/legal/cookies" className="text-sm hover:text-primary transition-colors">Política de Cookies</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-muted-foreground mb-2">Suscríbete y recibe ofertas exclusivas.</p>
          <form className="flex space-x-2">
            <Input type="email" placeholder="tu@email.com" className="bg-background" />
            <Button type="submit">Suscribir</Button>
          </form>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FCT Gourmet. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

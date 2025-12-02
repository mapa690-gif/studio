import Link from 'next/link';
import { JamonIcon } from './icons';
import { Input } from './ui/input';
import { Button } from './ui/button';

export function SiteFooter() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <JamonIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">FCT Gourmet</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            El auténtic sabor de la dehesa, directo a tu mesa.
          </p>
        </div>

        <div>
          <h3 className="font-headline font-semibold mb-4">Navegació</h3>
          <ul className="space-y-2">
            <li><Link href="/jamones" className="text-sm hover:text-primary transition-colors">Catàleg</Link></li>
            <li><Link href="/blog" className="text-sm hover:text-primary transition-colors">Blog</Link></li>
            <li><Link href="/qui-som" className="text-sm hover:text-primary transition-colors">Qui Som</Link></li>
            <li><Link href="/contacto" className="textsm hover:text-primary transition-colors">Contacte</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Avís Legal</Link></li>
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Política de Privacitat</Link></li>
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Política de Cookies</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-muted-foreground mb-2">Subscriu-te i rep ofertes exclusives.</p>
          <form className="flex space-x-2">
            <Input type="email" placeholder="tu@email.com" className="bg-background" />
            <Button type="submit">Subscriure</Button>
          </form>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FCT Gourmet. Tots els drets reservats.
        </div>
      </div>
    </footer>
  );
}

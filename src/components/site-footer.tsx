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
            <span className="font-bold font-headline">Jamón Delicatessen</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            El auténtico sabor de la dehesa, directo a tu mesa.
          </p>
        </div>

        <div>
          <h3 className="font-headline font-semibold mb-4">Navegación</h3>
          <ul className="space-y-2">
            <li><Link href="/jamones" className="text-sm hover:text-primary transition-colors">Jamones</Link></li>
            <li><Link href="/blog" className="text-sm hover:text-primary transition-colors">Degustación</Link></li>
            <li><Link href="/contacto" className="text-sm hover:text-primary transition-colors">Contacto</Link></li>
            <li><Link href="/ai-generator" className="text-sm hover:text-primary transition-colors">Generador AI</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Términos y Condiciones</Link></li>
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Política de Privacidad</Link></li>
            <li><Link href="#" className="text-sm hover:text-primary transition-colors">Política de Cookies</Link></li>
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
          © {new Date().getFullYear()} Jamón Delicatessen. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

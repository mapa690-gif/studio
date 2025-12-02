import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function QuiSomPage() {
  const traditionImage = PlaceHolderImages.find((p) => p.id === 'tradition-dehesa');

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Nuestra Pasión por el Producto</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            En FCT Gourmet, celebramos la tradición y la artesanía detrás de cada pieza. Nuestra historia es un viaje de dedicación a la excelencia, desde la dehesa hasta tu mesa.
          </p>
        </header>

        <main className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {traditionImage && (
              <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={traditionImage.imageUrl}
                  alt={traditionImage.description}
                  width={800}
                  height={600}
                  className="object-cover"
                  data-ai-hint={traditionImage.imageHint}
                />
              </div>
            )}
            <div className="prose prose-lg max-w-none text-foreground font-body">
              <h2 className="font-headline text-3xl font-bold mb-4">El Legado Familiar</h2>
              <p>
                Nuestra empresa nació hace más de cincuenta años como un pequeño negocio familiar, movido por el amor al campo y a un producto único: el jamón ibérico de bellota. Generación tras generación, hemos perfeccionado las técnicas de cría y curación, manteniendo siempre el respeto por la naturaleza y el bienestar animal.
              </p>
              <p>
                Cada pieza que seleccionamos es un reflejo de nuestro compromiso con la calidad. Trabajamos directamente con artesanos locales que comparten nuestra filosofía, asegurando que cada producto sea una obra maestra de sabor y textura.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

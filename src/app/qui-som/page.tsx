import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function QuiSomPage() {
  const traditionImage = PlaceHolderImages.find((p) => p.id === 'tradition-dehesa');

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">La Nostra Passió pel Producte</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            A FCT Gourmet, celebrem la tradició i l'artesania darrere de cada peça. La nostra història és un viatge de dedicació a l'excel·lència, des de la devesa fins a la teva taula.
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
              <h2 className="font-headline text-3xl font-bold mb-4">El Llegat Familiar</h2>
              <p>
                La nostra empresa va néixer fa més de cinquanta anys com un petit negoci familiar, mogut per l'amor al camp i a un producte únic: el pernil ibèric de gla. Generació rere generació, hem perfeccionat les tècniques de cria i curació, mantenint sempre el respecte per la natura i el benestar animal.
              </p>
              <p>
                Cada peça que seleccionem és un reflex del nostre compromís amb la qualitat. Treballem directament amb artesans locals que comparteixen la nostra filosofia, assegurant que cada producte sigui una obra mestra de sabor i textura.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

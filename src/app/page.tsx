'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos R.',
    avatarId: 'avatar-1',
    quote: 'El mejor jamón que he probado. La textura y el sabor son inigualables. Repetiré sin duda.',
  },
  {
    name: 'Ana G.',
    avatarId: 'avatar-2',
    quote: 'El kit de degustación fue un éxito total en la cena con amigos. Calidad excepcional y presentación impecable.',
  },
  {
    name: 'Javier M.',
    avatarId: 'avatar-3',
    quote: 'Se nota la tradición y el cuidado en cada loncha. Un producto gourmet que vale cada céntimo.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-jamon');
  const traditionImage = PlaceHolderImages.find((p) => p.id === 'tradition-dehesa');
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white bg-background">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover -z-10 brightness-50"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="container max-w-4xl px-4 z-10">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg text-white">
            El Arte del Jamón Ibérico
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md text-gray-200">
            Descubre la excelencia del Jamón Ibérico de Bellota, una joya gastronómica fruto de la tradición y la naturaleza.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/jamones">Comprar Ahora</Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
            Productos Estrella
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Tradition Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-primary">
                Nuestra Tradición
              </h2>
              <p>
                Cada pieza de jamón es el resultado de un legado transmitido de generación en generación. Nuestros cerdos ibéricos se crían en libertad en la vasta dehesa, alimentándose de bellotas que aportan ese sabor y aroma únicos.
              </p>
              <p>
                La curación, un proceso lento y meticuloso en nuestras bodegas naturales, transforma cada pata en una obra de arte culinaria, un tesoro de la gastronomía española.
              </p>
              <Button asChild variant="link" className="px-0 text-primary">
                <Link href="/blog/historia-y-tradicion">Conoce nuestra historia</Link>
              </Button>
            </div>
            <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-lg">
              {traditionImage && (
                 <Image
                  src={traditionImage.imageUrl}
                  alt={traditionImage.description}
                  width={800}
                  height={600}
                  className="object-cover"
                  data-ai-hint={traditionImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-primary">
            Lo que dicen nuestros clientes
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => {
                const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <Card className="h-full flex flex-col">
                        <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                          <Avatar className="mb-4 h-20 w-20">
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />}
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <p className="italic text-muted-foreground mb-4 flex-grow">"{testimonial.quote}"</p>
                          <div className="flex items-center gap-1 text-accent mb-2">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                          </div>
                          <p className="font-bold font-headline">{testimonial.name}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </>
  );
}

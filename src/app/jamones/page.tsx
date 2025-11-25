import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';

export default function JamonesPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Nuestros Jamones</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Una selección curada de los mejores jamones y paletas, cada uno con una historia y un sabor únicos.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

import { GeneratorForm } from "./generator-form";

export default function AiGeneratorPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Generador de Imágenes AI</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Crea imágenes espectaculares para tu galería o anuncios. Describe la foto de jamón de tus sueños y deja que la IA la haga realidad.
          </p>
        </header>

        <main className="max-w-6xl mx-auto">
          <GeneratorForm />
        </main>
      </div>
    </div>
  );
}

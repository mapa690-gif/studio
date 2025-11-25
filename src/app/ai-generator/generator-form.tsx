'use client';

import { useFormState, useFormStatus } from 'react-dom';
import Image from 'next/image';
import { generateImageAction, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Bot, Image as ImageIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const initialState: FormState = {
  message: '',
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? (
        <>
          <Bot className="mr-2 h-5 w-5 animate-spin" />
          Generando...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-5 w-5" />
          Generar Imagen
        </>
      )}
    </Button>
  );
}

export function GeneratorForm() {
  const [state, formAction] = useFormState(generateImageAction, initialState);

  const defaultPrompt = `Primer plano de lonchas de jamón ibérico recién cortadas, mostrando el veteado de grasa brillante y el color rojo intenso. El fondo es una tabla de madera oscura rústica.`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <form action={formAction}>
          <CardContent className="p-6">
            <div className="space-y-4">
              <Label htmlFor="prompt" className="text-lg font-medium">Descripción de la Imagen</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="Describe la imagen que quieres crear..."
                rows={8}
                defaultValue={defaultPrompt}
                required
                minLength={10}
              />
              <p className="text-sm text-muted-foreground">
                Sé lo más descriptivo posible para obtener los mejores resultados.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center p-6 bg-card">
            <SubmitButton />
            {!state.success && state.message && (
              <p className="text-sm text-destructive">{state.message}</p>
            )}
          </CardFooter>
        </form>
      </Card>

      <div className="space-y-4">
        <h3 className="font-headline text-2xl font-semibold">Resultado</h3>
        <Card className="min-h-[300px] flex items-center justify-center p-4">
          <div className="aspect-square w-full relative">
            <FormStatus state={state} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function FormStatus({ state }: { state: FormState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 h-full">
        <Skeleton className="h-full w-full rounded-md" />
        <p className="text-muted-foreground">La IA está creando tu obra maestra...</p>
      </div>
    );
  }

  if (state.success && state.imageUrl) {
    return (
      <>
        <Image
          src={state.imageUrl}
          alt="Imagen generada por IA"
          fill
          className="object-contain rounded-md"
        />
        <Alert className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur-sm">
          <Terminal className="h-4 w-4" />
          <AlertTitle>¡Éxito!</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      </>
    );
  }

  if (!state.success && state.message) {
    return (
       <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center text-muted-foreground space-y-2">
      <ImageIcon className="h-16 w-16" />
      <p>La imagen generada aparecerá aquí.</p>
    </div>
  );
}

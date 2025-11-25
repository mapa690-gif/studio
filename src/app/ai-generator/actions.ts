'use server';

import { generateJamonImage } from '@/ai/flows/generate-jamon-images';

export type FormState = {
  message: string;
  imageUrl?: string;
  success: boolean;
};

export async function generateImageAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const prompt = formData.get('prompt');

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 10) {
    return {
      message: 'Por favor, introduce una descripción más detallada (mínimo 10 caracteres).',
      success: false,
    };
  }

  try {
    const result = await generateJamonImage({ prompt });
    if (result.imageUrl) {
      return {
        message: '¡Imagen generada con éxito!',
        imageUrl: result.imageUrl,
        success: true,
      };
    } else {
      throw new Error('La respuesta de la IA no contenía una URL de imagen.');
    }
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Un error desconocido ha ocurrido.';
    return {
      message: `Error al generar la imagen: ${errorMessage}`,
      success: false,
    };
  }
}

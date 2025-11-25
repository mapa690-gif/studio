'use server';

/**
 * @fileOverview A flow that generates images of jamón based on text prompts.
 *
 * - generateJamonImage - A function that handles the image generation process.
 * - GenerateJamonImageInput - The input type for the generateJamonImage function.
 * - GenerateJamonImageOutput - The return type for the generateJamonImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJamonImageInputSchema = z.object({
  prompt: z
    .string()
    .describe('A text prompt describing the desired image of jamón.'),
});
export type GenerateJamonImageInput = z.infer<typeof GenerateJamonImageInputSchema>;

const GenerateJamonImageOutputSchema = z.object({
  imageUrl: z
    .string()
    .describe('The data URI of the generated image of jamón.'),
});
export type GenerateJamonImageOutput = z.infer<typeof GenerateJamonImageOutputSchema>;

export async function generateJamonImage(input: GenerateJamonImageInput): Promise<GenerateJamonImageOutput> {
  return generateJamonImageFlow(input);
}

const generateJamonImageFlow = ai.defineFlow(
  {
    name: 'generateJamonImageFlow',
    inputSchema: GenerateJamonImageInputSchema,
    outputSchema: GenerateJamonImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUrl: media.url};
  }
);

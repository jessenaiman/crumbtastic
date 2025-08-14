'use server';

/**
 * @fileOverview Cookie design assistant AI agent.
 *
 * - suggestDesignImprovements - A function that suggests design improvements for custom cookies.
 * - CookieDesignInput - The input type for the suggestDesignImprovements function.
 * - CookieDesignOutput - The return type for the suggestDesignImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CookieDesignInputSchema = z.object({
  size: z.string().describe('The size of the cookie (e.g., small, medium, large)'),
  quantity: z.number().describe('The quantity of cookies desired'),
  flavors: z.string().describe('The flavors of the cookie (e.g., chocolate chip, sugar cookie)'),
  designSpecifications: z.string().describe('Detailed design specifications for the cookie'),
  occasion: z.string().describe('The occasion for the cookies (e.g., birthday, wedding)'),
  imageDescription: z.string().optional().describe('Description of an example image if the user uploads one.')
});
export type CookieDesignInput = z.infer<typeof CookieDesignInputSchema>;

const CookieDesignOutputSchema = z.object({
  designSuggestions: z.string().describe('AI-powered design suggestions to improve the cookie design based on the input specifications.'),
});
export type CookieDesignOutput = z.infer<typeof CookieDesignOutputSchema>;

export async function suggestDesignImprovements(input: CookieDesignInput): Promise<CookieDesignOutput> {
  return cookieDesignAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cookieDesignAssistantPrompt',
  input: {schema: CookieDesignInputSchema},
  output: {schema: CookieDesignOutputSchema},
  prompt: `You are a creative cookie artist, skilled at improving cookie designs.

  Based on the following specifications, suggest design improvements to ensure the cookies are aesthetically pleasing and appropriate for the occasion.

  Size: {{{size}}}
  Quantity: {{{quantity}}}
  Flavors: {{{flavors}}}
  Design Specifications: {{{designSpecifications}}}
  Occasion: {{{occasion}}}
  {{#if imageDescription}}The user also provided this description of the image they uploaded: {{{imageDescription}}}{{/if}}

  Provide detailed suggestions for design improvements, focusing on aesthetics and appropriateness for the occasion. Consider colors, shapes, and overall presentation.
  `,
});

const cookieDesignAssistantFlow = ai.defineFlow(
  {
    name: 'cookieDesignAssistantFlow',
    inputSchema: CookieDesignInputSchema,
    outputSchema: CookieDesignOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

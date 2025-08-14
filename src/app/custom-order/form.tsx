"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Wand2 } from "lucide-react";
import { suggestDesignImprovements } from "@/ai/flows/cookie-design-assistant";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  size: z.string().min(1, "Please select a cookie size."),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1."),
  flavors: z.string().min(3, "Please describe the desired flavors."),
  designSpecifications: z.string().min(10, "Please provide detailed design specifications."),
  occasion: z.string().min(3, "Please specify the occasion for the cookies."),
  imageDescription: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function CustomOrderForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      size: "",
      quantity: 12,
      flavors: "",
      designSpecifications: "",
      occasion: "",
      imageDescription: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const result = await suggestDesignImprovements(values);
      setAiResponse(result.designSuggestions);
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "Our AI assistant couldn't generate suggestions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cookie Size</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="small">Small (approx. 2 inches)</SelectItem>
                        <SelectItem value="medium">Medium (approx. 3 inches)</SelectItem>
                        <SelectItem value="large">Large (approx. 4 inches)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 24" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="flavors"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Flavors</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Vanilla bean sugar cookie with lemon royal icing" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="occasion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Occasion</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Baby Shower, 30th Birthday Party" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="designSpecifications"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Design Specifications</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your desired colors, shapes, text, and any other design elements."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inspiration Image (Optional)</FormLabel>
                  <FormControl>
                    <Input type="file" disabled className="cursor-not-allowed" />
                  </FormControl>
                  <FormDescription>
                    Image uploads are coming soon! For now, please describe your inspiration image in the box below.
                  </FormDescription>
                  <FormControl>
                     <Textarea
                      placeholder="e.g., A watercolor style with pastel blues and golds, shaped like clouds and stars."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Asking our artist...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Get AI Design Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>
        {isLoading && (
          <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Our AI cookie artist is whipping up some ideas...</p>
          </div>
        )}
        {aiResponse && (
          <Card className="mt-8 bg-secondary">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2 text-primary">
                <Wand2 />
                AI-Powered Design Suggestions
              </CardTitle>
              <CardDescription>
                Here are a few ideas to make your cookies even more special!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-md bg-background/50 p-4 font-body text-foreground">
                {aiResponse}
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}

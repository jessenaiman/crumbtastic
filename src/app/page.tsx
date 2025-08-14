import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Cookie } from "@/lib/types";

const popularCookies: Cookie[] = [
  {
    name: 'Classic Chocolate Chip',
    description: 'The timeless classic, packed with rich, gooey chocolate chips and a hint of vanilla.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'chocolate chip cookie'
  },
  {
    name: 'Elegant Sugar Cookie',
    description: 'A delicate, buttery cookie with a crisp edge and soft center, perfect for custom decorations.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'sugar cookie'
  },
  {
    name: 'Oatmeal Raisin Bliss',
    description: 'A hearty and chewy cookie with plump raisins, warm spices, and wholesome rolled oats.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'oatmeal raisin cookie'
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-6xl">
          Crafted with Love, Baked to Perfection.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80 md:text-xl">
          Welcome to Crumbtastic Orders, where every cookie tells a story. From classic favorites to custom creations, we bake your dreams come true.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#popular-cookies">Explore Cookies</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/custom-order">Create a Custom Order</Link>
          </Button>
        </div>
      </section>

      <section id="popular-cookies" className="w-full bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center text-primary/90 md:text-4xl">Our Most Loved Cookies</h2>
          <p className="text-center mt-2 max-w-xl mx-auto text-foreground/70">
            Discover the treats that our customers can't get enough of. Each one is a testament to our passion for quality and flavor.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {popularCookies.map((cookie) => (
              <Card key={cookie.name} className="flex flex-col overflow-hidden shadow-lg transition-transform hover:scale-105">
                <div className="relative h-60 w-full">
                  <Image src={cookie.image} alt={cookie.name} fill style={{ objectFit: 'cover' }} data-ai-hint={cookie.aiHint} />
                </div>
                <CardContent className="flex-1 p-6">
                  <CardTitle className="font-headline text-xl font-bold">{cookie.name}</CardTitle>
                  <CardDescription className="mt-2">{cookie.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="p-0">View Details</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <Image 
              src="https://placehold.co/800x600.png" 
              alt="Baker decorating cookies" 
              width={800} 
              height={600} 
              className="rounded-lg shadow-xl"
              data-ai-hint="baker decorating"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="font-headline text-3xl font-bold text-primary/90 md:text-4xl">Our Story, Our Passion</h2>
            <p className="mt-4 text-lg text-foreground/80">
              Crumbtastic Orders started in a small kitchen with a big dream: to share the joy of a perfect cookie. We believe in using the finest ingredients, time-honored recipes, and a dash of creativity in every batch.
            </p>
            <Button asChild className="mt-6" size="lg" variant="link">
              <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>
      
      <Separator />

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="font-headline text-3xl font-bold text-primary/90 md:text-4xl">Have a Unique Idea?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">
          From birthday parties to corporate events, we can create custom cookies that match your theme and taste. Let our AI Design Assistant help you craft the perfect look.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/custom-order">Start Your Custom Order</Link>
        </Button>
      </section>
    </div>
  );
}

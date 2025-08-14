import Image from "next/image";
import { Separator } from "@/components/ui/separator";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">Our Story</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">
          From a humble kitchen to your celebration, our journey is baked with passion, quality, and a whole lot of love.
        </p>
      </div>

      <div className="mx-auto my-12 max-w-4xl">
        <Image 
          src="https://placehold.co/1200x600.png" 
          alt="A team of bakers smiling" 
          width={1200} 
          height={600} 
          className="rounded-lg shadow-xl"
          data-ai-hint="team bakers"
        />
      </div>

      <div className="mx-auto max-w-3xl space-y-6 text-foreground/90">
        <p className="text-lg leading-relaxed">
          Crumbtastic Orders began not as a business, but as a simple hobby. Our founder, Jane Dough, spent weekends perfecting her grandmother's cookie recipes, sharing her creations with friends and family. The feedback was overwhelming: these weren't just cookies, they were moments of pure joy.
        </p>
        <p className="text-lg leading-relaxed">
          What started as a passion project quickly blossomed. We realized that a truly great cookie is more than just a dessert. It’s a centerpiece for celebrations, a comfort on a tough day, and a way to show you care. In 2022, we officially opened our doors, driven by a mission to spread happiness through the art of baking.
        </p>

        <Separator className="my-8" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-headline text-2xl font-bold text-primary">Our Mission</h2>
            <p className="mt-2 leading-relaxed">
              To craft the most delicious and beautiful cookies using only the finest, locally-sourced ingredients whenever possible. We are committed to creativity, quality, and exceptional customer service, ensuring every order makes your special moments even sweeter.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-2xl font-bold text-primary">Our Values</h2>
            <ul className="mt-2 list-inside list-disc space-y-1 leading-relaxed">
              <li><strong>Quality First:</strong> We never compromise on the quality of our ingredients.</li>
              <li><strong>Creative Passion:</strong> Every cookie is a canvas for our artistic expression.</li>
              <li><strong>Community Focused:</strong> We believe in supporting our local community and suppliers.</li>
              <li><strong>Customer Joy:</strong> Your happiness is the secret ingredient in everything we do.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

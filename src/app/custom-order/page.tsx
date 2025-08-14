import { CustomOrderForm } from './form';

export default function CustomOrderPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">Design Your Dream Cookie</h1>
        <p className="mt-4 text-lg text-foreground/80">
          Fill out the form below to start your custom order. Provide as much detail as possible, and our AI Design Assistant will help refine your vision!
        </p>
      </div>
      <div className="mt-10">
        <CustomOrderForm />
      </div>
    </div>
  );
}

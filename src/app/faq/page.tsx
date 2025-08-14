import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How far in advance do I need to place a custom order?",
    answer: "For custom orders, we recommend placing your order at least 2-3 weeks in advance, especially during peak seasons like holidays. This gives us ample time to design and perfect your cookies. For larger orders (over 100 cookies), please contact us 4-6 weeks ahead."
  },
  {
    question: "Do you offer gluten-free or vegan options?",
    answer: "Currently, we do not offer certified gluten-free or vegan options as we work in a kitchen that processes gluten, dairy, and nuts. While we take precautions, we cannot guarantee against cross-contamination. We are working on expanding our menu to include these options in the future!"
  },
  {
    question: "What is the shelf life of your cookies?",
    answer: "Our cookies are best enjoyed fresh! For optimal taste and texture, we recommend consuming them within 3-5 days. They can be stored in an airtight container at room temperature. If you need to keep them longer, they can be frozen for up to a month."
  },
  {
    question: "Can I cancel or change my order?",
    answer: "Changes to an order can be made up to 7 days before the scheduled pickup or delivery date. Cancellations made at least 14 days in advance will receive a full refund. Unfortunately, we cannot offer refunds for cancellations made less than 14 days before the event, as we will have already begun sourcing ingredients and preparing for your order."
  },
  {
    question: "Do you ship your cookies?",
    answer: "At this time, we only offer local pickup and delivery within a 20-mile radius of our bakery. We are exploring safe and reliable shipping options to bring Crumbtastic Orders to customers nationwide soon."
  },
  {
    question: "How are your cookies packaged?",
    answer: "Each custom cookie is individually heat-sealed in a food-safe bag to ensure freshness. They are then carefully arranged in a sturdy bakery box. For gifts, we offer special packaging options with ribbons and personalized tags for an additional fee."
  }
];

export default function FaqPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">Frequently Asked Questions</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">
          Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
        </p>
      </div>

      <div className="mt-10">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-headline text-lg font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/80">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

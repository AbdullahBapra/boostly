import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "Is there a free plan available?",
    answer:
      "Yes! Boostly offers a free plan with no credit card required. You get access to core features including 1 project, basic analytics, and community support — perfect for getting started.",
    value: "item-1",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer:
      "Absolutely. You can switch between Free, Premium, and Enterprise plans at any time from your account settings. Upgrades take effect immediately, and downgrades apply at the end of your billing cycle.",
    value: "item-2",
  },
  {
    question: "What integrations does Boostly support?",
    answer:
      "Boostly connects with 50+ tools including Slack, HubSpot, Mailchimp, Zapier, Google Analytics, ConvertKit, and more. New integrations are added every month based on community requests.",
    value: "item-3",
  },
  {
    question: "Does Boostly support team collaboration?",
    answer:
      "Yes. Premium and Enterprise plans include multi-user workspaces with role-based permissions, so your whole team can work together without stepping on each other's toes.",
    value: "item-4",
  },
  {
    question: "Is my data safe and secure?",
    answer:
      "Security is our top priority. Boostly uses end-to-end encryption, SOC 2 compliant infrastructure, and daily backups. Enterprise plans also include SSO and advanced audit logs.",
    value: "item-5",
  },
];

export const FAQSection = () => {
  return (
    <section id="faq" className="container md:w-[700px] py-24 sm:py-32">
      <div className="text-center mb-8">
        <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
          FAQS
        </h2>

        <h2 className="text-3xl md:text-4xl text-center font-bold">
          Common Questions
        </h2>
      </div>

      <Accordion type="single" collapsible className="AccordionRoot">
        {FAQList.map(({ question, answer, value }) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
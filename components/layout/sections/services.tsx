import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

enum ProService {
  YES = 1,
  NO = 0,
}
interface ServiceProps {
  title: string;
  pro: ProService;
  description: string;
}
const serviceList: ServiceProps[] = [
  {
    title: "Custom Domain Integration",
    description:
      "Connect your brand's domain in seconds. SSL certificates included and auto-renewed — no technical setup required.",
    pro: 0,
  },
  {
    title: "Social Media Integrations",
    description:
      "Schedule posts, track engagement, and auto-reply across all major platforms from a single Boostly dashboard.",
    pro: 0,
  },
  {
    title: "Email Marketing Integrations",
    description:
      "Sync seamlessly with Mailchimp, ConvertKit, and more. Trigger automated campaigns based on user actions in real time.",
    pro: 0,
  },
  {
    title: "SEO Optimization",
    description:
      "Keyword tracking, meta tag management, and auto-generated sitemaps to help you rank higher and get found faster.",
    pro: 1,
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        Services
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        Grow Your Business
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        From marketing and analytics to integrations and SEO, Boostly gives you
        every tool you need to scale — all in one place.
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 w-full lg:w-[60%] mx-auto">
        {serviceList.map(({ title, description, pro }) => (
          <Card
            key={title}
            className="bg-muted/60 dark:bg-card h-full relative"
          >
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <Badge
              data-pro={ProService.YES === pro}
              variant="secondary"
              className="absolute -top-2 -right-3 data-[pro=false]:hidden"
            >
              PRO
            </Badge>
          </Card>
        ))}
      </div>
    </section>
  );
};
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface FeaturesProps {
  icon: string;
  title: string;
  description: string;
}

const featureList: FeaturesProps[] = [
  {
    icon: "TabletSmartphone",
    title: "Mobile Friendly",
    description:
      "Manage your entire business from your phone. Every dashboard, report, and workflow is fully responsive and touch-optimized.",
  },
  {
    icon: "BadgeCheck",
    title: "Social Proof",
    description:
      "Embed testimonials, star ratings, and live user counts in one click. Let your results do the selling for you.",
  },
  {
    icon: "Goal",
    title: "Targeted Content",
    description:
      "Show the right message to the right audience using smart segmentation. Personalize every touchpoint without writing a line of code.",
  },
  {
    icon: "PictureInPicture",
    title: "Strong Visuals",
    description:
      "Beautiful, designer-built templates ready to launch. Customize colors, fonts, and layouts in minutes — no design skills needed.",
  },
  {
    icon: "MousePointerClick",
    title: "Clear CTA",
    description:
      "Conversion-optimized buttons and call-to-action flows are already built in, tested, and ready to drive action from day one.",
  },
  {
    icon: "Newspaper",
    title: "AI Headline Generator",
    description:
      "Struggling with copy? Boostly's AI suggests high-converting headlines tailored to your audience and campaign goal.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        Features
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        What Makes Us Different
      </h2>

      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        Boostly is built for founders, marketers, and small teams who are tired
        of complexity. Every feature is designed to save you time and drive real,
        measurable results.
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureList.map(({ icon, title, description }) => (
          <div key={title}>
            <Card className="h-full bg-background border-0 shadow-none">
              <CardHeader className="flex justify-center items-center">
                <div className="bg-primary/20 p-2 rounded-full ring-8 ring-primary/10 mb-4">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={24}
                    color="hsl(var(--primary))"
                    className="text-primary"
                  />
                </div>

                <CardTitle>{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground text-center">
                {description}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};
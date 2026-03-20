import {
  Bot,
  LineChart,
  Sparkles,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import { FeatureCarousel } from "./FeatureCarousel";
import TextPressure from "./TextPressure";

const features = [
  {
    title: "Build Faster",
    subject: "Turn ideas into working products without friction.",
    description: "Go from idea to working product without unnecessary steps or friction. Hexite streamlines the creation process so you spend less time setting up and more time building what matters.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Scalable by Default",
    subject: "What you build today grows with you.",
    description: "What you create should grow with you. Hexite systems are designed to expand seamlessly as your ideas, users, and ambitions increase.",
    icon: <LineChart className="h-5 w-5" />,
  },
  {
    title: "Clean Workflow",
    subject: "No clutter. Just focused creation.",
    description: "A focused environment designed to remove noise and distraction. Hexite keeps your tools, structure, and progress organized so you can stay in flow.",
    icon: <Workflow className="h-5 w-5" />,
  },
  {
    title: "AI Assistance",
    subject: "Smart help that understands what you're creating.",
    description: "Integrated intelligence that understands your workflow and supports your decisions. Hexite helps you move forward with clarity, not guesswork.",
    icon: <Bot className="h-5 w-5" />,
  },
  {
    title: "Creator Control",
    subject: "You stay in charge, not the tool.",
    description: "You remain in charge of your process and outcomes. Hexite enhances your capability without taking over your direction or ownership.",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Reliable Core",
    subject: "Stable tools you can trust for real projects.",
    description: "Built on stable, dependable foundations you can trust for real projects. Hexite prioritizes consistency and performance so your work stays secure and intact.",
    icon: <Target className="h-5 w-5" />,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="sr-only">horizon</h2>
        <div className="mx-auto max-w-5xl rounded-2xl bg-white/[0.03] px-6 py-10 text-center backdrop-blur-xl sm:px-8 sm:py-12">
          <div className="mx-auto h-20 w-full max-w-3xl sm:h-24">
            <TextPressure
              text="        horizon"
              minFontSize={32}
              textColor="#E6F6FF"
              stroke={false}
              flex={false}
              width={true}
              weight={true}
              italic={false}
              alpha={false}
            />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-center text-white/65">
            We help local businesses grow and stay visible online. Design, web,
            and digital, made simple and accessible.
          </p>
        </div>

        <div className="mt-20">
          <FeatureCarousel items={features} />
        </div>
      </div>
    </section>
  );
}

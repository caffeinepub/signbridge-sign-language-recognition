import { Cpu, Eye, Globe, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const cards = [
  {
    icon: Eye,
    title: "Project Overview",
    description:
      "SignBridge is an AI-powered real-time sign language recognition system designed to bridge communication gaps between deaf/mute individuals and the hearing community.",
  },
  {
    icon: Cpu,
    title: "Technology Stack",
    description:
      "Built on Python, OpenCV for computer vision, MediaPipe for hand landmark detection, a CNN deep learning model for classification, and Flask API with a React frontend.",
  },
  {
    icon: Target,
    title: "Project Goals",
    description:
      "Achieve real-time ASL recognition at under 50ms latency, support 26 alphabet signs, and provide a cost-effective solution that runs on standard consumer hardware.",
  },
  {
    icon: Globe,
    title: "Social Impact",
    description:
      "Aligned with UN SDG 11 (Sustainable Cities & Communities), SignBridge promotes inclusive communication for 70+ million sign language users globally.",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about">
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="About the Project"
            title="What is SignBridge?"
            subtitle="A full-stack AI solution combining computer vision and deep learning to recognize American Sign Language gestures in real time."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-teal/40 transition-all duration-300"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <h3 className="font-bold text-foreground">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

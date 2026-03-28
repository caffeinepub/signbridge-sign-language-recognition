import {
  AlertTriangle,
  BarChart2,
  MessageSquareOff,
  Users,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

export default function ProblemSection() {
  return (
    <SectionWrapper id="problem">
      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Problem Statement"
            title="The Communication Gap"
            subtitle="Millions of deaf and mute individuals face daily challenges communicating with the hearing world."
          />
          <div className="bg-background border border-border rounded-2xl p-6 sm:p-8 mb-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-12 h-12 rounded-2xl bg-destructive/15 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-3">
                  Core Problem
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Approximately{" "}
                  <strong className="text-foreground">
                    70 million people worldwide
                  </strong>{" "}
                  rely on sign language as their primary means of communication.
                  However, the vast majority of the hearing population does not
                  understand sign language, creating a profound communication
                  barrier affecting daily activities, healthcare access,
                  education, and employment.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Existing translation services are costly, not always available
                  in real time, and require human interpreters — making
                  spontaneous communication nearly impossible for deaf and mute
                  individuals.
                </p>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: Users,
                stat: "70M+",
                label: "People rely on sign language globally",
                color: "text-teal",
                bg: "bg-teal/10",
              },
              {
                icon: MessageSquareOff,
                stat: "<1%",
                label: "Of hearing population understands sign language",
                color: "text-destructive",
                bg: "bg-destructive/10",
              },
              {
                icon: BarChart2,
                stat: "3x",
                label: "Higher unemployment rate among deaf individuals",
                color: "text-sdg-orange",
                bg: "bg-sdg-orange/10",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-background border border-border rounded-2xl p-6 text-center"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className={`text-3xl font-extrabold ${item.color} mb-1`}>
                    {item.stat}
                  </div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

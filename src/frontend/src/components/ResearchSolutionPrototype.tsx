import {
  BarChart3,
  BookOpen,
  Brain,
  Camera,
  GitBranch,
  Hand,
  Layers,
  MessageSquare,
  Search,
  Video,
  Volume2,
  Wifi,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const surveys = [
  {
    icon: BookOpen,
    title: "Existing Solutions",
    items: [
      "Glove-based sensors (high accuracy, very expensive)",
      "RGB-D cameras (Microsoft Kinect, discontinued)",
      "Static image classifiers (no real-time support)",
      "Commercial apps (limited language coverage)",
    ],
  },
  {
    icon: Search,
    title: "Research Landscape",
    items: [
      "CNN models achieve 95%+ accuracy on static ASL",
      "MediaPipe Hands enables 21-point landmark detection",
      "Transformer-based models emerging for dynamic gestures",
      "Edge deployment enables sub-50ms inference",
    ],
  },
  {
    icon: GitBranch,
    title: "Research Gaps",
    items: [
      "No low-cost real-time open-source solution",
      "Limited multi-language sign support",
      "Poor performance under varied lighting",
      "Lack of accessible web-based interfaces",
    ],
  },
];

const solutionSteps = [
  {
    icon: Camera,
    title: "Input Capture",
    description:
      "Webcam captures real-time video at 30fps. WebRTC streams frames directly in the browser.",
  },
  {
    icon: Layers,
    title: "Hand Landmark Detection",
    description:
      "MediaPipe Hands identifies 21 3D hand landmarks per frame with high precision.",
  },
  {
    icon: Brain,
    title: "CNN Classification",
    description:
      "A trained CNN classifies the normalized landmark coordinates to a specific ASL sign.",
  },
  {
    icon: Wifi,
    title: "API Response",
    description:
      "Flask backend returns the predicted sign and confidence score via POST /predict in under 50ms.",
  },
];

const protoSteps = [
  {
    icon: Video,
    title: "Webcam Activation",
    desc: "Browser requests camera permission via getUserMedia({ video: true }).",
  },
  {
    icon: Hand,
    title: "Frame Extraction",
    desc: "Frames are captured and encoded as base64 JPEG for API transmission.",
  },
  {
    icon: BarChart3,
    title: "Backend Processing",
    desc: "Flask receives the frame, MediaPipe detects 21 hand landmarks, CNN classifies the gesture.",
  },
  {
    icon: MessageSquare,
    title: "Text Display",
    desc: "Predicted sign and confidence score displayed in real time. Letters accumulate into words.",
  },
  {
    icon: Volume2,
    title: "Voice Output",
    desc: "Optional TTS converts transcribed text to speech using the browser's SpeechSynthesis API.",
  },
];

export function ResearchSection() {
  return (
    <SectionWrapper>
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Research Survey"
            title="State of the Art"
            subtitle="A comprehensive review of existing sign language recognition approaches and their limitations."
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {surveys.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="bg-card border border-border rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-teal/15 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-teal" />
                    </div>
                    <h3 className="font-bold text-foreground">{s.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export function SolutionSection() {
  return (
    <SectionWrapper id="solution">
      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Proposed Solution"
            title="AI-Powered Real-Time Gesture Recognition"
            subtitle="SignBridge combines computer vision with a lightweight CNN for instant, accurate sign recognition."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {solutionSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative bg-background border border-border rounded-2xl p-5"
                >
                  <div className="absolute -top-3 -left-3 w-7 h-7 bg-teal rounded-full flex items-center justify-center text-xs font-extrabold text-white">
                    {i + 1}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Python 3.10",
              "OpenCV 4",
              "MediaPipe 0.10",
              "TensorFlow/Keras CNN",
              "Flask 3",
              "React 19",
              "WebRTC",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-teal/10 border border-teal/30 text-teal text-sm font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export function PrototypeSection() {
  return (
    <SectionWrapper>
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Prototype"
            title="How It Works"
            subtitle="A step-by-step walkthrough from capturing your hand gesture to generating spoken output."
          />
          <div className="relative">
            <div className="hidden lg:block absolute top-9 left-[10%] right-[10%] h-0.5 bg-teal/20 z-0" />
            <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-5 relative z-10">
              {protoSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-3 relative">
                      <Icon className="w-7 h-7 text-teal" />
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-teal rounded-full text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </div>
                    </div>
                    <h3 className="font-bold text-sm text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

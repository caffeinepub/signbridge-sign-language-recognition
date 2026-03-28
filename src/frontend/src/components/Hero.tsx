import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

const DOTS = [
  { x: "30%", y: "25%", d: "0s", id: "d0" },
  { x: "55%", y: "18%", d: "0.2s", id: "d1" },
  { x: "70%", y: "35%", d: "0.4s", id: "d2" },
  { x: "78%", y: "55%", d: "0.1s", id: "d3" },
  { x: "60%", y: "68%", d: "0.3s", id: "d4" },
  { x: "40%", y: "72%", d: "0.5s", id: "d5" },
  { x: "22%", y: "60%", d: "0.2s", id: "d6" },
  { x: "18%", y: "40%", d: "0.4s", id: "d7" },
  { x: "45%", y: "44%", d: "0.6s", id: "d8" },
  { x: "63%", y: "48%", d: "0.3s", id: "d9" },
];

export default function Hero() {
  const scroll = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 bg-background"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 w-full py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-sdg-orange/15 text-sdg-orange border-sdg-orange/30 font-semibold text-xs px-3 py-1">
              Supporting SDG 11
            </Badge>
            <Badge className="bg-teal/10 text-teal border-teal/30 font-semibold text-xs px-3 py-1">
              <Zap className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-tight text-foreground">
            Empowering <span className="text-teal">Communication</span>:
            Real-Time Sign Language Recognition
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg">
            Breaking barriers between deaf and hearing communities using
            AI-powered gesture recognition built with OpenCV, MediaPipe, and
            deep learning CNNs.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              size="lg"
              className="bg-teal hover:bg-teal-light text-white font-bold px-8 gap-2 teal-glow"
              onClick={() => scroll("#demo")}
              data-ocid="hero.primary_button"
            >
              Try Live Demo <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:border-teal hover:text-teal font-semibold"
              onClick={() => scroll("#about")}
              data-ocid="hero.secondary_button"
            >
              Learn More
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 pt-4">
            {[
              { val: "70M+", label: "Sign Language Users" },
              { val: "98%", label: "Detection Accuracy" },
              { val: "<50ms", label: "Response Time" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-teal">{s.val}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-2xl border border-border bg-card overflow-hidden teal-glow">
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-teal rounded-tl-md" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-teal rounded-tr-md" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-teal rounded-bl-md" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-teal rounded-br-md" />
            {DOTS.map((dot) => (
              <div
                key={dot.id}
                className="absolute w-2.5 h-2.5 rounded-full bg-teal"
                style={{
                  left: dot.x,
                  top: dot.y,
                  transform: "translate(-50%,-50%)",
                  animation: `pulse 2s ${dot.d} infinite`,
                  opacity: 0.85,
                }}
              />
            ))}
            <svg
              className="absolute inset-0 w-full h-full"
              style={{ opacity: 0.35 }}
              role="img"
              aria-label="Hand skeleton tracking visualization"
            >
              <title>Hand skeleton tracking visualization</title>
              <line
                x1="30%"
                y1="25%"
                x2="45%"
                y2="44%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="55%"
                y1="18%"
                x2="45%"
                y2="44%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="70%"
                y1="35%"
                x2="63%"
                y2="48%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="45%"
                y1="44%"
                x2="63%"
                y2="48%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="63%"
                y1="48%"
                x2="78%"
                y2="55%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="45%"
                y1="44%"
                x2="40%"
                y2="72%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
              <line
                x1="45%"
                y1="44%"
                x2="22%"
                y2="60%"
                stroke="#23C6C8"
                strokeWidth="1.5"
              />
            </svg>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-teal/90 text-white text-xs font-bold px-3 py-1.5 rounded-full">
              HAND TRACKING ACTIVE
            </div>
          </div>
          <div className="absolute -bottom-4 right-0 sm:right-4 bg-card border border-border rounded-xl px-4 py-2 shadow-card">
            <div className="text-xs text-muted-foreground">Sign Detected</div>
            <div className="text-xl font-extrabold text-teal">B (96.2%)</div>
          </div>
        </div>
      </div>
    </section>
  );
}

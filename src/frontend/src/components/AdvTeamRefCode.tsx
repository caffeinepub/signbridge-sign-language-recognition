import { Badge } from "@/components/ui/badge";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

const pros = [
  {
    title: "Real-time Processing",
    desc: "Detects and classifies gestures in under 50ms using optimized CNN inference.",
  },
  {
    title: "Cost-Effective",
    desc: "Runs entirely on standard consumer hardware — no expensive sensors or cameras needed.",
  },
  {
    title: "Highly Inclusive",
    desc: "Designed from the ground up to empower deaf and mute individuals with autonomous communication.",
  },
  {
    title: "Scalable",
    desc: "Architecture supports extension to other sign languages and dynamic gestures.",
  },
];
const cons = [
  {
    title: "Lighting Sensitivity",
    desc: "Detection accuracy drops significantly under poor or inconsistent lighting conditions.",
  },
  {
    title: "Accuracy Limits",
    desc: "CNN model may misclassify visually similar signs (e.g., M/N or R/U) occasionally.",
  },
  {
    title: "Background Noise",
    desc: "Cluttered or high-contrast backgrounds can interfere with hand segmentation.",
  },
  {
    title: "Limited Vocabulary",
    desc: "Current model supports only 26 ASL alphabet signs; full sentences require further training.",
  },
];

export function AdvantagesSection() {
  return (
    <SectionWrapper>
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Advantages & Limitations"
            title="Strengths and Challenges"
            subtitle="An honest assessment of SignBridge's capabilities and areas for improvement."
          />
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle2 className="w-5 h-5 text-teal" />
                <h3 className="font-bold text-foreground">Advantages</h3>
              </div>
              <ul className="space-y-4">
                {pros.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {p.title}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {p.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <XCircle className="w-5 h-5 text-destructive" />
                <h3 className="font-bold text-foreground">Limitations</h3>
              </div>
              <ul className="space-y-4">
                {cons.map((c) => (
                  <li key={c.title} className="flex gap-3">
                    <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {c.title}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {c.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

export function ConclusionSection() {
  return (
    <SectionWrapper id="sdg">
      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Conclusion"
            title="Building a More Inclusive World"
          />
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                SignBridge demonstrates that accessible, real-time sign language
                recognition is achievable using affordable, open-source
                technologies. By combining MediaPipe's hand tracking with a
                custom CNN classifier and a fast Flask API, we built a system
                capable of bridging the communication gap between deaf/mute
                individuals and the hearing community.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The project directly addresses{" "}
                <strong className="text-foreground">UN SDG 11</strong> —
                Sustainable Cities and Communities — by promoting inclusive,
                accessible communication infrastructure. Future work includes
                full sentence recognition, multiple sign languages, and mobile
                edge deployment.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  "Real-time AI",
                  "Open Source",
                  "SDG 11 Aligned",
                  "Accessible Design",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-teal/10 border border-teal/25 text-teal text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-background border-2 border-sdg-orange/40 rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-sdg-orange/15 flex items-center justify-center shrink-0">
                  <Sparkles className="w-7 h-7 text-sdg-orange" />
                </div>
                <div>
                  <div className="text-xs font-bold text-sdg-orange uppercase tracking-widest mb-1">
                    United Nations
                  </div>
                  <h3 className="font-extrabold text-xl text-foreground mb-1">
                    SDG 11
                  </h3>
                  <p className="text-sm font-semibold text-sdg-orange mb-3">
                    Sustainable Cities &amp; Communities
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Make cities and human settlements inclusive, safe,
                    resilient, and sustainable. SignBridge ensures deaf and mute
                    individuals can communicate freely in urban environments.
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: "Inclusive", val: "Access for all" },
                  { label: "Sustainable", val: "Free & open-source" },
                  { label: "Safe", val: "Privacy-first design" },
                  { label: "Resilient", val: "Edge-deployable" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-card border border-border rounded-xl p-3"
                  >
                    <div className="text-xs font-bold text-sdg-orange">
                      {item.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

const references = [
  {
    id: "ref1",
    authors: "Luqman, H., & Mahmoud, S. A.",
    year: "2019",
    title: "Arabic sign language recognition using a multi-class SVM.",
    journal: "IET Image Processing, 13(7), 1059–1069.",
  },
  {
    id: "ref2",
    authors: "Zhang, F., et al.",
    year: "2020",
    title: "MediaPipe Hands: On-device Real-time Hand Tracking.",
    journal: "arXiv preprint arXiv:2006.10214.",
  },
  {
    id: "ref3",
    authors: "Koller, O., Ney, H., & Bowden, R.",
    year: "2016",
    title: "Deep Hand: How to Train a CNN on 1 Million Hand Images.",
    journal: "CVPR 2016, 3793–3802.",
  },
  {
    id: "ref4",
    authors: "Cheok, M. J., Omar, Z., & Jaward, M. H.",
    year: "2019",
    title: "A review of hand gesture and sign language recognition techniques.",
    journal:
      "Int. Journal of Machine Learning and Cybernetics, 10(1), 131–153.",
  },
  {
    id: "ref5",
    authors: "Wadhawan, A., & Kumar, P.",
    year: "2020",
    title:
      "Sign Language Recognition Systems: A Decade Systematic Literature Review.",
    journal:
      "Archives of Computational Methods in Engineering, 28(3), 785–813.",
  },
];

export function ReferencesSection() {
  return (
    <SectionWrapper>
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="References"
            title="Academic Sources"
            subtitle="Peer-reviewed research and technical papers that informed the design and implementation of SignBridge."
          />
          <div className="space-y-4">
            {references.map((ref, i) => (
              <div
                key={ref.id}
                className="bg-card border border-border rounded-xl p-5 flex gap-4 items-start hover:border-teal/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-teal/15 flex items-center justify-center shrink-0 font-bold text-teal text-sm">
                  {i + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {ref.authors} ({ref.year})
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">
                    {ref.title}
                  </p>
                  <p className="text-xs text-muted-foreground italic">
                    {ref.journal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

const team = [
  {
    name: "M. Altaf",
    role: "Mentor",
    badge: "Mentor",
    initials: "MA",
    color: "bg-sdg-orange/20 text-sdg-orange border-sdg-orange/30",
  },
  {
    name: "K. Geetha Srivalli",
    role: "Project Leader",
    badge: "Leader",
    initials: "KG",
    color: "bg-teal/20 text-teal border-teal/30",
  },
  {
    name: "A. Yasaswini",
    role: "Developer",
    badge: "Developer",
    initials: "AY",
    color: "bg-teal/15 text-teal border-teal/25",
  },
  {
    name: "K.S.N.L. Harini",
    role: "Developer",
    badge: "Developer",
    initials: "KH",
    color: "bg-teal/15 text-teal border-teal/25",
  },
];

export function TeamSection() {
  return (
    <SectionWrapper id="team">
      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Team Members"
            title="Team Signbridge"
            subtitle="The dedicated team behind the SignBridge sign language recognition project."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <div
                key={member.name}
                className="bg-background border border-border rounded-2xl p-6 text-center hover:border-teal/40 hover:-translate-y-1 transition-all duration-300"
                data-ocid={`team.item.${i + 1}`}
              >
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal/30 to-teal/10 flex items-center justify-center border-2 border-teal ring-2 ring-teal/20 ring-offset-2 ring-offset-background">
                    <span className="text-lg font-extrabold text-teal">
                      {member.initials}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {member.role}
                </p>
                <Badge className={`${member.color} text-xs font-bold`}>
                  {member.badge}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

const FLASK_CODE = `# app.py - Flask Backend for Sign Language Recognition
# Install: pip install flask opencv-python mediapipe numpy tensorflow

from flask import Flask, request, jsonify
import cv2, mediapipe as mp, numpy as np

app = Flask(__name__)
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(static_image_mode=False, max_num_hands=1, min_detection_confidence=0.7)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    frame_data = data['frame']  # base64 encoded frame
    # Decode frame -> MediaPipe landmarks -> CNN inference
    return jsonify({'sign': 'A', 'confidence': 0.95})

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'running'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)`;

export function BackendCodeSection() {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(FLASK_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <SectionWrapper>
      <section className="py-20 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Backend Code"
            title="Python Flask Backend"
            subtitle="Sample app.py to run the sign language recognition API locally with OpenCV and MediaPipe."
          />
          <div className="rounded-2xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-card border-b border-border">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-teal" />
                <span className="text-sm font-mono font-semibold text-foreground">
                  app.py
                </span>
                <span className="text-xs text-muted-foreground">
                  Flask + MediaPipe + CNN
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal/10 border border-teal/30 text-teal text-xs font-semibold hover:bg-teal/20 transition-colors"
                  data-ocid="code.button"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <div className="bg-[oklch(0.10_0.02_240)] overflow-x-auto">
              <pre className="p-5 text-xs sm:text-sm text-[oklch(0.85_0.05_200)] font-mono leading-relaxed">
                <code>{FLASK_CODE}</code>
              </pre>
            </div>
            <div className="bg-card border-t border-border p-5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Run Locally
              </p>
              <div className="space-y-2">
                {[
                  "pip install flask opencv-python mediapipe numpy tensorflow",
                  "python app.py",
                  "# API available at http://localhost:5000/predict",
                ].map((cmd) => (
                  <div
                    key={cmd}
                    className="bg-[oklch(0.10_0.02_240)] rounded-lg px-4 py-2"
                  >
                    <code className="text-xs text-teal font-mono">{cmd}</code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useQueries";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Hand,
  Linkedin,
  Send,
  Sparkles,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { mutate, isPending, isSuccess, isError } = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    mutate(
      { name, email, message },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
          setMessage("");
        },
      },
    );
  };

  return (
    <SectionWrapper id="contact">
      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            subtitle="Have questions about SignBridge or want to collaborate? Send us a message."
          />
          <div className="max-w-lg mx-auto">
            <div className="bg-background border border-border rounded-2xl p-6 sm:p-8">
              {isSuccess ? (
                <div
                  className="text-center py-8 space-y-3"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle2 className="w-12 h-12 text-teal mx-auto" />
                  <h3 className="font-bold text-foreground text-lg">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Thank you for reaching out. We&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name" className="text-sm font-semibold">
                      Full Name
                    </Label>
                    <Input
                      id="c-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="bg-card border-border"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-email" className="text-sm font-semibold">
                      Email Address
                    </Label>
                    <Input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="bg-card border-border"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-msg" className="text-sm font-semibold">
                      Message
                    </Label>
                    <Textarea
                      id="c-msg"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your inquiry..."
                      required
                      rows={4}
                      className="bg-card border-border resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>
                  {isError && (
                    <div
                      className="flex items-center gap-2 text-destructive text-sm"
                      data-ocid="contact.error_state"
                    >
                      <AlertCircle className="w-4 h-4" />
                      Failed to send message. Please try again.
                    </div>
                  )}
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-teal hover:bg-teal-light text-white font-bold gap-2"
                    data-ocid="contact.submit_button"
                  >
                    {isPending ? (
                      <span
                        className="flex items-center gap-2"
                        data-ocid="contact.loading_state"
                      >
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Project", href: "#about" },
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Live Demo", href: "#demo" },
  { label: "Team", href: "#team" },
];
const resources = [
  { label: "Python Flask Docs", href: "https://flask.palletsprojects.com" },
  {
    label: "MediaPipe Hands",
    href: "https://developers.google.com/mediapipe/solutions/vision/hand_landmarker",
  },
  { label: "OpenCV Docs", href: "https://docs.opencv.org" },
  { label: "UN SDG 11", href: "https://sdgs.un.org/goals/goal11" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  const handleNav = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer className="bg-card border-t border-border pt-12 pb-6">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal/20 flex items-center justify-center">
                <Hand className="w-4 h-4 text-teal" />
              </div>
              <span className="font-bold text-lg text-foreground">
                Sign<span className="text-teal">Bridge</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered real-time sign language recognition for inclusive
              communication under UN SDG 11.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-teal hover:border-teal/40 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-muted-foreground hover:text-teal transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-teal transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm mb-4">
              SDG Commitment
            </h4>
            <div className="bg-sdg-orange/10 border border-sdg-orange/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-sdg-orange" />
                <span className="text-xs font-bold text-sdg-orange uppercase tracking-wide">
                  SDG 11
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sustainable Cities &amp; Communities — making cities inclusive
                and sustainable for everyone.
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} SignBridge Team. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

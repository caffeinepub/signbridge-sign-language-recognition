import { Button } from "@/components/ui/button";
import { Hand, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Demo", href: "#demo" },
  { label: "Team", href: "#team" },
  { label: "SDG 11", href: "#sdg" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  darkMode: boolean;
  toggleDark: () => void;
}

export default function Navbar({ darkMode, toggleDark }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-card"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav("#home")}
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-lg bg-teal/20 flex items-center justify-center group-hover:bg-teal/30 transition-colors">
            <Hand className="w-4 h-4 text-teal" />
          </div>
          <span className="font-bold text-lg text-foreground">
            Sign<span className="text-teal">Bridge</span>
          </span>
        </button>
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                type="button"
                onClick={() => handleNav(link.href)}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-teal transition-colors rounded-md hover:bg-teal/10"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDark}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:border-teal/50 hover:bg-teal/10 transition-all"
            data-ocid="nav.toggle"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-sdg-orange" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-teal" />
            )}
            <span className="hidden sm:block text-xs text-muted-foreground">
              {darkMode ? "Light" : "Dark"}
            </span>
          </button>
          <Button
            size="sm"
            className="hidden sm:flex bg-teal text-white hover:bg-teal-light font-semibold"
            onClick={() => handleNav("#contact")}
            data-ocid="nav.primary_button"
          >
            Contact
          </Button>
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="lg:hidden bg-card border-b border-border px-4 pb-4">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => handleNav(link.href)}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-muted-foreground hover:text-teal hover:bg-teal/10 rounded-md transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

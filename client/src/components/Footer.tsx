import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Linkedin, Twitter, Mail, ArrowRight } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Our Team" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:leanin@manipal.edu", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-xl font-bold tracking-tight">
                <span className="text-primary">Lean In</span>{" "}
                <span className="text-foreground">MIT Manipal</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              Empowering women to achieve their ambitions through peer support,
              mentorship, and skill-building circles.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-muted-foreground transition-colors inline-block"
                      data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-lg">Stay Connected</h3>
            <p className="text-muted-foreground text-sm">
              Subscribe to our newsletter for updates on events and initiatives.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="rounded-full"
                data-testid="input-newsletter-email"
              />
              <Button
                size="icon"
                className="rounded-full shrink-0"
                data-testid="button-newsletter-submit"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-full bg-muted text-muted-foreground transition-colors hover-elevate"
                  aria-label={social.label}
                  data-testid={`social-link-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © {new Date().getFullYear()} Lean In MIT Manipal. All rights reserved.
          </p>
          <p>
            Part of the global{" "}
            <a
              href="https://leanin.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium"
            >
              Lean In
            </a>{" "}
            community
          </p>
        </div>
      </div>
    </footer>
  );
}

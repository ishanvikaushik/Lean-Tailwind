import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEO } from "@/components/SEO";
import {
  Mail,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  Clock,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "leanin@manipal.edu",
    href: "mailto:leanin@manipal.edu",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@leanin_mitmanipal",
    href: "https://instagram.com/leanin_mitmanipal",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Lean In MIT Manipal",
    href: "https://linkedin.com/company/leanin-mitmanipal",
  },
  {
    icon: Twitter,
    label: "Twitter",
    value: "@LeanInMITM",
    href: "https://twitter.com/LeanInMITM",
  },
];

const faqs = [
  {
    question: "Who can join Lean In MIT Manipal?",
    answer:
      "Lean In MIT Manipal is open to all students at MIT Manipal who are passionate about women's empowerment and leadership development. While our focus is on empowering women, we welcome allies of all genders to participate in our events and initiatives.",
  },
  {
    question: "How do I join a Circle?",
    answer:
      "To join a Circle, fill out our membership form and indicate your areas of interest. We'll match you with a Circle that aligns with your goals and schedule. New Circles are formed at the beginning of each semester.",
  },
  {
    question: "What is the time commitment?",
    answer:
      "Circle meetings typically happen once a week for 1-2 hours. Beyond that, you can choose to participate in events and workshops based on your availability. We understand student schedules and keep our commitments flexible.",
  },
  {
    question: "Are there any membership fees?",
    answer:
      "No, membership in Lean In MIT Manipal is completely free. We are a student-run organization supported by the college and our partners.",
  },
  {
    question: "How can I get involved beyond being a member?",
    answer:
      "We're always looking for enthusiastic members to take on leadership roles, help organize events, manage our social media, or contribute to our tech initiatives. Reach out to express your interest in joining the core team!",
  },
];

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact & Join"
        description="Join Lean In MIT Manipal! Fill out our membership form or connect with us on social media to become part of our empowering community."
        keywords="Lean In contact, join, membership, MIT Manipal, social media, connect"
      />
      <div className="flex flex-col min-h-screen pt-20">
        <section className="py-16 md:py-24" data-testid="section-contact-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Join the <span className="text-primary">Movement</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to lean in? Fill out our form to become a member or reach out to
              us with any questions.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <Card className="border-border overflow-hidden h-full">
                <CardContent className="p-0 h-full">
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full bg-muted flex items-center justify-center p-8">
                    <div className="text-center space-y-6">
                      <Sparkles className="w-16 h-16 text-primary mx-auto" />
                      <div className="space-y-2">
                        <h3 className="text-2xl font-semibold">
                          Membership Form
                        </h3>
                        <p className="text-muted-foreground max-w-sm mx-auto">
                          Click the button below to fill out our Google Form and
                          become a member of Lean In MIT Manipal.
                        </p>
                      </div>
                      <Button
                        size="lg"
                        className="rounded-full px-8"
                        onClick={() =>
                          window.open(
                            "https://forms.gle/example",
                            "_blank"
                          )
                        }
                        data-testid="button-open-form"
                      >
                        Open Membership Form
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="border-border bg-primary text-primary-foreground h-full">
                <CardContent className="p-8 space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
                    <ul className="space-y-5">
                      {contactInfo.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 opacity-90 hover:opacity-100 transition-opacity"
                            data-testid={`contact-${item.label.toLowerCase()}`}
                          >
                            <item.icon className="w-5 h-5" />
                            <div>
                              <p className="text-sm opacity-75">{item.label}</p>
                              <p className="font-medium">{item.value}</p>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-primary-foreground/20">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 mt-0.5" />
                      <div>
                        <p className="text-sm opacity-75">Location</p>
                        <p className="font-medium">
                          MIT Manipal, Karnataka, India
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-primary-foreground/20">
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 mt-0.5" />
                      <div>
                        <p className="text-sm opacity-75">Office Hours</p>
                        <p className="font-medium">Mon - Fri: 10am - 5pm</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card" data-testid="section-faq">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Have questions? We've got answers.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-border rounded-lg px-6 bg-background"
                data-testid={`faq-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      </div>
    </>
  );
}

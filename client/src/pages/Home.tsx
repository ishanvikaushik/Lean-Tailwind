import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Calendar, ArrowRight, Sparkles, Heart, Target } from "lucide-react";

const whatWeDo = [
  {
    icon: Users,
    title: "Circles",
    description:
      "Small peer groups that meet regularly to support each other in achieving professional and personal goals.",
  },
  {
    icon: BookOpen,
    title: "Workshops",
    description:
      "Skill-building sessions on leadership, negotiation, communication, and career development.",
  },
  {
    icon: Calendar,
    title: "Events",
    description:
      "Networking events, speaker sessions, and community gatherings to inspire and connect women.",
  },
];

const stats = [
  { value: "500+", label: "Members" },
  { value: "50+", label: "Events Hosted" },
  { value: "15+", label: "Active Circles" },
  { value: "4", label: "Years Strong" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative min-h-screen flex items-center pt-20" data-testid="section-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-40 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Empowering Women Since 2020</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Together, We </span>
                <span className="text-primary">Lean In</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Join a community of ambitious women at MIT Manipal dedicated to
                supporting each other in achieving their goals through mentorship,
                peer support, and skill-building.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="rounded-full px-8 font-semibold"
                    data-testid="button-hero-join"
                  >
                    Join a Circle
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full px-8 font-semibold"
                    data-testid="button-hero-learn"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent p-1">
                <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center overflow-hidden">
                  <div className="text-center p-12 space-y-6">
                    <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                      <Heart className="w-12 h-12 text-primary" />
                    </div>
                    <p className="text-xl font-medium text-foreground">
                      "When women support women, incredible things happen."
                    </p>
                    <p className="text-muted-foreground">— Lean In Community</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" data-testid="section-mission">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We believe in a world where women achieve their ambitions and are equally
            represented in leadership across all sectors. At Lean In MIT Manipal, we
            create a supportive community where women can grow, learn, and succeed
            together.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted/30" data-testid="section-what-we-do">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our initiatives are designed to help women develop leadership skills,
              build meaningful connections, and achieve their goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whatWeDo.map((item) => (
              <Card
                key={item.title}
                className="group border-border bg-card"
                data-testid={`card-${item.title.toLowerCase()}`}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <Target className="w-12 h-12 mx-auto mb-6 opacity-90" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Lean In?
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join our community and be part of a movement that empowers women to
            achieve their ambitions. Together, we can make a difference.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-8 font-semibold bg-white text-primary border-white"
              data-testid="button-cta-join"
            >
              Join Lean In MIT Manipal
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

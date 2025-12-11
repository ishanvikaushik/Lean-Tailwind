import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Lightbulb, Award, BookOpen, Globe } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Supportive Community",
    description:
      "We create a safe space where women can share experiences, challenges, and celebrate successes together.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "We believe in lifelong learning and provide resources for personal and professional development.",
  },
  {
    icon: Users,
    title: "Peer Mentorship",
    description:
      "We connect women with mentors and peers who can guide them on their journey to success.",
  },
  {
    icon: Award,
    title: "Leadership Development",
    description:
      "We equip women with the skills and confidence to take on leadership roles in their fields.",
  },
];

const timeline = [
  {
    year: "2020",
    title: "Chapter Founded",
    description:
      "Lean In MIT Manipal was established by a group of passionate students committed to women's empowerment.",
  },
  {
    year: "2021",
    title: "First Circles Launched",
    description:
      "We launched our first peer support circles, bringing together women from different departments.",
  },
  {
    year: "2022",
    title: "Campus-wide Events",
    description:
      "Hosted our first large-scale leadership conference with over 200 attendees.",
  },
  {
    year: "2023",
    title: "Growing Impact",
    description:
      "Expanded to 15+ active circles and partnered with industry leaders for mentorship programs.",
  },
  {
    year: "2024",
    title: "National Recognition",
    description:
      "Recognized as one of the most active Lean In chapters in India, continuing to grow our impact.",
  },
];

export default function About() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      <section className="py-16 md:py-24" data-testid="section-about-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
                About <span className="text-primary">Lean In</span> MIT Manipal
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lean In MIT Manipal is part of the global Lean In community, inspired
                by Sheryl Sandberg's book and movement. We are a student-run
                organization dedicated to empowering women on campus to achieve their
                ambitions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our chapter brings together students from all disciplines to learn,
                grow, and support each other. Through circles, workshops, and events,
                we create opportunities for women to develop leadership skills, build
                networks, and overcome barriers to success.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-xl font-semibold">Part of a Global Movement</p>
                  <p className="text-muted-foreground mt-2">
                    50,000+ Circles in 184 countries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card" data-testid="section-values">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              These core values guide everything we do and shape our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <Card
                key={value.title}
                className="border-border"
                data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-8 flex gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-timeline">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From a small group of passionate students to a thriving community.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                  data-testid={`timeline-${item.year}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background -translate-x-1.5 md:-translate-x-1.5 mt-1.5" />

                  <div className="flex-1 ml-12 md:ml-0" />

                  <div
                    className={`flex-1 ml-12 md:ml-0 ${
                      index % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30" data-testid="section-global">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Part of the Global Lean In Network
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Founded by Sheryl Sandberg, Lean In helps women achieve their ambitions
              worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border text-center">
              <CardContent className="p-8">
                <BookOpen className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-1">50K+</h3>
                <p className="text-muted-foreground">Circles Worldwide</p>
              </CardContent>
            </Card>
            <Card className="border-border text-center">
              <CardContent className="p-8">
                <Globe className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-1">184</h3>
                <p className="text-muted-foreground">Countries</p>
              </CardContent>
            </Card>
            <Card className="border-border text-center">
              <CardContent className="p-8">
                <Users className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-1">2M+</h3>
                <p className="text-muted-foreground">Members Globally</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

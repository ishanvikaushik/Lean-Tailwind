import { Link } from "wouter";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SEO } from "@/components/SEO";
import { Users, BookOpen, Calendar, ArrowRight, Sparkles, Heart, Target, Clock } from "lucide-react";
import type { Event } from "@shared/schema";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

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
  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const upcomingEvents = events.filter((e) => e.isUpcoming).slice(0, 4);

  return (
    <>
      <SEO
        title="Home"
        description="Join a community of ambitious women at MIT Manipal dedicated to supporting each other through mentorship, peer support, and skill-building."
        keywords="Lean In, MIT Manipal, women empowerment, leadership, circles, community"
      />
      <div className="flex flex-col min-h-screen">
        <section className="relative min-h-screen flex items-center pt-20" data-testid="section-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
          <motion.div
            className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 right-40 w-48 h-48 bg-primary/5 rounded-full blur-2xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              className="space-y-8"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                variants={fadeInUp}
              >
                <Sparkles className="w-4 h-4" />
                <span>Empowering Women Since 2020</span>
              </motion.div>

              <motion.h1
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
                variants={fadeInUp}
              >
                <span className="text-foreground">Together, We </span>
                <span className="text-primary">Lean In</span>
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg"
                variants={fadeInUp}
              >
                Join a community of ambitious women at MIT Manipal dedicated to
                supporting each other in achieving their goals through mentorship,
                peer support, and skill-building.
              </motion.p>

              <motion.div className="flex flex-wrap gap-4" variants={fadeInUp}>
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
              </motion.div>
            </motion.div>

            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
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
            </motion.div>
          </div>
          </div>
      </section>

      <motion.section
        className="py-16 md:py-20 bg-card"
        data-testid="section-stats"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-bold text-primary" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 md:py-28"
        data-testid="section-mission"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We believe in a world where women achieve their ambitions and are equally
            represented in leadership across all sectors. At Lean In MIT Manipal, we
            create a supportive community where women can grow, learn, and succeed
            together.
          </p>
        </div>
      </motion.section>

      <motion.section
        className="py-20 md:py-28 bg-muted/30"
        data-testid="section-what-we-do"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our initiatives are designed to help women develop leadership skills,
              build meaningful connections, and achieve their goals.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {whatWeDo.map((item, index) => (
              <motion.div
                key={item.title}
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card
                  className="group border-border bg-card h-full"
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
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {upcomingEvents.length > 0 && (
        <motion.section
          className="py-20 md:py-28"
          data-testid="section-featured-events"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <motion.div
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                  Featured <span className="text-primary">Events</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Don't miss our upcoming initiatives and gatherings
                </p>
              </div>
              <Link href="/events">
                <Button variant="outline" className="rounded-full" data-testid="button-view-all-events">
                  View All Events
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {upcomingEvents.map((event) => (
                  <CarouselItem key={event.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="border-border h-full" data-testid={`card-featured-event-${event.id}`}>
                      <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <Calendar className="w-10 h-10 text-primary/40" />
                        <div className="absolute top-3 left-3">
                          <Badge variant="default" className="rounded-full">
                            Upcoming
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{event.date}</span>
                        </div>
                        <h3 className="text-lg font-semibold line-clamp-2">{event.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {event.description}
                        </p>
                        <div className="pt-2">
                          <Badge variant="outline" className="rounded-full text-xs">
                            {event.category}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-4" data-testid="button-carousel-prev" />
              <CarouselNext className="hidden md:flex -right-4" data-testid="button-carousel-next" />
            </Carousel>
          </div>
        </motion.section>
      )}

      <motion.section
        className="py-20 md:py-28 bg-primary text-primary-foreground"
        data-testid="section-cta"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Target className="w-12 h-12 mx-auto mb-6 opacity-90" />
          </motion.div>
          <motion.h2
            className="font-serif text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ready to Lean In?
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Join our community and be part of a movement that empowers women to
            achieve their ambitions. Together, we can make a difference.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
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
          </motion.div>
        </div>
      </motion.section>
      </div>
    </>
  );
}

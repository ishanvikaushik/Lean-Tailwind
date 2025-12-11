import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { SEO } from "@/components/SEO";
import { Calendar, Clock, ArrowRight, Sparkles, Images, X } from "lucide-react";
import type { Event } from "@shared/schema";

type FilterType = "all" | "upcoming" | "past";

const galleryImages = [
  {
    id: 1,
    title: "Leadership Summit 2024",
    description: "Annual leadership conference with industry experts",
  },
  {
    id: 2,
    title: "Circle Meetup",
    description: "Weekly circle meeting discussions",
  },
  {
    id: 3,
    title: "Workshop: Public Speaking",
    description: "Interactive session on confident communication",
  },
  {
    id: 4,
    title: "Networking Event",
    description: "Professional networking with alumni",
  },
  {
    id: 5,
    title: "International Women's Day",
    description: "Celebrating women's achievements",
  },
  {
    id: 6,
    title: "Mentorship Program Launch",
    description: "Pairing students with industry mentors",
  },
];

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function Events() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const filteredEvents = events.filter((event) => {
    if (filter === "upcoming") return event.isUpcoming;
    if (filter === "past") return !event.isUpcoming;
    return true;
  });

  const filterButtons: { value: FilterType; label: string }[] = [
    { value: "all", label: "All Events" },
    { value: "upcoming", label: "Upcoming" },
    { value: "past", label: "Past" },
  ];

  return (
    <>
      <SEO
        title="Events & Circles"
        description="Join Lean In MIT Manipal's workshops, networking events, and circle meetings. Connect with inspiring women and develop your leadership skills."
        keywords="Lean In events, workshops, circles, networking, MIT Manipal, women leadership"
      />
      <div className="flex flex-col min-h-screen pt-20">
        <motion.section
          className="py-16 md:py-24"
          data-testid="section-events-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Events & <span className="text-primary">Circles</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join our workshops, networking events, and circle meetings to connect
              with inspiring women and develop your skills.
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {filterButtons.map((btn) => (
              <Button
                key={btn.value}
                variant={filter === btn.value ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setFilter(btn.value)}
                data-testid={`button-filter-${btn.value}`}
              >
                {btn.label}
              </Button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="border-border overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-6 space-y-3">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            ) : filteredEvents.length === 0 ? (
              <motion.div
                key="empty"
                className="text-center py-16"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No events found</h3>
                <p className="text-muted-foreground">
                  {filter === "upcoming"
                    ? "Check back soon for upcoming events!"
                    : filter === "past"
                    ? "No past events to show."
                    : "Events will be added soon."}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={filter}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="initial"
                animate="animate"
                variants={staggerContainer}
              >
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    variants={{
                      initial: { opacity: 0, y: 30 },
                      animate: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <EventCard event={event} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-muted/30"
        data-testid="section-gallery"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Images className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Event <span className="text-primary">Highlights</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Glimpses from our past events and gatherings
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={{
                  initial: { opacity: 0, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(image.id)}
                data-testid={`gallery-item-${image.id}`}
              >
                <div
                  className={`bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 ${
                    index === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square"
                  } flex items-center justify-center`}
                >
                  <Calendar className="w-12 h-12 text-primary/40" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-sm md:text-base">
                    {image.title}
                  </h3>
                  <p className="text-white/80 text-xs md:text-sm mt-1 line-clamp-2">
                    {image.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Gallery Image</DialogTitle>
          {selectedImage && (
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 flex items-center justify-center">
                <Calendar className="w-24 h-24 text-primary/40" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white font-semibold text-xl">
                  {galleryImages.find((i) => i.id === selectedImage)?.title}
                </h3>
                <p className="text-white/80 mt-1">
                  {galleryImages.find((i) => i.id === selectedImage)?.description}
                </p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
                onClick={() => setSelectedImage(null)}
                data-testid="button-close-gallery"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <motion.section
        className="py-16 md:py-24 bg-card"
        data-testid="section-circles"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                What are <span className="text-primary">Circles</span>?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lean In Circles are small peer groups that meet regularly to learn and
                grow together. Each circle focuses on specific topics like leadership,
                career development, or work-life balance.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">1</span>
                  </div>
                  <span className="text-muted-foreground">
                    8-12 members meet regularly for peer support
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">2</span>
                  </div>
                  <span className="text-muted-foreground">
                    Guided discussions using Lean In Education materials
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">3</span>
                  </div>
                  <span className="text-muted-foreground">
                    Build lasting connections and accountability partnerships
                  </span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-primary">15+</p>
                  <p className="text-muted-foreground text-sm mt-1">Active Circles</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-primary">100+</p>
                  <p className="text-muted-foreground text-sm mt-1">Circle Members</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-primary">Weekly</p>
                  <p className="text-muted-foreground text-sm mt-1">Meetings</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-primary">5+</p>
                  <p className="text-muted-foreground text-sm mt-1">Topics Covered</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-primary text-primary-foreground"
        data-testid="section-join-circle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <motion.h2
            className="font-serif text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Join a Circle Today
          </motion.h2>
          <motion.p
            className="text-lg opacity-90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Connect with like-minded women, develop new skills, and be part of a
            supportive community that helps you achieve your goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-8 font-semibold bg-white text-primary border-white"
              data-testid="button-join-circle"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </motion.section>
      </div>
    </>
  );
}

function EventCard({ event }: { event: Event }) {
  return (
    <Card
      className={`border-border overflow-hidden group h-full ${
        !event.isUpcoming ? "opacity-75" : ""
      }`}
      data-testid={`card-event-${event.id}`}
    >
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
        <Calendar className="w-12 h-12 text-primary/40" />
        <div className="absolute top-4 left-4">
          <Badge
            variant={event.isUpcoming ? "default" : "secondary"}
            className="rounded-full"
          >
            {event.isUpcoming ? "Upcoming" : "Past Event"}
          </Badge>
        </div>
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{event.date}</span>
        </div>
        <h3 className="text-xl font-semibold line-clamp-2">{event.title}</h3>
        <p className="text-muted-foreground line-clamp-2">{event.description}</p>
        <div className="flex items-center justify-between pt-2">
          <Badge variant="outline" className="rounded-full">
            {event.category}
          </Badge>
          {event.isUpcoming && (
            <Button variant="ghost" size="sm" className="text-primary" data-testid={`button-event-learn-more-${event.id}`}>
              Learn More
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

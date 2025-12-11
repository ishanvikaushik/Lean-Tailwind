import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react";
import type { Event } from "@shared/schema";

type FilterType = "all" | "upcoming" | "past";

export default function Events() {
  const [filter, setFilter] = useState<FilterType>("all");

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
    <div className="flex flex-col min-h-screen pt-20">
      <section className="py-16 md:py-24" data-testid="section-events-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Events & <span className="text-primary">Circles</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join our workshops, networking events, and circle meetings to connect
              with inspiring women and develop your skills.
            </p>
          </div>

          <div className="flex justify-center gap-2 mb-12">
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
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-16">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events found</h3>
              <p className="text-muted-foreground">
                {filter === "upcoming"
                  ? "Check back soon for upcoming events!"
                  : filter === "past"
                  ? "No past events to show."
                  : "Events will be added soon."}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card" data-testid="section-circles">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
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
            </div>

            <div className="grid grid-cols-2 gap-4">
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
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground" data-testid="section-join-circle">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Join a Circle Today
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Connect with like-minded women, develop new skills, and be part of a
            supportive community that helps you achieve your goals.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="rounded-full px-8 font-semibold bg-white text-primary border-white"
            data-testid="button-join-circle"
          >
            Get Started
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}

function EventCard({ event }: { event: Event }) {
  return (
    <Card
      className={`border-border overflow-hidden group ${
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

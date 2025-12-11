import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { SEO } from "@/components/SEO";
import { Linkedin, User } from "lucide-react";
import type { TeamMember } from "@shared/schema";

const categories = [
  { key: "leadership", label: "Leadership" },
  { key: "tech", label: "Tech Team" },
  { key: "events", label: "Events Team" },
  { key: "marketing", label: "Marketing Team" },
];

export default function Team() {
  const { data: teamMembers = [], isLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  const facultyAdvisor = teamMembers.find((m) => m.isFacultyAdvisor);
  const boardMembers = teamMembers.filter((m) => !m.isFacultyAdvisor);

  const getMembersByCategory = (category: string) =>
    boardMembers.filter((m) => m.category === category);

  return (
    <>
      <SEO
        title="Our Team"
        description="Meet the passionate individuals driving Lean In MIT Manipal's mission to empower women through leadership and mentorship."
        keywords="Lean In team, MIT Manipal, leadership team, board members, faculty advisor"
      />
      <div className="flex flex-col min-h-screen pt-20">
        <section className="py-16 md:py-24" data-testid="section-team-hero">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Meet Our <span className="text-primary">Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals driving our mission to empower women at MIT
              Manipal.
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-16">
              <Card className="border-border max-w-2xl mx-auto">
                <CardContent className="p-8 flex flex-col md:flex-row gap-6 items-center">
                  <Skeleton className="w-32 h-32 rounded-full" />
                  <div className="space-y-3 flex-1 text-center md:text-left">
                    <Skeleton className="h-6 w-48 mx-auto md:mx-0" />
                    <Skeleton className="h-4 w-32 mx-auto md:mx-0" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="text-center space-y-3">
                    <Skeleton className="w-24 h-24 rounded-full mx-auto" />
                    <Skeleton className="h-5 w-24 mx-auto" />
                    <Skeleton className="h-4 w-20 mx-auto" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {facultyAdvisor && (
                <div className="mb-20" data-testid="section-faculty-advisor">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-8">
                    Faculty Advisor
                  </h2>
                  <Card className="border-border max-w-2xl mx-auto">
                    <CardContent className="p-8 flex flex-col md:flex-row gap-6 items-center">
                      <Avatar className="w-32 h-32">
                        <AvatarFallback className="bg-primary/10 text-primary text-3xl">
                          {facultyAdvisor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-3 flex-1 text-center md:text-left">
                        <h3 className="text-2xl font-semibold">
                          {facultyAdvisor.name}
                        </h3>
                        <p className="text-primary font-medium">
                          {facultyAdvisor.role}
                        </p>
                        {facultyAdvisor.bio && (
                          <p className="text-muted-foreground leading-relaxed">
                            {facultyAdvisor.bio}
                          </p>
                        )}
                        {facultyAdvisor.linkedinUrl && (
                          <a
                            href={facultyAdvisor.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary"
                          >
                            <Linkedin className="w-5 h-5" />
                            <span>Connect on LinkedIn</span>
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              <div className="space-y-16">
                {categories.map((category) => {
                  const members = getMembersByCategory(category.key);
                  if (members.length === 0) return null;

                  return (
                    <div
                      key={category.key}
                      data-testid={`section-team-${category.key}`}
                    >
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-8">
                        {category.label}
                      </h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {members.map((member) => (
                          <TeamMemberCard key={member.id} member={member} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card" data-testid="section-join-team">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Want to Join Our Team?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're always looking for passionate individuals to help us drive our
            mission. If you're interested in making a difference, reach out to us!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-8 py-3 font-semibold"
            data-testid="button-join-team"
          >
            Get in Touch
          </a>
        </div>
      </section>
      </div>
    </>
  );
}

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div
      className="group text-center space-y-4"
      data-testid={`card-member-${member.id}`}
    >
      <div className="relative mx-auto w-fit">
        <Avatar className="w-24 h-24 md:w-28 md:h-28 ring-4 ring-background">
          <AvatarFallback className="bg-primary/10 text-primary text-xl md:text-2xl">
            {member.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        {member.linkedinUrl && (
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={`${member.name}'s LinkedIn`}
          >
            <Linkedin className="w-4 h-4" />
          </a>
        )}
      </div>
      <div>
        <h3 className="font-semibold text-lg">{member.name}</h3>
        <p className="text-primary text-sm font-medium">{member.role}</p>
      </div>
    </div>
  );
}

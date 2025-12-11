import { type User, type InsertUser, type TeamMember, type InsertTeamMember, type Event, type InsertEvent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getTeamMembers(): Promise<TeamMember[]>;
  getTeamMember(id: string): Promise<TeamMember | undefined>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
  getEvents(): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private teamMembers: Map<string, TeamMember>;
  private events: Map<string, Event>;

  constructor() {
    this.users = new Map();
    this.teamMembers = new Map();
    this.events = new Map();
    this.seedData();
  }

  private seedData() {
    const teamData: InsertTeamMember[] = [
      {
        name: "Dr. Priya Sharma",
        role: "Faculty Advisor",
        category: "advisor",
        bio: "Dr. Priya Sharma is an Associate Professor in the Department of Computer Science at MIT Manipal. With over 15 years of experience in academia and industry, she is passionate about mentoring young women in STEM fields.",
        linkedinUrl: "https://linkedin.com/in/priyasharma",
        isFacultyAdvisor: true,
        order: 0,
      },
      {
        name: "Ananya Verma",
        role: "President",
        category: "leadership",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/ananyaverma",
        isFacultyAdvisor: false,
        order: 1,
      },
      {
        name: "Ishita Reddy",
        role: "Vice President",
        category: "leadership",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/ishitareddy",
        isFacultyAdvisor: false,
        order: 2,
      },
      {
        name: "Kavya Nair",
        role: "General Secretary",
        category: "leadership",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/kavyanair",
        isFacultyAdvisor: false,
        order: 3,
      },
      {
        name: "Sneha Patel",
        role: "Treasurer",
        category: "leadership",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/snehapatel",
        isFacultyAdvisor: false,
        order: 4,
      },
      {
        name: "Ishanvi Kumar",
        role: "Tech Lead",
        category: "tech",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/ishanvikumar",
        isFacultyAdvisor: false,
        order: 5,
      },
      {
        name: "Riya Gupta",
        role: "Web Developer",
        category: "tech",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/riyagupta",
        isFacultyAdvisor: false,
        order: 6,
      },
      {
        name: "Meera Singh",
        role: "Events Head",
        category: "events",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/meerasingh",
        isFacultyAdvisor: false,
        order: 7,
      },
      {
        name: "Pooja Krishnan",
        role: "Events Coordinator",
        category: "events",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/poojakrishnan",
        isFacultyAdvisor: false,
        order: 8,
      },
      {
        name: "Divya Menon",
        role: "Marketing Head",
        category: "marketing",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/divyamenon",
        isFacultyAdvisor: false,
        order: 9,
      },
      {
        name: "Aisha Khan",
        role: "Content Creator",
        category: "marketing",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/aishakhan",
        isFacultyAdvisor: false,
        order: 10,
      },
      {
        name: "Tanvi Desai",
        role: "Social Media Manager",
        category: "marketing",
        bio: null,
        linkedinUrl: "https://linkedin.com/in/tanvidesai",
        isFacultyAdvisor: false,
        order: 11,
      },
    ];

    const eventsData: InsertEvent[] = [
      {
        title: "Women in Tech Summit 2024",
        description: "Join us for an inspiring day of talks, workshops, and networking with leading women in technology. Learn from industry experts and connect with peers.",
        date: "December 15, 2024",
        category: "Conference",
        isUpcoming: true,
      },
      {
        title: "Leadership Workshop: Negotiation Skills",
        description: "A hands-on workshop on mastering negotiation techniques for career advancement. Learn strategies that have helped women leaders succeed.",
        date: "December 20, 2024",
        category: "Workshop",
        isUpcoming: true,
      },
      {
        title: "Circle Kickoff: Spring 2025",
        description: "New year, new circles! Join us to learn about our circle programs and find your perfect peer group for the upcoming semester.",
        date: "January 10, 2025",
        category: "Circle",
        isUpcoming: true,
      },
      {
        title: "International Women's Day Celebration",
        description: "Celebrating women's achievements with a panel discussion featuring accomplished women from various fields.",
        date: "March 8, 2024",
        category: "Event",
        isUpcoming: false,
      },
      {
        title: "Resume Building Workshop",
        description: "Interactive session on crafting compelling resumes and LinkedIn profiles that stand out to recruiters.",
        date: "February 15, 2024",
        category: "Workshop",
        isUpcoming: false,
      },
      {
        title: "Mentorship Program Launch",
        description: "Connecting students with industry mentors for guidance on career paths and professional development.",
        date: "October 5, 2023",
        category: "Program",
        isUpcoming: false,
      },
    ];

    teamData.forEach((member) => {
      const id = randomUUID();
      const fullMember: TeamMember = {
        id,
        name: member.name,
        role: member.role,
        category: member.category,
        bio: member.bio ?? null,
        imageUrl: member.imageUrl ?? null,
        linkedinUrl: member.linkedinUrl ?? null,
        isFacultyAdvisor: member.isFacultyAdvisor ?? false,
        order: member.order ?? 0,
      };
      this.teamMembers.set(id, fullMember);
    });

    eventsData.forEach((event) => {
      const id = randomUUID();
      const fullEvent: Event = {
        id,
        title: event.title,
        description: event.description,
        date: event.date,
        category: event.category,
        imageUrl: event.imageUrl ?? null,
        isUpcoming: event.isUpcoming ?? true,
      };
      this.events.set(id, fullEvent);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTeamMembers(): Promise<TeamMember[]> {
    return Array.from(this.teamMembers.values()).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  async getTeamMember(id: string): Promise<TeamMember | undefined> {
    return this.teamMembers.get(id);
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const id = randomUUID();
    const member: TeamMember = {
      id,
      name: insertMember.name,
      role: insertMember.role,
      category: insertMember.category,
      bio: insertMember.bio ?? null,
      imageUrl: insertMember.imageUrl ?? null,
      linkedinUrl: insertMember.linkedinUrl ?? null,
      isFacultyAdvisor: insertMember.isFacultyAdvisor ?? false,
      order: insertMember.order ?? 0,
    };
    this.teamMembers.set(id, member);
    return member;
  }

  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      id,
      title: insertEvent.title,
      description: insertEvent.description,
      date: insertEvent.date,
      category: insertEvent.category,
      imageUrl: insertEvent.imageUrl ?? null,
      isUpcoming: insertEvent.isUpcoming ?? true,
    };
    this.events.set(id, event);
    return event;
  }
}

export const storage = new MemStorage();

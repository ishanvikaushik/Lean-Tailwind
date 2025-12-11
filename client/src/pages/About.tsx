import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEO } from "@/components/SEO";
import { Heart, Users, Lightbulb, Award, BookOpen, Globe, HelpCircle } from "lucide-react";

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

const faqs = [
  {
    question: "What is Lean In?",
    answer:
      "Lean In is a global community dedicated to helping women achieve their ambitions. Founded by Sheryl Sandberg, it provides resources, education, and peer support through small groups called Circles. Our MIT Manipal chapter is part of this worldwide movement.",
  },
  {
    question: "Who can join Lean In MIT Manipal?",
    answer:
      "All students at MIT Manipal are welcome to join! While our focus is on empowering women, we believe in creating an inclusive environment where everyone can contribute to and benefit from our community.",
  },
  {
    question: "What are Circles and how do they work?",
    answer:
      "Circles are small peer groups of 8-12 members who meet regularly (usually weekly or bi-weekly) to learn and grow together. Each circle focuses on specific topics like leadership, career development, or work-life balance, using Lean In's research-backed education materials.",
  },
  {
    question: "How much time commitment is required?",
    answer:
      "Circle meetings typically last 1-2 hours per week. Beyond that, you can participate in optional workshops, events, and networking opportunities based on your availability and interests.",
  },
  {
    question: "Are there any membership fees?",
    answer:
      "No, Lean In MIT Manipal is completely free to join! We are a student-run organization supported by MIT Manipal and the global Lean In network.",
  },
  {
    question: "How can I start my own Circle?",
    answer:
      "If you're interested in leading a Circle, reach out to us through our contact form. We provide training for Circle leaders and all the resources you need to run successful meetings.",
  },
  {
    question: "What kind of events do you organize?",
    answer:
      "We organize a variety of events including leadership workshops, speaker sessions with industry professionals, networking events, skill-building sessions, and celebration events like International Women's Day.",
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Lean In MIT Manipal - a student-run chapter dedicated to empowering women through peer support, mentorship, and skill-building circles."
        keywords="Lean In, MIT Manipal, about us, women empowerment, circles, Sheryl Sandberg"
      />
      <div className="flex flex-col min-h-screen pt-20">
        <motion.section
        className="py-16 md:py-24"
        data-testid="section-about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.h1
                className="font-serif text-4xl md:text-5xl font-bold tracking-tight"
                variants={fadeInUp}
              >
                About <span className="text-primary">Lean In</span> MIT Manipal
              </motion.h1>
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed"
                variants={fadeInUp}
              >
                Lean In MIT Manipal is part of the global Lean In community, inspired
                by Sheryl Sandberg's book and movement. We are a student-run
                organization dedicated to empowering women on campus to achieve their
                ambitions.
              </motion.p>
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed"
                variants={fadeInUp}
              >
                Our chapter brings together students from all disciplines to learn,
                grow, and support each other. Through circles, workshops, and events,
                we create opportunities for women to develop leadership skills, build
                networks, and overcome barriers to success.
              </motion.p>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-xl font-semibold">Part of a Global Movement</p>
                  <p className="text-muted-foreground mt-2">
                    50,000+ Circles in 184 countries
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-card"
        data-testid="section-values"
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
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              These core values guide everything we do and shape our community.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className="border-border h-full"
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
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24"
        data-testid="section-timeline"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From a small group of passionate students to a thriving community.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                  data-testid={`timeline-${item.year}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-muted/30"
        data-testid="section-faq"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions? We've got answers. Find what you're looking for below.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-border rounded-lg px-6 bg-card"
                  data-testid={`faq-item-${index}`}
                >
                  <AccordionTrigger
                    className="text-left font-semibold py-4 hover:no-underline"
                    data-testid={`faq-trigger-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24"
        data-testid="section-global"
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
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Part of the Global Lean In Network
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Founded by Sheryl Sandberg, Lean In helps women achieve their ambitions
              worldwide.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {[
              { icon: BookOpen, value: "50K+", label: "Circles Worldwide" },
              { icon: Globe, value: "184", label: "Countries" },
              { icon: Users, value: "2M+", label: "Members Globally" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border text-center">
                  <CardContent className="p-8">
                    <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-primary mb-1">{stat.value}</h3>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      </div>
    </>
  );
}

"use client"

import { motion } from "framer-motion"
import { ArrowDown, Sparkles } from "lucide-react"
import { StarBackground } from "@/components/star-background"
import { Navigation } from "@/components/navigation"
import { AnimatedLetter } from "@/components/animated-text"
import { MagneticButton } from "@/components/magnetic-button"
import { ProjectCard } from "@/components/project-card"
import { SkillOrb } from "@/components/skill-orb"
import { SectionHeading } from "@/components/section-heading"
import { ContactForm } from "@/components/contact-form"

const projects = [
  {
    title: "Aurora Dashboard",
    description: "A beautiful analytics dashboard with real-time data visualization, featuring custom charts and a stunning aurora-inspired design system.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    link: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "Nebula AI",
    description: "An AI-powered content generation platform that uses advanced language models to create stunning marketing copy and creative content.",
    tags: ["React", "OpenAI", "Node.js", "PostgreSQL"],
    link: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "Stellar Commerce",
    description: "A modern e-commerce platform built for performance and scalability, featuring a beautiful storefront and seamless checkout experience.",
    tags: ["Next.js", "Stripe", "Prisma", "Vercel"],
    link: "https://example.com",
  },
  {
    title: "Cosmos Connect",
    description: "A real-time collaboration platform for remote teams, featuring video calls, shared workspaces, and intelligent task management.",
    tags: ["React", "WebRTC", "Socket.io", "Redis"],
    github: "https://github.com",
  },
]

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
  "Python", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs",
  "Tailwind CSS", "Framer Motion", "Git", "Docker", "AWS",
  "Figma", "UI/UX Design", "Agile", "Testing",
]

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <StarBackground />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center z-10">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Available to collaborate on new projects</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6">
            <AnimatedLetter text="John Mark" delay={0.3} />
            <br />
            <span className="text-primary">
              <AnimatedLetter text="Escobar" delay={0.5} />
            </span>
          </h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            I build useful tools and automation scripts to solve real-world problems. With a focus on clean code and efficient solutions.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <MagneticButton href="#projects">View My Work</MagneticButton>
            <MagneticButton href="#contact">Get In Touch</MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="About Me" subtitle="Introduction" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Abstract avatar placeholder */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 backdrop-blur-sm border border-border/50 overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20"
                    animate={{
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* <span className="text-8xl font-bold text-primary/30">JM</span> */}
                    <img src="/profile.png" alt="Avatar Placeholder" className="object-cover object-center" />
                  </div>
                </div>
                
                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-primary/20 blur-xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-accent/20 blur-xl"
                  animate={{ scale: [1.2, 1, 1.2] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Crafting digital experiences since 2018
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {"I build high-utility web applications focused on process automation and operational efficiency. My expertise spans the entire technical stack—from full-stack development and domain server administration to the design and implementation of AI-driven IP CCTV infrastructures. I specialize in bridging the gap between software logic and physical hardware, ensuring robust network performance and streamlined system security."}
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {"Beyond coding, I dedicate my time to mastering infrastructure management and hardware-software integration. I am passionate about streamlining workflows and continuously expanding my expertise across networking, domain administration, and system reliability"}
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Years Experience", value: "3+" },
                  { label: "Projects Completed", value: "10+" },
                  { label: "Happy Clients", value: "30+" },
                  { label: "Coffee Cups", value: "∞" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="Featured Projects" subtitle="My Artifacts" />
          
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Skills & Technologies" subtitle="Expertise" />
          
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <SkillOrb key={skill} name={skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Get In Touch" subtitle="Contact" />
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground text-sm">
              © 2026 John Mark Escobar. Built with Next.js & Framer Motion.
            </p>
            <p className="text-muted-foreground text-sm">
              <span className="text-primary">Galaxy</span> theme by night, <span className="text-primary">Aurora</span> by day.
            </p>
          </motion.div>
        </div>
      </footer>
    </main>
  )
}

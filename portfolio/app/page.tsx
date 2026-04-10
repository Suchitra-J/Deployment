"use client"

import React from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { ProjectCard, SkillBadge } from "@/components/ProjectCard"
import { Timeline } from "@/components/Timeline"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  Code2, 
  Palette, 
  Layout, 
  Terminal, 
  Database, 
  Cpu,
  Mail,
  ArrowRight
} from "lucide-react"

const projects = [
  {
    title: "EcoShop Dashboard",
    description: "A comprehensive e-commerce management system with real-time analytics, inventory tracking, and automated order processing.",
    image: "/projects/e-commerce.png",
    tags: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "AI Synthesis Platform",
    description: "An advanced AI-powered content generation tool features neural network visualization and real-time text-to-speech capabilities.",
    image: "/projects/ai-platform.png",
    tags: ["React", "Python", "FastAPI", "OpenAI"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "Social Sphere",
    description: "A social media analytics dashboard providing deep insights into engagement metrics and audience growth across multiple platforms.",
    image: "/projects/e-commerce.png",
    tags: ["Next.js", "D3.js", "Redis", "Supabase"],
    liveLink: "#",
    githubLink: "#",
  }
]

const skills = [
  { name: "Frontend", items: [
    { name: "React", icon: Layout },
    { name: "Next.js", icon: Code2 },
    { name: "TypeScript", icon: Terminal },
    { name: "Tailwind CSS", icon: Palette },
  ]},
  { name: "Backend", items: [
    { name: "Node.js", icon: Database },
    { name: "PostgreSQL", icon: Database },
    { name: "GraphQL", icon: Cpu },
  ]},
  { name: "Tools", items: [
    { name: "Git", icon: Code2 },
    { name: "Docker", icon: Cpu },
    { name: "Figma", icon: Palette },
  ]}
]

const experience = [
  {
    title: "Senior Frontend Developer",
    company: "TechInnovate Solutions",
    duration: "2022 - Present",
    description: "Leading the frontend team in building scalable web applications. Implementing architectural patterns and mentoring junior developers.",
  },
  {
    title: "Full Stack Developer",
    company: "WebFlow Agency",
    duration: "2020 - 2022",
    description: "Developed and maintained multiple client projects using MERN stack. Optimized application performance and reduced load times by 40%.",
  },
  {
    title: "Junior Web Developer",
    company: "StartUp Hub",
    duration: "2018 - 2020",
    description: "Assisted in building responsive UI components and integrating REST APIs. Gained proficiency in modern CSS and JavaScript frameworks.",
  }
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* About Section */}
        <section id="about" className="py-24 bg-muted/20">
          <div className="max-w-[1400px] w-full mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-8">About Me</h2>
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Hello! I'm a passionate developer with a deep love for creating interactive and accessible digital experiences. My journey in web development started 6 years ago, and since then, I've had the privilege of working with a diverse range of clients and technologies.
                  </p>
                  <p>
                    I specialize in Frontend development, but I enjoy working across the entire stack. My approach to building software focuses on clean code, performance, and exceptional user experience.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-10"
              >
                {skills.map((group) => (
                  <div key={group.name}>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-primary mb-5">{group.name}</h3>
                    <div className="flex flex-wrap gap-4">
                      {group.items.map((skill) => (
                        <SkillBadge key={skill.name} name={skill.name} icon={skill.icon} />
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24">
          <div className="max-w-[1400px] w-full mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Selected Projects</h2>
                <p className="text-muted-foreground text-lg max-w-xl">
                  A collection of some of my favorite works, spanning from dashboard designs to AI platforms.
                </p>
              </div>
              <Button variant="ghost" className="gap-2 text-lg" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  View All on GitHub <ArrowRight size={20} />
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 bg-muted/20">
          <div className="max-w-[1400px] w-full mx-auto px-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">My Professional Journey</h2>
            <div className="max-w-4xl mx-auto">
              <Timeline items={experience} />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="max-w-[1400px] w-full mx-auto px-8">
            <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-10 md:p-16 bg-primary text-primary-foreground">
                  <h2 className="text-3xl md:text-5xl font-bold mb-8 italic leading-tight">Let's build something <br />amazing together</h2>
                  <p className="text-primary-foreground/80 text-lg mb-12 leading-relaxed">
                    I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                        <Mail size={28} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-white/60 mb-1">Email me at</p>
                        <p className="text-xl font-medium">hello@john.dev</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-10 md:p-16">
                  <form className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-base font-semibold">Name</Label>
                        <Input id="name" placeholder="John Doe" className="h-14 bg-muted/30 border-border rounded-xl" />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-base font-semibold">Email</Label>
                        <Input id="email" type="email" placeholder="john@example.com" className="h-14 bg-muted/30 border-border rounded-xl" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="subject" className="text-base font-semibold">Subject</Label>
                      <Input id="subject" placeholder="Project Inquiry" className="h-14 bg-muted/30 border-border rounded-xl" />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="message" className="text-base font-semibold">Message</Label>
                      <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[160px] bg-muted/30 border-border rounded-xl resize-none" />
                    </div>
                    <Button className="w-full h-16 rounded-xl text-xl font-bold group bg-primary text-primary-foreground hover:translate-y-[-2px] transition-all">
                      Send Message
                      <ArrowRight size={22} className="ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

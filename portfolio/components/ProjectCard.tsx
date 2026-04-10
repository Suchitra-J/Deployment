import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  liveLink: string
  githubLink: string
}

export const ProjectCard = ({ title, description, image, tags, liveLink, githubLink }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden border-border bg-card/50 backdrop-blur-sm h-full flex flex-col">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px] uppercase tracking-wider">
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </CardContent>
        <CardFooter className="flex gap-3 pt-0">
          <Button variant="outline" size="sm" className="w-full gap-2" asChild>
            <a href={githubLink} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> Code
            </a>
          </Button>
          <Button size="sm" className="w-full gap-2" asChild>
            <a href={liveLink} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> Live Demo
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export const SkillBadge = ({ name, icon: Icon }: { name: string; icon?: any }) => (
  <Badge variant="outline" className="py-2 px-4 gap-2 text-sm font-medium hover:border-primary transition-colors cursor-default">
    {Icon && <Icon size={16} className="text-primary" />}
    {name}
  </Badge>
)

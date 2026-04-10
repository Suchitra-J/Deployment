import React from "react"
import { motion } from "framer-motion"

interface TimelineItemProps {
  title: string
  company: string
  duration: string
  description: string
  isLast?: boolean
}

export const TimelineItem = ({ title, company, duration, description, isLast }: TimelineItemProps) => (
  <div className="flex gap-4 group">
    <div className="flex flex-col items-center">
      <div className="w-4 h-4 rounded-full border-2 border-primary bg-background z-10 group-hover:bg-primary transition-colors duration-300" />
      {!isLast && <div className="w-0.5 h-full bg-border -mt-0.5" />}
    </div>
    <div className="pb-8">
      <span className="text-sm text-muted-foreground font-mono">{duration}</span>
      <h3 className="text-xl font-bold mt-1">{title}</h3>
      <p className="text-primary font-medium">{company}</p>
      <p className="text-muted-foreground mt-2 max-w-xl">{description}</p>
    </div>
  </div>
)

export const Timeline = ({ items }: { items: TimelineItemProps[] }) => (
  <div className="flex flex-col">
    {items.map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <TimelineItem {...item} isLast={index === items.length - 1} />
      </motion.div>
    ))}
  </div>
)

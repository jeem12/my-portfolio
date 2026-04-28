"use client"

import { motion } from "framer-motion"

interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="inline-flex items-center gap-4 mb-4"
        initial={{ width: 0 }}
        whileInView={{ width: "auto" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
        <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          {subtitle}
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
      </motion.div>
      
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        {title}
      </h2>
    </motion.div>
  )
}

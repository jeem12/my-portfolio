"use client"

import { motion } from "framer-motion"

interface SkillOrbProps {
  name: string
  index: number
}

export function SkillOrb({ name, index }: SkillOrbProps) {
  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: index * 0.05,
      }}
      whileHover={{ scale: 1.1 }}
    >
      <div className="relative px-5 py-3 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 group-hover:border-primary/50 transition-all duration-300">
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <span className="relative z-10 text-sm font-medium text-foreground">
          {name}
        </span>
      </div>
      
      {/* Outer glow on hover */}
      <motion.div
        className="absolute -inset-1 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity -z-10"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Star {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

export function StarBackground() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generatedStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }))
    setStars(generatedStars)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Stars for dark mode */}
      <div className="absolute inset-0 dark:block hidden">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Nebula clouds */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, oklch(0.45 0.20 320) 0%, transparent 70%)",
            left: "10%",
            top: "20%",
            filter: "blur(60px)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, oklch(0.60 0.18 280) 0%, transparent 70%)",
            right: "5%",
            bottom: "10%",
            filter: "blur(80px)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            delay: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, oklch(0.70 0.12 200) 0%, transparent 70%)",
            left: "50%",
            top: "60%",
            filter: "blur(70px)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.18, 0.08],
          }}
          transition={{
            duration: 14,
            delay: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Shooting stars */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`shooting-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${20 + i * 30}%`,
              top: `${10 + i * 15}%`,
              boxShadow: "0 0 10px 2px white, -50px 0 30px 5px transparent",
            }}
            animate={{
              x: [0, 300],
              y: [0, 300],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 5 + 3,
              repeat: Infinity,
              repeatDelay: 8,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Aurora for light mode */}
      <div className="absolute inset-0 dark:hidden block">
        <motion.div
          className="absolute w-full h-[400px] opacity-30"
          style={{
            background: "linear-gradient(180deg, oklch(0.75 0.18 150 / 0.4) 0%, oklch(0.70 0.14 180 / 0.2) 50%, transparent 100%)",
            top: 0,
            filter: "blur(40px)",
          }}
          animate={{
            opacity: [0.2, 0.35, 0.2],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[80%] h-[300px] opacity-25"
          style={{
            background: "linear-gradient(135deg, oklch(0.78 0.10 200 / 0.5) 0%, oklch(0.75 0.18 150 / 0.3) 50%, transparent 100%)",
            top: "5%",
            left: "10%",
            filter: "blur(50px)",
            borderRadius: "50%",
          }}
          animate={{
            x: [-50, 50, -50],
            opacity: [0.2, 0.3, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            delay: 1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[60%] h-[250px] opacity-20"
          style={{
            background: "linear-gradient(45deg, oklch(0.70 0.14 180 / 0.4) 0%, oklch(0.85 0.06 160 / 0.2) 100%)",
            top: "15%",
            right: "5%",
            filter: "blur(60px)",
            borderRadius: "50%",
          }}
          animate={{
            x: [30, -30, 30],
            opacity: [0.15, 0.28, 0.15],
          }}
          transition={{
            duration: 10,
            delay: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  )
}

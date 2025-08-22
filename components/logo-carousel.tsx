"use client"

import { motion } from "framer-motion"
import { 
  Package, 
  Apple, 
  Search, 
  Square, 
  Users, 
  GraduationCap,
  Building2,
  Zap,
  Database,
  Leaf,
  Bot,
  Flame,
  Brain,
  Github,
  Atom
} from "lucide-react"

export function LogoCarousel() {
  const logos = [
    { name: "Amazon", icon: <Package className="w-12 h-12 text-slate-300" /> },
    { name: "Apple", icon: <Apple className="w-12 h-12 text-slate-300" /> },
    { name: "Google", icon: <Search className="w-12 h-12 text-slate-300" /> },
    { name: "Microsoft", icon: <Square className="w-12 h-12 text-slate-300" /> },
    { name: "Meta", icon: <Users className="w-12 h-12 text-slate-300" /> },
    { name: "Harvard", icon: <GraduationCap className="w-12 h-12 text-slate-300" /> },
    { name: "UMass", icon: <Building2 className="w-12 h-12 text-slate-300" /> },
    { name: "Bloomberg", icon: <Building2 className="w-12 h-12 text-slate-300" /> },
    { name: "Groq", icon: <Zap className="w-12 h-12 text-slate-300" /> },
    { name: "Supabase", icon: <Database className="w-12 h-12 text-slate-300" /> },
    { name: "MongoDB", icon: <Leaf className="w-12 h-12 text-slate-300" /> },
    { name: "OpenAI", icon: <Bot className="w-12 h-12 text-slate-300" /> },
    { name: "PyTorch", icon: <Flame className="w-12 h-12 text-slate-300" /> },
    { name: "TensorFlow", icon: <Brain className="w-12 h-12 text-slate-300" /> },
    { name: "GitHub", icon: <Github className="w-12 h-12 text-slate-300" /> },
    { name: "React", icon: <Atom className="w-12 h-12 text-slate-300" /> },
  ]

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos]

  return (
    <div className="w-full overflow-hidden py-12">
      <motion.div
        className="flex gap-16 items-center"
        animate={{
          x: [0, -60 * logos.length],
        }}
        transition={{
          x: {
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <motion.div
            key={`${logo.name}-${index}`}
            className="flex items-center gap-6 whitespace-nowrap"
            whileHover={{ scale: 1.1 }}
          >
            {logo.icon}
            <span className="text-slate-300 font-semibold text-2xl">{logo.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

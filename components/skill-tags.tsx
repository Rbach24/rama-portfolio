"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface SkillTagsProps {
  skills: Array<{
    name: string
    color: string
  }>
}

export function SkillTags({ skills }: SkillTagsProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      className="flex flex-wrap gap-4 justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{
            opacity: isInView ? 1 : 0,
            scale: isInView ? 1 : 0.8,
            y: isInView ? 0 : 20,
          }}
          transition={{
            duration: 0.6,
            delay: isInView ? index * 0.1 : 0,
            ease: "easeOut",
          }}
          whileHover={{ scale: 1.05, y: -2 }}
          className={`px-6 py-3 rounded-full bg-gradient-to-r ${skill.color} text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 cursor-default`}
        >
          {skill.name}
        </motion.div>
      ))}
    </motion.div>
  )
}

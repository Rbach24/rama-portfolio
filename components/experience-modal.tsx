"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Experience {
  title: string
  role: string
  period: string
  description: string
  highlights: string[]
  icon: React.ReactNode
  color: string
}

interface ExperienceModalProps {
  experiences: Experience[]
  isOpen: boolean
  onClose: () => void
  initialIndex: number
}

export function ExperienceModal({ experiences, isOpen, onClose, initialIndex }: ExperienceModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % experiences.length)
  }

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
  }

  const currentExperience = experiences[currentIndex]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute -top-12 right-0 text-white hover:bg-white/10 z-10"
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              onClick={prevCard}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextCard}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Card */}
            <motion.div
              key={currentIndex}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${currentExperience.color.replace("from-", "").replace(" to-", ", ").replace("-500", "").replace("-600", "")}/20, rgba(15, 23, 42, 0.9))`,
              }}
            >
              {/* Card Header */}
              <div className="flex items-start gap-6 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`p-4 rounded-xl bg-gradient-to-r ${currentExperience.color} flex-shrink-0`}
                >
                  {currentExperience.icon}
                </motion.div>

                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">{currentExperience.title}</h2>
                  <p className="text-purple-400 font-semibold text-lg mb-1">{currentExperience.role}</p>
                  <p className="text-slate-400">{currentExperience.period}</p>
                </div>
              </div>

              {/* Card Content */}
              <div className="space-y-6">
                <p className="text-slate-300 text-lg leading-relaxed">{currentExperience.description}</p>

                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-lg">Key Highlights:</h3>
                  {currentExperience.highlights.map((highlight, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      className="flex items-center gap-3 text-slate-300"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex-shrink-0" />
                      <span>{highlight}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Placeholder for additional content */}
                <div className="mt-8 p-6 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-slate-400 text-center italic">
                    Additional project details, images, and content will go here...
                  </p>
                </div>
              </div>

              {/* Card Indicator */}
              <div className="flex justify-center gap-2 mt-8">
                {experiences.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 w-8"
                        : "bg-white/30 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Helper Text */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center text-slate-400 mt-4 text-sm"
            >
              Use arrow keys or click the arrows to navigate between experiences
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

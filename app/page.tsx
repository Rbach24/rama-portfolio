"use client"

import type React from "react"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Linkedin, Mail, Phone, Code, Brain, Zap, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { LogoCarousel } from "@/components/logo-carousel"
import { SkillTags } from "@/components/skill-tags"
import { ExperienceModal } from "@/components/experience-modal"

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedExperienceIndex, setSelectedExperienceIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"])

  const skills = [
    // Programming & Development (Grey)
    { name: "C++", color: "from-slate-600 to-slate-700" },
    { name: "Java", color: "from-slate-600 to-slate-700" },
    { name: "Python", color: "from-slate-600 to-slate-700" },
    { name: "JavaScript", color: "from-slate-600 to-slate-700" },
    { name: "SQL", color: "from-slate-600 to-slate-700" },
    { name: "React", color: "from-slate-600 to-slate-700" },
    { name: "React Native", color: "from-slate-600 to-slate-700" },
    { name: "Node.js", color: "from-slate-600 to-slate-700" },
    { name: "Express.js", color: "from-slate-600 to-slate-700" },
    { name: "Supabase", color: "from-slate-600 to-slate-700" },
    { name: "MongoDB", color: "from-slate-600 to-slate-700" },
    { name: "Mongoose", color: "from-slate-600 to-slate-700" },
    { name: "Expo", color: "from-slate-600 to-slate-700" },
    { name: "Git", color: "from-slate-600 to-slate-700" },
    { name: "GitHub Copilot", color: "from-slate-600 to-slate-700" },
    { name: "TypeScript", color: "from-slate-600 to-slate-700" },
    
    // Data Science & Machine Learning (Purple)
    { name: "NumPy", color: "from-purple-600 to-purple-700" },
    { name: "Pandas", color: "from-purple-600 to-purple-700" },
    { name: "PyTorch", color: "from-purple-600 to-purple-700" },
    { name: "TensorFlow", color: "from-purple-600 to-purple-700" },
    { name: "MATLAB", color: "from-purple-600 to-purple-700" },
    { name: "Pinescript", color: "from-purple-600 to-purple-700" },
    { name: "Deep Learning", color: "from-purple-600 to-purple-700" },
    { name: "Reinforcement Learning", color: "from-purple-600 to-purple-700" },
    { name: "Computer Vision", color: "from-purple-600 to-purple-700" },
    { name: "Privacy-Preserving ML", color: "from-purple-600 to-purple-700" },
    { name: "Quantitative Trading", color: "from-purple-600 to-purple-700" },
    { name: "Edge Computing", color: "from-purple-600 to-purple-700" },
    { name: "Microservices", color: "from-purple-600 to-purple-700" },
    { name: "CI/CD", color: "from-purple-600 to-purple-700" },
    
    // Cloud & Tools (Blue)
    { name: "AWS", color: "from-blue-600 to-blue-700" },
    { name: "Google Cloud", color: "from-blue-600 to-blue-700" },
    { name: "Bloomberg Terminal", color: "from-blue-600 to-blue-700" },
    { name: "FFmpeg", color: "from-blue-600 to-blue-700" },
    { name: "Gen AI", color: "from-blue-600 to-blue-700" },
    { name: "Gemini", color: "from-blue-600 to-blue-700" },
    { name: "Google Veo", color: "from-blue-600 to-blue-700" },
    { name: "Groq", color: "from-blue-600 to-blue-700" },
    { name: "LLMs", color: "from-blue-600 to-blue-700" },
  ]

  const experiences = [
    {
      title: "Agentic Media Generation Pipeline",
      role: "Fullstack Engineer",
      period: "August 2025 - Present",
      description: "Built an AI content agent generating 4-figure MRR by automating ideation, prompt generation, video creation, and editing.",
      highlights: [
        "Automated publishing pipeline to 6+ platforms (Instagram, TikTok, Facebook, X, Threads, YouTube)",
        "Deployed workflows with Google Cloud services and CI/CD pipelines",
        "Generated 4-figure MRR through AI-powered content automation",
      ],
      icon: <Code className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Gills: Swim Team Management",
      role: "Co-Developer",
      period: "July 2025 - Present",
      description: "Built an iOS mobile app using React Native, Supabase, and Edge Functions for swim team logistics.",
      highlights: [
        "Worked in a 3-person agile team",
        "Engineered AI assistant powered by Groq-hosted LLMs",
        "Adopted by 600+ coaches and swimmers across multiple teams",
      ],
      icon: <Code className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Machine Learning Research",
      role: "Research Assistant",
      period: "June 2025 - August 2025",
      description: "Developed framework to detect training-time privacy leakage using discrete Laplacians.",
      highlights: [
        "Measured Δ-curvature ≈0.042–0.091 across models",
        "Applied gradient-based influence functions",
        "Achieved >87% AUC in identifying private-point influence",
      ],
      icon: <Brain className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Autonomous Trading System",
      role: "Machine Learning Engineer",
      period: "March 2025 - May 2025",
      description: "Engineered deep reinforcement learning agent for autonomous options and futures trading.",
      highlights: [
        "Achieved Sharpe ratios up to 3.18",
        "90% win rates and 118% total returns",
        "Backtested over 17,000 trades",
      ],
      icon: <Zap className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Harvard Medical School",
      role: "Research Assistant",
      period: "Mar 2024 - Aug 2024",
      description: "Developed deep learning algorithms for early lung cancer detection from chest X-rays.",
      highlights: [
        "Analyzed 5,000+ chest x-ray scans",
        "CXR-LC model missed 30.7% fewer lung cancers",
        "More accurate than CT screening used by CMS",
      ],
      icon: <Award className="w-6 h-6" />,
      color: "from-red-500 to-orange-500",
    },
  ]

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isModalOpen) return

      if (event.key === "ArrowLeft") {
        setSelectedExperienceIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
      } else if (event.key === "ArrowRight") {
        setSelectedExperienceIndex((prev) => (prev + 1) % experiences.length)
      } else if (event.key === "Escape") {
        setIsModalOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isModalOpen, experiences.length])

  const openExperienceModal = (index: number) => {
    setSelectedExperienceIndex(index)
    setIsModalOpen(true)
  }

  // Custom component for scroll-responsive animations
  const ScrollReveal = ({
    children,
    direction = "up",
    delay = 0,
    className = "",
  }: {
    children: React.ReactNode
    direction?: "up" | "down" | "left" | "right"
    delay?: number
    className?: string
  }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { margin: "-100px" })

    const variants = {
      hidden: {
        opacity: 0,
        y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
        x: direction === "left" ? 50 : direction === "right" ? -50 : 0,
      },
      visible: {
        opacity: 1,
        y: 0,
        x: 0,
      },
    }

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={variants}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <motion.div className="fixed inset-0 opacity-20" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center z-10"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">RB</span>
              </div>
            </div>
          </motion.div>

          <motion.h1
            style={{ y: textY }}
            className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6"
          >
            Rama Bachimanchi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto"
          >
            Computer Science & Math Student at UMass Amherst
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="w-1 h-3 bg-purple-400 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <Card className="bg-white/5 backdrop-blur-lg border-white/10">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Education</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-purple-400">BS in Computer Science</h4>
                      <p className="text-slate-300">Minor in Mathematics | GPA: 3.87</p>
                      <p className="text-slate-400">UMass Amherst - Expected Graduation: May 2027</p>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <Award className="w-5 h-5" />
                      <span>Member of Dean's List</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal direction="right" className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm a passionate Computer Science student with a focus on machine learning and full-stack development.
                My experience spans from building mobile applications to developing sophisticated trading algorithms and
                conducting cutting-edge research in privacy-preserving machine learning.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <span>ramabac2006@gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-5 h-5 text-purple-400" />
                  <span>508-414-4052</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Linkedin className="w-5 h-5 text-purple-400" />
                  <span>linkedin.com/in/ramachaithanya</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Skills</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
          </ScrollReveal>

          <SkillTags skills={skills} />
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
            <p className="text-slate-400 text-lg">Click on any experience to explore in detail</p>
          </ScrollReveal>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <ScrollReveal key={index} delay={index * 0.2} className="group">
                <Card
                  className="bg-white/5 backdrop-blur-lg border-white/10 hover:bg-white/10 transition-all duration-300 overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-2xl"
                  onClick={() => openExperienceModal(index)}
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`p-4 rounded-xl bg-gradient-to-r ${exp.color} flex-shrink-0`}
                      >
                        {exp.icon}
                      </motion.div>

                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                              {exp.title}
                            </h3>
                            <p className="text-purple-400 font-semibold">{exp.role}</p>
                          </div>
                          <span className="text-slate-400 text-sm md:text-base">{exp.period}</span>
                        </div>

                        <p className="text-slate-300 mb-4 leading-relaxed">{exp.description}</p>

                        <div className="space-y-2">
                          {exp.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-slate-300">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 text-purple-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to explore in detail →
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Connect</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              I'm always interested in new opportunities and collaborations. Let's discuss how we can work together!
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <motion.a
                href="mailto:ramabac2006@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                Email Me
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/ramachaithanya"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <ScrollReveal>
            <p className="text-slate-400">© 2025 Rama Bachimanchi. Built with Next.js and Framer Motion.</p>
          </ScrollReveal>
        </div>
      </footer>

      {/* Experience Modal */}
      <ExperienceModal
        experiences={experiences}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialIndex={selectedExperienceIndex}
      />
    </div>
  )
}

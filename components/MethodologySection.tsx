'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Lightbulb, 
  PenTool, 
  BarChart3, 
  ClipboardCheck, 
  Users, 
  ChevronDown, 
  ChevronUp,
  Target,
  BookOpen,
  Brain,
  Shield,
  Zap
} from 'lucide-react'

const methodology = [
  {
    id: 1,
    icon: Lightbulb,
    title: 'Conceptual Learning',
    subtitle: 'Build strong foundational concepts',
    content: 'We focus on building strong foundational concepts through interactive lectures, visual aids, and real-world examples. Each topic is explained from basic to advanced level ensuring complete understanding.',
    highlights: [
      'Interactive live classes',
      'Visual learning aids',
      'Real-world examples',
      'Concept mapping techniques',
      'Regular concept revision'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    icon: PenTool,
    title: 'Regular Practice',
    subtitle: 'Daily practice and assignments',
    content: 'Daily practice problems, weekly assignments, and topic-wise tests ensure thorough practice. Our question bank includes 50,000+ questions categorized by difficulty level and exam relevance.',
    highlights: [
      '50,000+ practice questions',
      'Daily practice sheets',
      'Chapter-wise tests',
      'Weekly revision tests',
      'Solved examples library'
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 3,
    icon: BarChart3,
    title: 'Performance Analysis',
    subtitle: 'AI-powered insights and feedback',
    content: 'Detailed performance analysis after each test with strengths, weaknesses, and improvement areas. Personalized feedback and remedial classes for weak topics.',
    highlights: [
      'AI-powered analytics',
      'Strength-weakness analysis',
      'Personalized feedback',
      'Remedial classes',
      'Progress tracking'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 4,
    icon: ClipboardCheck,
    title: 'Mock Test Series',
    subtitle: 'Simulated exam environment',
    content: 'Comprehensive test series simulating actual exam environment. 50+ full-length mock tests with detailed solutions, time management strategies, and All India Rank prediction.',
    highlights: [
      '50+ full mock tests',
      'Exam pattern simulation',
      'Time management training',
      'Rank prediction',
      'Detailed solutions'
    ],
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 5,
    icon: Users,
    title: 'Mentorship & Counseling',
    subtitle: 'Personalized guidance and support',
    content: 'Regular one-on-one mentoring sessions, stress management workshops, career guidance, and parent counseling to ensure holistic development and exam preparedness.',
    highlights: [
      'One-on-one mentoring',
      'Stress management',
      'Career counseling',
      'Parent-teacher meetings',
      'Study plan customization'
    ],
    color: 'from-indigo-500 to-violet-500'
  },
  {
    id: 6,
    icon: BookOpen,
    title: 'Study Material',
    subtitle: 'Comprehensive and updated resources',
    content: 'Daily updated study material covering all topics with NCERT integration, previous year papers analysis, and important questions compilation.',
    highlights: [
      'Daily updated content',
      'NCERT integration',
      'PYQ analysis',
      'Important questions',
      'Digital library access'
    ],
    color: 'from-amber-500 to-yellow-500'
  },
  {
    id: 7,
    icon: Brain,
    title: 'Memory Techniques',
    subtitle: 'Enhanced learning and retention',
    content: 'Teaching memory enhancement techniques, mnemonics, and revision strategies to help students retain concepts for longer periods and recall during exams.',
    highlights: [
      'Memory techniques',
      'Mnemonics training',
      'Revision strategies',
      'Mind mapping',
      'Spaced repetition'
    ],
    color: 'from-teal-500 to-cyan-500'
  },
  {
    id: 8,
    icon: Shield,
    title: 'Doubt Resolution',
    subtitle: '24/7 support system',
    content: 'Round-the-clock doubt resolution through dedicated mobile app, WhatsApp groups, live chat support, and interactive doubt clearing sessions.',
    highlights: [
      '24/7 doubt support',
      'Live chat assistance',
      'WhatsApp groups',
      'Interactive sessions',
      'Video solutions'
    ],
    color: 'from-rose-500 to-pink-500'
  }
]

export default function MethodologySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(2) // Start with second item open
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="methodology" className="py-20 bg-gradient-to-br from-white via-light-gray/50 to-light-blue relative overflow-hidden">
      {/* Background Pattern */}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-yellow to-accent-orange rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <span className="text-accent-orange font-semibold uppercase tracking-wider text-sm">Our Methodology</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-accent-orange">Proven</span> Teaching Methodology
          </h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-3xl mx-auto"
          >
            An 8-step comprehensive approach designed to ensure conceptual clarity, regular practice, and exam readiness
          </motion.p>
        </motion.div>

        {/* Methodology Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {methodology.map((item, index) => {
            const Icon = item.icon
            const isOpen = openIndex === item.id
            const isHovered = hoveredIndex === item.id

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(item.id)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? 'shadow-2xl scale-[1.02]' 
                    : 'shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 transition-opacity duration-300 ${
                  isOpen || isHovered ? 'opacity-100' : ''
                }`} />
                
                <div className="relative bg-white/95 backdrop-blur-sm">
                  {/* Header */}
                  <motion.button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-6 md:px-8 md:py-7 flex items-start justify-between gap-4 text-left group"
                    whileHover={{ backgroundColor: 'rgba(248, 250, 252, 0.8)' }}
                  >
                    <div className="flex items-start gap-4 flex-1">
                      {/* Icon */}
                      <motion.div
                        animate={isOpen ? { scale: 1.1, rotate: 5 } : {}}
                        className={`relative flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
                          isOpen 
                            ? `bg-gradient-to-br ${item.color} text-white` 
                            : 'bg-gradient-to-br from-light-blue to-white text-primary-blue'
                        }`}
                      >
                        <Icon className="w-7 h-7" />
                        {/* Step Number */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-primary-blue rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-primary-blue">{item.id}</span>
                        </div>
                      </motion.div>

                      {/* Title & Subtitle */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg md:text-xl font-bold text-primary-dark group-hover:text-primary-blue transition-colors">
                            {item.title}
                          </h3>
                          {isOpen && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="px-2 py-1 bg-accent-yellow/20 text-accent-yellow text-xs font-bold rounded"
                            >
                              Active
                            </motion.span>
                          )}
                        </div>
                        <p className="text-dark-gray text-sm mb-2">{item.subtitle}</p>
                        
                        {/* Progress Indicator */}
                        <div className="w-full bg-light-gray rounded-full h-1.5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isOpen ? '100%' : '30%' }}
                            transition={{ duration: 0.5 }}
                            className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Toggle Button */}
                    <motion.div
                      animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
                      className="flex-shrink-0 w-8 h-8 bg-light-blue rounded-full flex items-center justify-center text-primary-blue"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </motion.div>
                  </motion.button>

                  {/* Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 md:px-8 pb-6 md:pb-8">
                          <p className="text-dark-gray mb-6">{item.content}</p>
                          
                          {/* Highlights Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            {item.highlights.map((highlight, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="flex items-center gap-3 p-3 bg-light-blue/50 rounded-lg"
                              >
                                <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center`}>
                                  <Zap className="w-3 h-3 text-white" />
                                </div>
                                <span className="text-sm font-medium text-gray-800">{highlight}</span>
                              </motion.div>
                            ))}
                          </div>

                          {/* Additional Info based on item */}
                          {item.id === 2 && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200"
                            >
                              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                                <PenTool className="w-4 h-4" />
                                Practice Resources
                              </h4>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                                  <span className="text-green-700">Daily Practice Sheets</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                                  <span className="text-green-700">Chapter-wise Tests</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                                  <span className="text-green-700">Weekly Revision Tests</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                                  <span className="text-green-700">Full Syllabus Tests</span>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {item.id === 3 && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200"
                            >
                              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                                <BarChart3 className="w-4 h-4" />
                                Analytics Features
                              </h4>
                              <div className="flex items-center justify-between text-sm">
                                <div>
                                  <div className="text-purple-700">Accuracy: <span className="font-bold">92%</span></div>
                                  <div className="text-purple-700">Speed: <span className="font-bold">Improved 40%</span></div>
                                </div>
                                <div>
                                  <div className="text-purple-700">Consistency: <span className="font-bold">85%</span></div>
                                  <div className="text-purple-700">Weak Areas: <span className="font-bold">Identified</span></div>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {/* Action Button */}
                          <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`mt-6 w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${item.color} flex items-center justify-center gap-2`}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                          >
                            <span>Learn More About {item.title}</span>
                            <ChevronDown className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Methodology Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-primary-blue to-primary-dark rounded-2xl p-8 md:p-10 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Why Our Methodology Works?</h3>
              <p className="text-white/90 mb-6">
                Our 8-step methodology is designed based on years of research and experience in competitive exam preparation. 
                Each step builds upon the previous one, creating a comprehensive learning ecosystem.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold mb-1">98%</div>
                  <div className="text-sm text-white/80">Success Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold mb-1">5000+</div>
                  <div className="text-sm text-white/80">Students Trained</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold mb-1">15+</div>
                  <div className="text-sm text-white/80">Years Experience</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold mb-1">50+</div>
                  <div className="text-sm text-white/80">Expert Faculty</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent-yellow" />
                  Key Benefits
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent-yellow rounded-full" />
                    <span className="text-white/90">Personalized learning paths</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent-yellow rounded-full" />
                    <span className="text-white/90">Continuous assessment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent-yellow rounded-full" />
                    <span className="text-white/90">Adaptive teaching methods</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent-yellow rounded-full" />
                    <span className="text-white/90">Holistic development</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-accent flex-1"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Free Demo
                </motion.button>
                <motion.button
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn bg-white text-primary-dark hover:bg-white/90 flex-1"
                >
                  Download Methodology PDF
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-accent-yellow text-4xl mb-4">"</div>
            <p className="text-xl md:text-2xl text-dark-gray italic mb-6">
              The structured methodology at Aspiring Aces transformed my approach to studies. 
              The regular practice and performance analysis helped me identify my weak areas and improve systematically.
            </p>
            <div>
              <p className="font-bold text-primary-dark">Rahul Sharma</p>
              <p className="text-dark-gray">NEET 2023, AIR 189</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
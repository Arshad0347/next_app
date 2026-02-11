'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight, Stethoscope, Atom, GraduationCap } from 'lucide-react'

const features = [
  {
    icon: Stethoscope,
    title: 'NEET Coaching',
    description: 'Complete NEET preparation for Class 11-12 students with expert biology faculty, comprehensive study material, and regular mock tests.',
    points: [
      'Biology Specialization',
      '10,000+ Practice Questions',
      'Regular Test Series',
      'Doubt Clearing Sessions',
    ],
    color: 'from-green-500 to-green-700',
  },
  {
    icon: Atom,
    title: 'JEE Coaching',
    description: 'Integrated JEE Main & Advanced preparation with focus on Physics, Chemistry & Mathematics. Regular doubt clearing sessions.',
    points: [
      'Physics & Math Focus',
      'Problem-Solving Techniques',
      'Advanced Level Training',
      'Olympiad Preparation',
    ],
    color: 'from-red-500 to-red-700',
  },
  {
    icon: GraduationCap,
    title: 'Foundation Program',
    description: 'Early preparation for Classes 6-10 to build strong fundamentals in Science & Mathematics for future competitive exams.',
    points: [
      'Conceptual Clarity',
      'Olympiad Preparation',
      'School Syllabus Integration',
      'Regular Assessments',
    ],
    color: 'from-cyan-500 to-cyan-700',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-light-gray relative overflow-hidden">
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Our Programs
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            Comprehensive coaching programs designed for success in competitive exams
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} transition-all duration-300 group-hover:h-full group-hover:opacity-5`} />
              
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-20 h-20 bg-gradient-to-br from-light-blue to-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-gradient-to-br group-hover:from-accent-yellow group-hover:to-accent-orange"
              >
                <feature.icon className="w-10 h-10 text-primary-blue group-hover:text-white transition-colors" />
              </motion.div>

              <h3 className="text-xl font-bold text-primary-dark mb-4">{feature.title}</h3>
              <p className="text-dark-gray mb-6">{feature.description}</p>

              <ul className="space-y-3 mb-8">
                {feature.points.map((point) => (
                  <motion.li 
                    key={point}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="text-accent-yellow flex-shrink-0" size={18} />
                    <span className="text-gray-800">{point}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-primary-blue font-semibold group/btn"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Learn More</span>
                <ArrowRight className="transition-transform group-hover/btn:translate-x-1" size={18} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
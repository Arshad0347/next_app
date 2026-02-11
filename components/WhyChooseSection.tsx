'use client'

import { motion } from 'framer-motion'
import { BookOpen, Users, Award, BarChart, Clock, Shield, FileText, Headphones } from 'lucide-react'

const reasons = [
  {
    icon: BookOpen,
    title: 'Comprehensive Teaching',
    description: 'Structured curriculum covering all topics with regular revisions, doubt clearing sessions, and personalized attention.',
  },
  {
    icon: FileText,
    title: 'Research-Based Study Material',
    description: 'Specially designed study material updated annually based on exam patterns, previous year questions, and difficulty analysis.',
  },
  {
    icon: Award,
    title: 'Highly Qualified Faculty',
    description: 'All our faculty members are experts in their subjects with years of teaching experience and deep knowledge of exam patterns.',
  },
  {
    icon: Users,
    title: 'Student-Centered Approach',
    description: 'We focus on individual student needs with regular performance tracking, counseling sessions, and parent-teacher meetings.',
  },
  {
    icon: BarChart,
    title: 'Advanced Analytics',
    description: 'Detailed performance analysis with AI-powered insights to identify strengths, weaknesses, and improvement areas.',
  },
  {
    icon: Clock,
    title: 'Flexible Batch Timings',
    description: 'Multiple batch options including morning, evening, weekend, and fast-track batches to suit every student\'s schedule.',
  },
  {
    icon: Shield,
    title: 'Success Guarantee',
    description: 'We offer a unique success guarantee program with special focus on students who need extra attention and guidance.',
  },
  {
    icon: Headphones,
    title: '24/7 Doubt Support',
    description: 'Round-the-clock doubt resolution through dedicated mobile app, WhatsApp groups, and live chat support.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Why Choose Aspiring Aces?
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            We provide an edge in competitive exam preparation
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.floor(index / 4) * 0.1 + (index % 4) * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl p-6 border border-medium-gray hover:border-transparent hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-blue to-accent-yellow transition-all duration-300 group-hover:h-full group-hover:opacity-5" />
              
              <motion.div
                whileHover={{ scale: 1.1, rotate: 15 }}
                className="w-16 h-16 bg-gradient-to-br from-light-blue to-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-gradient-to-br group-hover:from-primary-blue group-hover:to-primary-dark mx-auto"
              >
                <reason.icon className="w-7 h-7 text-primary-blue group-hover:text-white" />
              </motion.div>

              <h3 className="text-lg font-bold text-primary-dark mb-3 text-center">{reason.title}</h3>
              <p className="text-dark-gray text-sm text-center">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary-blue to-primary-dark rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Join 5000+ Successful Students</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Start your journey towards success in NEET, JEE, or Foundation programs with India's most trusted coaching institute.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-accent px-8 py-3"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Free Demo
            </motion.button>
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn bg-white text-primary-dark px-8 py-3 hover:bg-white/90"
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Courses
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
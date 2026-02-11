'use client'

import { motion } from 'framer-motion'
import { Check, Clock, Users, Award, BookOpen, TrendingUp } from 'lucide-react'

const courses = [
  {
    title: 'NEET UG Program',
    duration: '2 Years',
    for: 'Class 11 & 12 Students',
    color: 'bg-gradient-to-br from-green-500 to-green-700',
    price: '₹1,25,000/year',
    features: [
      'Complete syllabus coverage',
      '1000+ hours of live classes',
      '50+ full mock tests',
      'Biology specialization',
      'Doubt clearing sessions',
    ],
    stats: [
      { icon: Clock, label: '1000+ Hours' },
      { icon: Users, label: 'Small Batch Size' },
      { icon: Award, label: 'AIR Support' },
    ],
  },
  {
    title: 'JEE Main & Advanced',
    duration: '2 Years',
    for: 'Class 11 & 12 Students',
    color: 'bg-gradient-to-br from-red-500 to-red-700',
    price: '₹1,40,000/year',
    features: [
      'Physics, Chemistry, Math',
      '1200+ hours of live classes',
      'Advanced problem solving',
      '60+ full mock tests',
      'Olympiad level training',
    ],
    stats: [
      { icon: Clock, label: '1200+ Hours' },
      { icon: BookOpen, label: 'Advanced Material' },
      { icon: TrendingUp, label: 'Rank Improvement' },
    ],
  },
  {
    title: 'Foundation Program',
    duration: 'Class 6-10',
    for: 'Class 6, 7, 8, 9 & 10 Students',
    color: 'bg-gradient-to-br from-cyan-500 to-cyan-700',
    price: '₹60,000/year',
    features: [
      'School syllabus + advanced',
      'Science & Mathematics focus',
      'NTSE & Olympiad preparation',
      'Conceptual learning',
      'Regular assessments',
    ],
    stats: [
      { icon: Clock, label: 'Flexible Hours' },
      { icon: Users, label: 'Personal Attention' },
      { icon: Award, label: 'Olympiad Prep' },
    ],
  },
]

export default function CoursesSection() {
  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Courses Offered
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            Choose the right program for your academic goals
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-medium-gray hover:border-transparent"
            >
              {/* Header */}
              <div className={`${course.color} text-white p-6 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent" />
                <div className="relative z-10 flex justify-between items-center">
                  <h3 className="text-xl font-bold">{course.title}</h3>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold">
                    {course.duration}
                  </div>
                </div>
                <p className="relative z-10 mt-2 text-white/90">{course.for}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="text-lg font-bold text-primary-dark mb-4">{course.title}</h4>
                
                <ul className="space-y-3 mb-6">
                  {course.features.map((feature) => (
                    <motion.li 
                      key={feature}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3"
                    >
                      <Check className="text-accent-yellow flex-shrink-0" size={18} />
                      <span className="text-gray-800">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Stats */}
                <div className="flex justify-between mb-6">
                  {course.stats.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                      <div key={idx} className="text-center">
                        <Icon className="w-6 h-6 text-primary-blue mx-auto mb-2" />
                        <div className="text-xs text-dark-gray">{stat.label}</div>
                      </div>
                    )
                  })}
                </div>

                {/* Price */}
                <div className="bg-light-gray rounded-xl p-5 mb-6 border-2 border-dashed border-medium-gray text-center">
                  <div className="text-3xl font-bold text-primary-dark mb-1">{course.price}</div>
                  <div className="text-dark-gray text-sm">(Installments Available)</div>
                </div>

                <motion.button
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full btn btn-primary py-3"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Enroll Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary-blue to-primary-dark rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Need Help Choosing a Course?</h3>
              <p className="text-white/90 mb-6">
                Our expert counselors will guide you to select the right course based on your academic background, goals, and learning style.
              </p>
              <button className="btn btn-accent px-8 py-3">
                Book Free Counseling Session
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold">₹0</div>
                <div className="text-sm">Counseling Fee</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold">30 min</div>
                <div className="text-sm">Session Duration</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">Available</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
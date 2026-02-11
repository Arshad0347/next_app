'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const faculty = [
  {
    name: 'Dr. Rajesh Kumar',
    qualification: 'M.B.B.S., M.D.',
    experience: '12+ Years Experience',
    expertise: 'Expert in Biology & Human Physiology',
    subject: 'NEET',
    subjectColor: 'bg-gradient-to-br from-green-500 to-green-700',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Prof. Anjali Sharma',
    qualification: 'M.Tech (IIT Delhi)',
    experience: '15+ Years Experience',
    expertise: 'Expert in Physics & Mathematics',
    subject: 'JEE',
    subjectColor: 'bg-gradient-to-br from-red-500 to-red-700',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Dr. Vikram Singh',
    qualification: 'Ph.D. Chemistry',
    experience: '10+ Years Experience',
    expertise: 'Expert in Organic Chemistry',
    subject: 'NEET',
    subjectColor: 'bg-gradient-to-br from-green-500 to-green-700',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Prof. Sanjay Mehta',
    qualification: 'M.Sc. Mathematics (Gold Medalist)',
    experience: '18+ Years Experience',
    expertise: 'Expert in Advanced Mathematics',
    subject: 'JEE',
    subjectColor: 'bg-gradient-to-br from-red-500 to-red-700',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
  },
]

export default function FacultySection() {
  return (
    <section id="faculty" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Our Expert Faculty
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            Learn from experienced educators with proven track records
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {faculty.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-xs font-bold text-white uppercase tracking-wider shadow-sm ${member.subjectColor}`}>
                  {member.subject}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-primary-dark mb-2">{member.name}</h3>
                <p className="text-primary-blue font-semibold text-sm mb-1">{member.qualification}</p>
                <p className="text-accent-yellow font-bold text-sm mb-2">{member.experience}</p>
                <p className="text-dark-gray text-sm">{member.expertise}</p>
                
                <div className="mt-4 pt-4 border-t border-light-gray">
                  <button className="text-primary-blue text-sm font-semibold hover:text-secondary-blue transition-colors">
                    View Profile →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="btn btn-primary px-8 py-3">
            View All Faculty Members
          </button>
        </motion.div>
      </div>
    </section>
  )
}
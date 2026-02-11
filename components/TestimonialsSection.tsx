'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Image from 'next/image'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'NEET 2023, AIR 245',
    quote: 'Aspiring Aces helped me secure AIR 245 in NEET 2023. The biology faculty is exceptional and the test series was exactly like the actual exam.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Mrs. Verma',
    role: 'Parent of JEE Topper',
    quote: 'My daughter joined Aspiring Aces in Class 9. The foundation program built her concepts so strong that she aced JEE with AIR 187. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Rahul Mehta',
    role: 'JEE Advanced 2023, AIR 312',
    quote: 'The faculty at Aspiring Aces doesn\'t just teach, they inspire. Their problem-solving techniques helped me crack JEE Advanced with AIR 312.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Ankit Patel',
    role: 'NEET 2022, AIR 189',
    quote: 'The regular mock tests and detailed analysis helped me improve my rank significantly. The faculty\'s personal attention made all the difference.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Dr. Sharma',
    role: 'Parent',
    quote: 'As a doctor, I appreciate the quality of medical education provided. My son scored 680+ in NEET thanks to their comprehensive program.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Sneha Reddy',
    role: 'Foundation Student',
    quote: 'Joined in Class 8, now in Class 10 with NTSE scholarship. The foundation program gave me the confidence to excel in competitive exams.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="results" className="py-20 bg-gradient-to-br from-light-gray to-light-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Student Success Stories
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            Hear from our students and parents
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-medium-gray hover:border-transparent relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-light-blue opacity-50" />
              
              <div className="mb-6 relative z-10">
                <Quote className="w-8 h-8 text-accent-yellow mb-4" />
                <p className="text-dark-gray italic text-lg">{testimonial.quote}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-3 border-light-blue">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-primary-dark">{testimonial.name}</h4>
                  <p className="text-dark-gray text-sm mb-2">{testimonial.role}</p>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent-yellow text-accent-yellow" />
                    ))}
                  </div>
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
          className="mt-16 text-center"
        >
          <div className="inline-grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-dark mb-2">500+</div>
              <div className="text-dark-gray">Medical Selections</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-dark mb-2">300+</div>
              <div className="text-dark-gray">IIT Selections</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-dark mb-2">100+</div>
              <div className="text-dark-gray">NTSE Scholars</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-dark mb-2">50+</div>
              <div className="text-dark-gray">Olympiad Winners</div>
            </div>
          </div>
          
          <button className="btn btn-primary px-8 py-3">
            View All Success Stories
          </button>
        </motion.div>
      </div>
    </section>
  )
}
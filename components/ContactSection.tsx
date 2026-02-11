'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { 
  Phone, Mail, MapPin, Clock, MessageSquare, 
  Calendar, User, GraduationCap, BookOpen, 
  CheckCircle, X, Send, Clock as ClockIcon,
  Wifi, Book,  Utensils,  Bus,
  CheckCircle2, Radio
} from 'lucide-react'

type FormData = {
  name: string
  email: string
  phone: string
  studentClass: string
  courseInterest: string
  message: string
  newsletter: boolean
  callback: boolean
}

type DemoFormData = {
  name: string
  phone: string
  studentClass: string
  subject: string
  date: string
  time: string
  mode: 'online' | 'offline'
}

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('contact-form')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const { register: registerContact, handleSubmit: handleContactSubmit, reset: resetContact, formState: { errors: contactErrors } } = useForm<FormData>()
  const { register: registerDemo, handleSubmit: handleDemoSubmit, reset: resetDemo, formState: { errors: demoErrors } } = useForm<DemoFormData>()

  const onSubmitContact = (data: FormData) => {
    console.log('Contact Form Data:', data)
    setIsSubmitted(true)
    resetContact()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const onSubmitDemo = (data: DemoFormData) => {
    console.log('Demo Form Data:', data)
    setIsSubmitted(true)
    resetDemo()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const tabs = [
    { id: 'contact-form', label: 'Send Message', icon: MessageSquare },
    { id: 'visit-center', label: 'Visit Center', icon: MapPin },
    { id: 'book-demo', label: 'Book Demo', icon: Calendar },
  ]

  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Foundation Science']
  const demoTimes = ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '6:00 PM']

  const facilities = [
    { icon: Wifi, title: 'Digital Classrooms', desc: 'Smart boards & high-speed internet' },
    { icon: Book, title: 'Library', desc: '10,000+ reference books & journals' },
    // { icon: Flask, title: 'Labs', desc: 'Physics, Chemistry & Biology labs' },
    { icon: Utensils, title: 'Cafeteria', desc: 'Healthy & hygienic food options' },
  ]

  const transport = [
    // { icon: Subway, text: 'Nearest Metro: Rajiv Chowk (5 min walk)' },
    { icon: Bus, text: 'Bus Stop: Education Street (100m)' },
    // { icon: Parking, text: 'Parking: Available (50+ slots)' },
  ]

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 inline-block relative"
          >
            Get In Touch
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-gray text-lg md:text-xl max-w-2xl mx-auto"
          >
            We're here to help you succeed. Reach out to us for any queries or to schedule a free demo class.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="mb-8 bg-gradient-to-br from-light-gray to-white rounded-xl p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-3 px-6 py-4 rounded-lg font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-primary-blue shadow-lg border-2 border-primary-blue'
                      : 'text-gray-700 hover:bg-white/50'
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Contact Form Tab */}
          {activeTab === 'contact-form' && (
            <motion.div
              key="contact-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Left Side - Contact Info */}
              <div className="space-y-8">
                {/* Highlights */}
                <div className="grid gap-4">
                  {[
                    { icon: ClockIcon, title: 'Quick Response', desc: 'We respond within 2 hours during working hours' },
                    { icon: Phone, title: '24/7 Support', desc: 'Call our helpline for urgent queries anytime' },
                    { icon: Calendar, title: 'Free Counseling', desc: 'Schedule a free career counseling session' },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border-l-4 border-accent-yellow"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-white to-light-blue rounded-full flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-primary-blue" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary-dark">{item.title}</h4>
                        <p className="text-dark-gray text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Contact Details */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-medium-gray">
                  <h3 className="text-xl font-bold text-primary-dark mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    {[
                      { icon: MapPin, title: 'Main Center', details: ['123 Education Street, Knowledge Park', 'New Delhi - 110001'] },
                      { icon: Phone, title: 'Phone Numbers', details: ['+91 98765 43210 (Admissions)', '+91 98765 43211 (Administration)'] },
                      { icon: Mail, title: 'Email Address', details: ['info@aspiringaces.com', 'admissions@aspiringaces.com'] },
                      { icon: Clock, title: 'Working Hours', details: ['Mon-Sat: 8:00 AM - 8:00 PM', 'Sun: 10:00 AM - 4:00 PM'] },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-light-gray rounded-lg">
                        <div className="w-12 h-12 bg-gradient-to-br from-white to-light-blue rounded-full flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-6 h-6 text-primary-blue" />
                        </div>
                        <div>
                          <h4 className="font-bold text-primary-dark mb-1">{item.title}</h4>
                          {item.details.map((detail, i) => (
                            <p key={i} className="text-dark-gray text-sm">{detail}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-8 rounded-xl shadow-xl border border-medium-gray"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-primary-dark mb-2">Send us a Message</h3>
                  <p className="text-dark-gray">Fill out the form below and our team will get back to you shortly.</p>
                </div>

                <form onSubmit={handleContactSubmit(onSubmitContact)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          {...registerContact('name', { required: 'Name is required' })}
                          className="w-full pl-12 pr-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                          placeholder="Enter your full name"
                        />
                      </div>
                      {contactErrors.name && (
                        <p className="mt-1 text-sm text-red-600">{contactErrors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="email"
                          {...registerContact('email', { 
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address'
                            }
                          })}
                          className="w-full pl-12 pr-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                          placeholder="Enter your email"
                        />
                      </div>
                      {contactErrors.email && (
                        <p className="mt-1 text-sm text-red-600">{contactErrors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="tel"
                          {...registerContact('phone', { 
                            required: 'Phone number is required',
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: 'Please enter a valid 10-digit phone number'
                            }
                          })}
                          className="w-full pl-12 pr-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                          placeholder="Enter 10-digit mobile number"
                        />
                      </div>
                      {contactErrors.phone && (
                        <p className="mt-1 text-sm text-red-600">{contactErrors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Student's Class *
                      </label>
                      <div className="relative">
                        <GraduationCap className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <select
                          {...registerContact('studentClass', { required: 'Please select a class' })}
                          className="w-full pl-12 pr-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent appearance-none"
                        >
                          <option value="">Select Class</option>
                          {[6,7,8,9,10,11,12].map(grade => (
                            <option key={grade} value={grade}>Class {grade}</option>
                          ))}
                        </select>
                      </div>
                      {contactErrors.studentClass && (
                        <p className="mt-1 text-sm text-red-600">{contactErrors.studentClass.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Course Interested In *
                    </label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <select
                        {...registerContact('courseInterest', { required: 'Please select a course' })}
                        className="w-full pl-12 pr-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent appearance-none"
                      >
                        <option value="">Select Course</option>
                        <option value="NEET">NEET Coaching</option>
                        <option value="JEE">JEE Coaching</option>
                        <option value="Foundation">Foundation Program</option>
                        <option value="Both">NEET & JEE Both</option>
                        <option value="Not Sure">Not Sure (Need Guidance)</option>
                      </select>
                    </div>
                    {contactErrors.courseInterest && (
                      <p className="mt-1 text-sm text-red-600">{contactErrors.courseInterest.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message
                    </label>
                    <textarea
                      {...registerContact('message')}
                      rows={4}
                      className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      placeholder="Tell us about your requirements, questions, or concerns..."
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...registerContact('newsletter')}
                        className="w-5 h-5 rounded border-gray-300 text-primary-blue focus:ring-primary-blue"
                        defaultChecked
                      />
                      <span className="text-gray-700">Subscribe to our newsletter for updates on batches, workshops, and study tips</span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...registerContact('callback')}
                        className="w-5 h-5 rounded border-gray-300 text-primary-blue focus:ring-primary-blue"
                        defaultChecked
                      />
                      <span className="text-gray-700">Request a callback from our counselor</span>
                    </label>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full btn btn-primary py-4 text-lg font-bold flex items-center justify-center gap-3"
                  >
                    <Send size={20} />
                    Send Message
                  </motion.button>

                  <p className="text-center text-dark-gray text-sm border-t border-medium-gray pt-4">
                    We respect your privacy. Your information will never be shared with third parties.
                  </p>
                </form>
              </motion.div>
            </motion.div>
          )}

          {/* Visit Center Tab */}
          {activeTab === 'visit-center' && (
            <motion.div
              key="visit-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Left Side - Info */}
              <div>
                <h3 className="text-2xl font-bold text-primary-dark mb-6">Visit Our Center</h3>
                <p className="text-dark-gray mb-8">
                  Experience our state-of-the-art facilities, meet our faculty, and get a feel of our learning environment. Schedule a visit today!
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {facilities.map((facility, idx) => {
                    const Icon = facility.icon
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="bg-gradient-to-br from-light-gray to-white p-6 rounded-xl text-center border border-medium-gray"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-white to-light-blue rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-light-blue">
                          <Icon className="w-8 h-8 text-primary-blue" />
                        </div>
                        <h4 className="font-bold text-primary-dark mb-2">{facility.title}</h4>
                        <p className="text-dark-gray text-sm">{facility.desc}</p>
                      </motion.div>
                    )
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ y: -3 }}
                    className="btn btn-accent flex-1 flex items-center justify-center gap-3"
                    onClick={() => setActiveTab('book-demo')}
                  >
                    <Calendar size={20} />
                    Schedule a Visit
                  </motion.button>
                  <motion.a
                    href="https://maps.google.com/?q=123+Education+Street,+Knowledge+Park,+New+Delhi"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className="btn btn-secondary flex-1 flex items-center justify-center gap-3"
                  >
                    <MapPin size={20} />
                    Get Directions
                  </motion.a>
                </div>
              </div>

              {/* Right Side - Map */}
              <div className="space-y-6">
                <div className="h-64 md:h-80 rounded-xl overflow-hidden shadow-xl border border-medium-gray">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.837284954058!2d77.20691331508283!3d28.628635182416846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcdee88e47393c3f1!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1657542154472!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Aspiring Aces Location"
                  />
                </div>

                <div className="bg-gradient-to-br from-light-gray to-white p-6 rounded-xl border border-medium-gray">
                  <h4 className="text-lg font-bold text-primary-dark mb-4">How to Reach</h4>
                  <div className="space-y-3">
                    {transport.map((item, idx) => {
                      const Icon = item.icon
                      return (
                        <motion.div
                          key={idx}
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-4 p-3 bg-white rounded-lg border border-medium-gray"
                        >
                          <Icon className="w-6 h-6 text-primary-blue" />
                          <span>{item.text}</span>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Book Demo Tab */}
          {activeTab === 'book-demo' && (
            <motion.div
              key="book-demo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Left Side - Info */}
              <div>
                <h3 className="text-2xl font-bold text-primary-dark mb-6">Book a Free Demo Class</h3>
                <p className="text-dark-gray mb-8">
                  Experience our teaching methodology firsthand. Attend a free demo class in your preferred subject.
                </p>

                <div className="mb-8">
                  <h4 className="text-lg font-bold text-primary-dark mb-4">What You'll Get:</h4>
                  <ul className="space-y-3">
                    {[
                      'Experience our teaching style',
                      'Interact with faculty',
                      'Assess study material quality',
                      'Get personalized guidance',
                      'No obligation to join',
                    ].map((item, idx) => (
                      <motion.li
                        key={idx}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-accent-yellow" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-primary-dark mb-4">Available Demo Subjects:</h4>
                  <div className="flex flex-wrap gap-3">
                    {subjects.map((subject) => (
                      <motion.button
                        key={subject}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedSubject(subject)}
                        className={`px-5 py-2 rounded-full font-semibold transition-all ${
                          selectedSubject === subject
                            ? 'bg-gradient-to-r from-primary-blue to-primary-dark text-white'
                            : 'bg-light-gray text-gray-700 hover:bg-medium-gray'
                        }`}
                      >
                        {subject}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-8 rounded-xl shadow-xl border border-medium-gray"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-primary-dark mb-2">Demo Class Booking</h3>
                  <p className="text-dark-gray">Select your preferred date and time</p>
                </div>

                <form onSubmit={handleDemoSubmit(onSubmitDemo)} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student Name *
                    </label>
                    <input
                      {...registerDemo('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      placeholder="Enter student name"
                    />
                    {demoErrors.name && (
                      <p className="mt-1 text-sm text-red-600">{demoErrors.name.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...registerDemo('phone', { 
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: 'Please enter a valid 10-digit phone number'
                          }
                        })}
                        className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                        placeholder="Enter phone number"
                      />
                      {demoErrors.phone && (
                        <p className="mt-1 text-sm text-red-600">{demoErrors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Class *
                      </label>
                      <select
                        {...registerDemo('studentClass', { required: 'Please select a class' })}
                        className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      >
                        <option value="">Select Class</option>
                        {[9,10,11,12].map(grade => (
                          <option key={grade} value={grade}>Class {grade}</option>
                        ))}
                      </select>
                      {demoErrors.studentClass && (
                        <p className="mt-1 text-sm text-red-600">{demoErrors.studentClass.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Subject *
                    </label>
                    <select
                      {...registerDemo('subject', { required: 'Please select a subject' })}
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    >
                      <option value="">Select Subject</option>
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                    {demoErrors.subject && (
                      <p className="mt-1 text-sm text-red-600">{demoErrors.subject.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        {...registerDemo('date', { required: 'Please select a date' })}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                      {demoErrors.date && (
                        <p className="mt-1 text-sm text-red-600">{demoErrors.date.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Time *
                      </label>
                      <select
                        {...registerDemo('time', { required: 'Please select a time' })}
                        className="w-full px-4 py-3 border border-medium-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      >
                        <option value="">Select Time</option>
                        {demoTimes.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      {demoErrors.time && (
                        <p className="mt-1 text-sm text-red-600">{demoErrors.time.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Mode of Demo</label>
                    <div className="flex gap-6">
                      {(['online', 'offline'] as const).map((mode) => (
                        <label key={mode} className="flex items-center gap-3 cursor-pointer">
                          {/* <Radio
                            {...registerDemo('mode', { required: 'Please select a mode' })}
                            value={mode}
                            className="w-5 h-5 text-primary-blue"
                          /> */}
                          <span className="capitalize">{mode} (Live)</span>
                        </label>
                      ))}
                    </div>
                    {demoErrors.mode && (
                      <p className="mt-1 text-sm text-red-600">{demoErrors.mode.message}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full btn btn-accent py-4 text-lg font-bold flex items-center justify-center gap-3"
                  >
                    <Calendar size={20} />
                    Book Free Demo
                  </motion.button>

                  <p className="text-center text-dark-gray text-sm border-t border-medium-gray pt-4">
                    Our team will confirm your demo slot via phone call within 2 hours.
                  </p>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Modal */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
              onClick={() => setIsSubmitted(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary-dark mb-4">Thank You!</h3>
                  <p className="text-dark-gray mb-6">
                    Your request has been submitted successfully. Our team will contact you within 2 hours.
                  </p>
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsSubmitted(false)}
                      className="flex-1 btn btn-primary"
                    >
                      Close
                    </motion.button>
                    <motion.a
                      href="tel:+919876543210"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
                    >
                      <Phone size={20} />
                      Call Now
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  MessageCircle,
  Send,
  ArrowRight,
  ChevronRight,
  Download,
  BookOpen,
  Users,
  Award,
  Shield,
  CheckCircle
} from 'lucide-react'
import Image from 'next/image'

const footerLinks = {
  quick: [
    { label: 'Home', href: '#home', icon: ChevronRight },
    { label: 'About Us', href: '#about', icon: ChevronRight },
    { label: 'Courses', href: '#courses', icon: ChevronRight },
    { label: 'Faculty', href: '#faculty', icon: ChevronRight },
    { label: 'Results', href: '#results', icon: ChevronRight },
    { label: 'Contact', href: '#contact', icon: ChevronRight },
  ],
  programs: [
    { label: 'NEET UG Program', href: '#courses', icon: BookOpen },
    { label: 'JEE Main & Advanced', href: '#courses', icon: Award },
    { label: 'Foundation Program', href: '#courses', icon: Users },
    { label: 'Crash Courses', href: '#', icon: Clock },
    { label: 'Weekend Batches', href: '#', icon: Calendar },
    { label: 'Online Classes', href: '#', icon: Monitor },
  ],
  resources: [
    { label: 'Study Material', href: '#', icon: BookOpen },
    { label: 'Mock Tests', href: '#', icon: FileText },
    { label: 'Previous Year Papers', href: '#', icon: Archive },
    { label: 'Success Stories', href: '#results', icon: Users },
    { label: 'Blog & Articles', href: '#', icon: PenTool },
    { label: 'Career Guidance', href: '#', icon: Target },
  ],
  policies: [
    { label: 'Privacy Policy', href: '#', icon: Shield },
    { label: 'Terms of Service', href: '#', icon: FileText },
    { label: 'Refund Policy', href: '#', icon: RefreshCw },
    { label: 'Disclaimer', href: '#', icon: AlertCircle },
    { label: 'Sitemap', href: '#', icon: Map },
  ],
}

const contactInfo = [
  { 
    icon: MapPin, 
    text: '123 Education Street, Knowledge Park',
    subtext: 'New Delhi - 110001',
    href: 'https://maps.google.com/?q=123+Education+Street,+Knowledge+Park,+New+Delhi'
  },
  { 
    icon: Phone, 
    text: '+91 98765 43210',
    subtext: 'Admissions & Enquiries',
    href: 'tel:+919876543210'
  },
  { 
    icon: Mail, 
    text: 'info@aspiringaces.com',
    subtext: 'admissions@aspiringaces.com',
    href: 'mailto:info@aspiringaces.com'
  },
  { 
    icon: Clock, 
    text: 'Mon-Sat: 8:00 AM - 8:00 PM',
    subtext: 'Sunday: 10:00 AM - 4:00 PM',
    href: '#'
  },
]

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: '#', color: 'bg-blue-600 hover:bg-blue-700' },
  { icon: Twitter, label: 'Twitter', href: '#', color: 'bg-sky-500 hover:bg-sky-600' },
  { icon: Instagram, label: 'Instagram', href: '#', color: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' },
  { icon: Youtube, label: 'YouTube', href: '#', color: 'bg-red-600 hover:bg-red-700' },
  { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'bg-blue-700 hover:bg-blue-800' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#', color: 'bg-green-500 hover:bg-green-600' },
]

const achievements = [
  { value: '5000+', label: 'Students Trained', icon: Users },
  { value: '98%', label: 'Success Rate', icon: Award },
  { value: '15+', label: 'Years Experience', icon: Clock },
  { value: '50+', label: 'Expert Faculty', icon: Users },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      console.log('Subscribed email:', email)
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  const getCurrentYear = () => {
    return new Date().getFullYear()
  }

  return (
    <footer className="bg-gradient-to-br from-primary-dark via-[#0d2b5c] to-primary-dark text-white relative overflow-hidden">
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-yellow via-accent-orange to-accent-yellow" />
      
      {/* Background Pattern */}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Logo & About */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Logo & Tagline */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="relative w-16 h-16 bg-gradient-to-br from-accent-yellow to-accent-orange rounded-xl flex items-center justify-center"
                  >
                    <div className="text-primary-dark font-bold text-2xl">AA</div>
                    <div className="absolute -inset-2 border-2 border-accent-yellow/30 rounded-xl animate-pulse" />
                  </motion.div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Aspiring Aces</h2>
                    <p className="text-white/80 font-semibold tracking-wider">NEET | JEE | Foundation</p>
                  </div>
                </div>
                
                <p className="text-white/80 leading-relaxed">
                  Aspiring Aces is a premier coaching institute for NEET, JEE, and Foundation programs. 
                  We are committed to providing quality education and mentoring to help students achieve 
                  their academic dreams with our expert faculty and proven teaching methodology.
                </p>
              </div>

              {/* Achievements */}
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon
                  return (
                    <motion.div
                      key={achievement.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
                    >
                      <div className="flex justify-center mb-2">
                        <Icon className="w-6 h-6 text-accent-yellow" />
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">{achievement.value}</div>
                      <div className="text-sm text-white/80">{achievement.label}</div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5, rotate: 10 }}
                        className={`${social.color} w-12 h-12 rounded-full flex items-center justify-center text-white transition-all`}
                      >
                        <Icon size={20} />
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Contact & Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Quick Links */}
              <div>
                <h3 className="text-lg font-bold mb-6 pb-3 relative inline-block">
                  Quick Links
                  <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.quick.map((link, index) => {
                    const Icon = link.icon
                    return (
                      <motion.li
                        key={link.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ x: 5 }}
                      >
                        <button
                          onClick={() => scrollToSection(link.href.replace('#', ''))}
                          className="flex items-center gap-3 text-white/80 hover:text-accent-yellow transition-colors group w-full text-left"
                        >
                          <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          {link.label}
                        </button>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>

              {/* Programs */}
              <div>
                <h3 className="text-lg font-bold mb-6 pb-3 relative inline-block">
                  Our Programs
                  <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
                </h3>
                <ul className="space-y-3">
                  {footerLinks.programs.map((program, index) => {
                    const Icon = program.icon
                    return (
                      <motion.li
                        key={program.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ x: 5 }}
                      >
                        <button
                          onClick={() => scrollToSection(program.href.replace('#', ''))}
                          className="flex items-center gap-3 text-white/80 hover:text-accent-yellow transition-colors group w-full text-left"
                        >
                          <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          {program.label}
                        </button>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-lg font-bold mb-6 pb-3 relative inline-block">
                  Contact Info
                  <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-accent-yellow to-accent-orange rounded" />
                </h3>
                <ul className="space-y-4">
                  {contactInfo.map((contact, index) => {
                    const Icon = contact.icon
                    return (
                      <motion.li
                        key={contact.text}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <a
                          href={contact.href}
                          target={contact.href.startsWith('http') ? '_blank' : '_self'}
                          rel={contact.href.startsWith('http') ? 'noopener noreferrer' : ''}
                          className="flex items-start gap-3 group"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-accent-yellow/20 to-accent-orange/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Icon className="w-5 h-5 text-accent-yellow" />
                          </div>
                          <div>
                            <div className="text-white font-medium group-hover:text-accent-yellow transition-colors">
                              {contact.text}
                            </div>
                            {contact.subtext && (
                              <div className="text-white/60 text-sm">{contact.subtext}</div>
                            )}
                          </div>
                        </a>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Newsletter Subscription */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 pt-12 border-t border-white/10"
          >
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-3">Stay Updated</h3>
                <p className="text-white/80">
                  Subscribe to our newsletter for updates on new batches, free workshops, exam tips, and success stories.
                </p>
              </div>
              
              {isSubscribed ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-gradient-to-r from-accent-yellow/20 to-accent-orange/20 rounded-xl p-6 text-center"
                >
                  <CheckCircle className="w-12 h-12 text-accent-yellow mx-auto mb-4" />
                  <h4 className="text-xl font-bold mb-2">Successfully Subscribed!</h4>
                  <p className="text-white/80">Thank you for subscribing to our newsletter.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-yellow"
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn btn-accent px-8 py-4 flex items-center justify-center gap-3 whitespace-nowrap"
                  >
                    <Send size={20} />
                    Subscribe Now
                  </motion.button>
                </form>
              )}
              
              <p className="text-center text-white/60 text-sm mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </motion.div>

          {/* Download Brochure & Important Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Download Brochure */}
            <div className="bg-gradient-to-r from-primary-blue/30 to-primary-dark/30 rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <Download className="w-10 h-10 text-accent-yellow" />
                <div>
                  <h4 className="text-lg font-bold">Download Brochure</h4>
                  <p className="text-white/80 text-sm">Get complete course details and fee structure</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ y: -3 }}
                  className="btn bg-white text-primary-dark hover:bg-white/90 flex-1 min-w-[140px]"
                >
                  Download PDF
                </motion.button>
                <motion.button
                  whileHover={{ y: -3 }}
                  className="btn btn-secondary flex-1 min-w-[140px]"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Request Callback
                </motion.button>
              </div>
            </div>

            {/* Important Links */}
            <div className="bg-gradient-to-r from-primary-dark/30 to-primary-blue/30 rounded-2xl p-6 border border-white/10">
              <h4 className="text-lg font-bold mb-4">Important Links</h4>
              <div className="grid grid-cols-2 gap-3">
                {footerLinks.policies.map((policy, index) => {
                  const Icon = policy.icon
                  return (
                    <motion.a
                      key={policy.label}
                      href={policy.href}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-white/80 hover:text-accent-yellow transition-colors text-sm"
                    >
                      <Icon className="w-4 h-4" />
                      {policy.label}
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-white/70 text-sm">
                &copy; {getCurrentYear()} Aspiring Aces NEET & JEE Foundation Coaching Institute. All Rights Reserved.
              </p>
              <p className="text-white/50 text-xs mt-2">
                Reg. No.: AA2024/EDU/IN/12345 | GSTIN: 07AABCA1234A1Z5
              </p>
            </div>

            {/* Certification Badges */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <Shield className="w-4 h-4" />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <CheckCircle className="w-4 h-4" />
                <span>Govt. Recognized</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-white/70 text-sm">We Accept:</span>
              <div className="flex gap-2">
                {['Visa', 'Mastercard', 'UPI', 'Net Banking'].map((method, index) => (
                  <motion.div
                    key={method}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-lg text-xs text-white/80"
                  >
                    {method}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Back to Top Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-primary-blue to-primary-dark text-white rounded-full shadow-lg z-40 flex items-center justify-center hover:shadow-xl transition-shadow"
            aria-label="Back to top"
          >
            <ArrowRight className="w-5 h-5 rotate-270" />
          </motion.button>
        </motion.div>
      </div>

      {/* WhatsApp Float Button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="fixed bottom-24 right-8 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg z-40 flex items-center justify-center hover:bg-green-600"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
          1
        </div>
      </motion.a>

      {/* Floating Contact Button */}
      <motion.a
        href="tel:+919876543210"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-40 right-8 bg-gradient-to-r from-primary-blue to-primary-dark text-white px-4 py-3 rounded-full shadow-lg z-40 flex items-center gap-2 hover:shadow-xl transition-shadow"
      >
        <Phone size={20} />
        <span className="font-semibold">Call Now</span>
      </motion.a>
    </footer>
  )
}

// Import missing icons
import { 
  Calendar, 
  Monitor, 
  FileText, 
  Archive, 
  PenTool, 
  Target, 
  RefreshCw, 
  AlertCircle, 
  Map 
} from 'lucide-react'
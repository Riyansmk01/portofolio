import { useState, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Button } from './ui/button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false
  })

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    }
  }, [controls, inView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitting(true)
      
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitSuccess(true)
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false)
        }, 5000)
      }, 1500)
    }
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 relative inline-block">
              Get In <span className="text-primary relative">Touch
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full"
                  initial={{ width: 0, left: '50%' }}
                  animate={{ width: '100%', left: '0%' }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto mt-8 text-lg">
              Have a project in mind or want to collaborate? Feel free to reach out and let's create something amazing together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card p-8 rounded-xl shadow-xl border border-border/10 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300">
                <Mail className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">Email</h3>
              <p className="text-foreground/70 hover:text-foreground transition-colors">
                <a href="mailto:perdhanariyan@gmail.com" className="hover:text-primary transition-colors">perdhanariyan@gmail.com</a>
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card p-8 rounded-xl shadow-xl border border-border/10 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300">
                <Phone className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">Phone</h3>
              <p className="text-foreground/70 hover:text-foreground transition-colors">
                <a href="tel:+6285378963269" className="hover:text-primary transition-colors">+62 8537 8963 269</a>
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card p-8 rounded-xl shadow-xl border border-border/10 text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300">
                <MapPin className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">Location</h3>
              <p className="text-foreground/70 hover:text-foreground transition-colors">RokanHulu, Riau, Indonesia</p>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="bg-card rounded-xl shadow-xl border border-border/10 p-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 relative inline-block">
              Send Me a Message
              <motion.span 
                className="absolute -bottom-2 left-0 w-16 h-1 bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '4rem' }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </h3>
            
            {submitSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 p-4 rounded-lg mb-8 flex items-center"
              >
                <div className="mr-3 text-green-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p>Your message has been sent successfully! I'll get back to you soon.</p>
              </motion.div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground/80 group-focus-within:text-primary transition-colors">Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500 dark:border-red-400' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300`}
                      placeholder="Your Name"
                    />
                    <div className="absolute inset-0 rounded-lg pointer-events-none border border-primary/0 group-focus-within:border-primary/50 transition-all duration-300 opacity-0 group-focus-within:opacity-100"></div>
                  </div>
                  {errors.name && <p className="mt-2 text-sm text-red-500 dark:text-red-400">{errors.name}</p>}
                </div>
                
                <div className="relative group">
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground/80 group-focus-within:text-primary transition-colors">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500 dark:border-red-400' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300`}
                      placeholder="Your Email"
                    />
                    <div className="absolute inset-0 rounded-lg pointer-events-none border border-primary/0 group-focus-within:border-primary/50 transition-all duration-300 opacity-0 group-focus-within:opacity-100"></div>
                  </div>
                  {errors.email && <p className="mt-2 text-sm text-red-500 dark:text-red-400">{errors.email}</p>}
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground/80 focus-within:text-primary transition-colors">Subject</label>
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.subject ? 'border-red-500 dark:border-red-400' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300`}
                  placeholder="Subject"
                />
                <div className="absolute inset-0 rounded-lg pointer-events-none border border-primary/0 focus-within:border-primary/50 transition-all duration-300 opacity-0 focus-within:opacity-100"></div>
                </div>
                {errors.subject && <p className="mt-2 text-sm text-red-500 dark:text-red-400">{errors.subject}</p>}
              </div>
              
              <div className="relative group">
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground/80 group-focus-within:text-primary transition-colors">Message</label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500 dark:border-red-400' : 'border-input'} bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300`}
                    placeholder="Your Message"
                  ></textarea>
                  <div className="absolute inset-0 rounded-lg pointer-events-none border border-primary/0 group-focus-within:border-primary/50 transition-all duration-300 opacity-0 group-focus-within:opacity-100"></div>
                </div>
                {errors.message && <p className="mt-2 text-sm text-red-500 dark:text-red-400">{errors.message}</p>}
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Button 
                  type="submit" 
                  className="rounded-full px-8 py-6 text-base font-medium hover:scale-105 transition-transform" 
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" /> Send Message
                  </>
                )}
              </Button>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
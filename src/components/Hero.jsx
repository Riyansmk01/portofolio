import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Button } from './ui/button'
import { ArrowDown } from 'lucide-react'

// Import Three.js for Vanta
import * as THREE from 'three'

const Hero = () => {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)
  const [vantaInitialized, setVantaInitialized] = useState(false)

  useEffect(() => {
    // Dynamically import Vanta.js
    if (!vantaEffect.current && !vantaInitialized) {
      // Set flag to prevent multiple initialization attempts
      setVantaInitialized(true)
      
      // Use a simple colored background as fallback
      const element = vantaRef.current
      if (element) {
        element.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
      }
      
      // Try to load Vanta.js dynamically (this is optional and will work if Vanta is available)
      try {
        import('vanta/dist/vanta.birds.min').then(BIRDS => {
          if (vantaRef.current && !vantaEffect.current) {
            vantaEffect.current = BIRDS.default({
              el: vantaRef.current,
              THREE: THREE,
              mouseControls: true,
              touchControls: true,
              gyroControls: false,
              minHeight: 200.00,
              minWidth: 200.00,
              scale: 1.00,
              scaleMobile: 1.00,
              backgroundColor: 0x0,
              color1: 0x2563eb, // Primary color
              color2: 0x0ea5e9, // Secondary color
              colorMode: 'variance',
              birdSize: 1.50,
              wingSpan: 40.00,
              speedLimit: 5.00,
              separation: 100.00,
              alignment: 100.00,
              cohesion: 100.00,
              quantity: 3.00
            })
          }
        }).catch(err => {
          console.log('Vanta effect could not be loaded:', err)
          // Fallback is already applied
        })
      } catch (err) {
        console.log('Error importing Vanta:', err)
      }
    }

    // Cleanup
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy()
      }
    }
  }, [vantaInitialized])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" ref={vantaRef}>
      <div className="absolute inset-0 z-0 particle-container" />
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-xl md:text-2xl font-medium text-primary mb-2 tracking-wider">
              <span className="inline-block border-b-2 border-primary pb-1">Hello, I'm</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-foreground bg-clip-text">
              <span className="bg-gradient-to-r from-primary to-blue-400 text-transparent bg-clip-text">Riyan Perdhana Putra</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl font-medium text-foreground/80 mb-8 h-16"
          >
            <TypeAnimation
              sequence={[
                'UI/UX Designer',
                1000,
                'Frontend Developer',
                1000,
                'AI Enthusiast',
                1000,
                'Figma Expert',
                1000,
                'Laravel Developer',
                1000,
                'Networking Specialist',
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-primary"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button 
              size="lg" 
              className="rounded-full px-8 py-6 text-lg font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 btn"
              onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 py-6 text-lg font-medium border-2 hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 btn"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </Button>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut" 
        }}
        whileHover={{ scale: 1.2 }}
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
      >
        <a href="#about" className="text-foreground/70 hover:text-primary transition-colors">
          <ArrowDown size={24} />
        </a>
      </motion.div>
    </section>
  )
}

export default Hero
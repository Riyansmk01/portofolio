import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Button } from './ui/button'
import { FileText } from 'lucide-react'

const About = () => {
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
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Get to know more about me, my background, and what I do.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg blur-lg opacity-75"></div>
              <div className="relative bg-card rounded-lg shadow-xl overflow-hidden">
                <div className="aspect-w-4 aspect-h-3 bg-primary/10">
                  <img 
                    src="https://placehold.co/600x400/2563eb/FFFFFF/png?text=Riyan+Perdhana+Putra&font=montserrat" 
                    alt="Riyan Perdhana Putra" 
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4">Riyan Perdhana Putra</h3>
              <p className="text-primary font-medium mb-6">UI/UX Designer & Frontend Developer</p>
              
              <p className="text-foreground/80 mb-6">
                I am a passionate UI/UX Designer and Frontend Developer currently studying at Politeknik Kampar. 
                With expertise in design tools like Figma and development frameworks like React and Laravel, 
                I create beautiful, functional, and user-friendly digital experiences.
              </p>
              
              <p className="text-foreground/80 mb-6">
                My skills extend beyond design and development to include AI integration, networking fundamentals, 
                and a strong foundation in HTML, CSS, JavaScript, React, and PHP. I'm constantly learning and 
                exploring new technologies to enhance my skill set.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <p className="font-medium">Name:</p>
                  <p className="text-foreground/70">Riyan Perdhana Putra</p>
                </div>
                <div>
                  <p className="font-medium">Education:</p>
                  <p className="text-foreground/70">Politeknik Kampar</p>
                </div>
                <div>
                  <p className="font-medium">Email:</p>
                  <p className="text-foreground/70">perdhanariyan@gmail.com</p>
                </div>
                <div>
                  <p className="font-medium">Location:</p>
                  <p className="text-foreground/70">Indonesia, Riau, RokanHulu</p>
                </div>
              </div>
              
              <Button className="rounded-full" size="lg">
                <FileText className="mr-2 h-4 w-4" /> Download CV
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
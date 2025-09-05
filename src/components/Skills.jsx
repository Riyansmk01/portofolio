import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillCategories = [
  {
    title: 'Design',
    skills: [
      { name: 'UI/UX Design', level: 90 },
      { name: 'Figma', level: 95 },
      { name: 'Responsive Design', level: 85 },
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 80 },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'PHP', level: 75 },
      { name: 'Laravel', level: 80 },
      { name: 'RESTful APIs', level: 70 },
    ]
  },
  {
    title: 'Other',
    skills: [
      { name: 'AI Integration', level: 75 },
      { name: 'Networking', level: 70 },
      { name: 'VS Code', level: 90 },
    ]
  }
]

const Skills = () => {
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
        staggerChildren: 0.1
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

  const progressVariants = {
    hidden: { width: 0, opacity: 0.5 },
    visible: (level) => ({
      width: `${level}%`,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    })
  }

  return (
    <section id="skills" className="py-20 bg-muted/30">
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
              My <span className="text-primary relative">Skills
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full"
                  initial={{ width: 0, left: '50%' }}
                  animate={{ width: '100%', left: '0%' }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto mt-8 text-lg">
              Here are some of my skills and expertise in various technologies and tools that I've mastered over the years.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {skillCategories.map((category, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-border/50 hover:border-primary/30"
                whileHover={{ y: -5 }}
              >
                <h3 className="text-2xl font-bold mb-8 text-primary inline-flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">{index + 1}</span>
                  {category.title}
                </h3>
                <div className="space-y-8">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div 
                      key={skillIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * skillIndex, duration: 0.5 }}
                    >
                      <div className="flex justify-between mb-3">
                        <span className="font-medium text-lg">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                        <motion.div
                          custom={skill.level}
                          variants={progressVariants}
                          className="skill-progress h-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={itemVariants} 
            className="mt-20 text-center"
          >
            <h3 className="text-3xl font-bold mb-10 inline-block relative">
              Technologies & Tools
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-1 bg-primary/70 rounded-full"
                initial={{ width: 0, left: '50%' }}
                animate={{ width: '100%', left: '0%' }}
                transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </h3>
            <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
              {[
                'HTML5', 'CSS3', 'JavaScript', 'React', 'PHP', 'Laravel', 
                'Figma', 'TailwindCSS', 'VS Code', 'Git', 'AI', 'Networking'
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="bg-card px-8 py-4 rounded-full shadow-md hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/30 font-medium"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
import { useState, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Flore Trading App',
    category: 'Web Development',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=Flore+Trading+App&font=montserrat',
    description: 'AI-Powered Trading Platform with advanced analytics and real-time market data.',
    technologies: ['React', 'TailwindCSS', 'AI Integration', 'API'],
    link: 'https://flore-trading-app-d2d5fpc82vjqohr3vnog.lp.dev/'
  },
  {
    id: 2,
    title: 'E-Commerce Dashboard',
    category: 'UI/UX Design',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=E-Commerce+Dashboard&font=montserrat',
    description: 'Modern dashboard for e-commerce platforms with analytics and inventory management.',
    technologies: ['Figma', 'UI/UX', 'Dashboard Design'],
    link: '#'
  },
  {
    id: 3,
    title: 'Smart Home App',
    category: 'Mobile App',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=Smart+Home+App&font=montserrat',
    description: 'IoT-based smart home control application with intuitive interface.',
    technologies: ['React Native', 'IoT Integration', 'UI/UX'],
    link: '#'
  },
  {
    id: 4,
    title: 'Learning Management System',
    category: 'Web Development',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=LMS+Platform&font=montserrat',
    description: 'Comprehensive learning management system for educational institutions.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    link: '#'
  },
  {
    id: 5,
    title: 'Network Monitoring Tool',
    category: 'Networking',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=Network+Monitor&font=montserrat',
    description: 'Tool for monitoring network performance and detecting issues in real-time.',
    technologies: ['JavaScript', 'Networking', 'Data Visualization'],
    link: '#'
  },
  {
    id: 6,
    title: 'AI Content Generator',
    category: 'AI',
    image: 'https://placehold.co/600x400/2563eb/FFFFFF/png?text=AI+Content+Generator&font=montserrat',
    description: 'AI-powered application that generates content based on user prompts.',
    technologies: ['React', 'AI APIs', 'Node.js'],
    link: '#'
  }
]

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('All')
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

  const categories = ['All', ...new Set(projects.map(project => project.category))]
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="portfolio" className="py-20 bg-background">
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
              My <span className="text-primary relative">Portfolio
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full"
                  initial={{ width: 0, left: '50%' }}
                  animate={{ width: '100%', left: '0%' }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto mt-8 text-lg">
              Check out some of my recent projects and work that showcase my skills and expertise.
            </p>
          </motion.div>

          <motion.div 
            variants={itemVariants} 
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category, index) => (
              <motion.button
                key={index}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border-2 ${filter === category 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                  : 'bg-card text-foreground/70 border-border/50 hover:border-primary/50 hover:text-primary'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -15, scale: 1.02 }}
                className="portfolio-item bg-card rounded-xl overflow-hidden shadow-xl border border-border/10 portfolio-image"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-52 object-cover transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/70 flex items-center justify-center opacity-0 hover:opacity-100 transition-all duration-500 backdrop-blur-sm">
                    <motion.button
                      onClick={() => setSelectedProject(project)}
                      className="px-6 py-3 bg-white text-primary rounded-full text-sm font-bold shadow-lg hover:bg-gray-100 transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Details
                    </motion.button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-primary font-medium text-sm mb-4">{project.category}</p>
                  <p className="text-foreground/70 text-sm line-clamp-2 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <motion.span 
                        key={index} 
                        className="text-xs bg-muted/50 text-foreground/70 px-3 py-1 rounded-full border border-border/10 hover:border-primary/30 hover:bg-primary/5 hover:text-primary transition-all"
                        whileHover={{ y: -2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 3 && (
                      <motion.span 
                        className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20 hover:bg-primary/20 transition-all"
                        whileHover={{ y: -2 }}
                      >
                        +{project.technologies.length - 3}
                      </motion.span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-card rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-border/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-72 object-cover rounded-t-xl"
              />
              <motion.button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-primary transition-all duration-300"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(var(--primary), 0.9)' }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>
            </div>
            
            <div className="p-8">
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl font-bold mb-2 text-gradient-primary"
              >
                {selectedProject.title}
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-primary font-medium text-sm mb-8 inline-block px-4 py-1 bg-primary/10 rounded-full"
              >
                {selectedProject.category}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h4 className="text-lg font-semibold mb-3 flex items-center">
                  <span className="w-6 h-1 bg-primary rounded-full mr-2"></span>
                  Description
                </h4>
                <p className="text-foreground/70 leading-relaxed">{selectedProject.description}</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                <h4 className="text-lg font-semibold mb-3 flex items-center">
                  <span className="w-6 h-1 bg-primary rounded-full mr-2"></span>
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <motion.span 
                      key={index} 
                      className="text-sm bg-muted/50 text-foreground/70 px-4 py-2 rounded-full border border-border/10 hover:border-primary/30 hover:bg-primary/5 hover:text-primary transition-all"
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + (index * 0.05) }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex justify-end"
              >
                <motion.a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-primary text-white rounded-full text-sm font-bold shadow-lg hover:bg-primary/90 hover:shadow-primary/20 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Visit Project
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Portfolio
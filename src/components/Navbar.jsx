import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from './ThemeProvider'
import { Switch } from './ui/switch'
import { Sun, Moon, Menu, X } from 'lucide-react'

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrolled(scrollPosition > 50)

      // Update active section based on scroll position
      const sections = navItems.map(item => item.id)
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'navbar-glass' : 'bg-transparent'}`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold text-primary"
        >
          Riyan<span className="text-foreground">Dev</span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <motion.li key={item.id} whileHover={{ y: -2 }}>
                <a
                  href={`#${item.id}`}
                  className={`text-sm font-medium transition-colors relative ${activeSection === item.id ? 'text-primary' : 'text-foreground/70 hover:text-foreground'}`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center space-x-2">
            <Sun className={`h-4 w-4 ${theme === 'dark' ? 'text-muted-foreground' : 'text-foreground'}`} />
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
            <Moon className={`h-4 w-4 ${theme === 'light' ? 'text-muted-foreground' : 'text-foreground'}`} />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-md shadow-lg"
        >
          <div className="container mx-auto px-4 py-4">
            <ul className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`block py-2 text-sm font-medium ${activeSection === item.id ? 'text-primary' : 'text-foreground/70'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <div className="flex items-center space-x-2 py-2">
                  <Sun className={`h-4 w-4 ${theme === 'dark' ? 'text-muted-foreground' : 'text-foreground'}`} />
                  <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
                  <Moon className={`h-4 w-4 ${theme === 'light' ? 'text-muted-foreground' : 'text-foreground'}`} />
                  <span className="text-sm font-medium ml-2">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
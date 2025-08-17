'use client'

import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Leadola1', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/basit-lawal-9197a01a0/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:lawalbasitolamide@gmail.com', label: 'Email' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-700"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <p className="text-lg text-primary-600 dark:text-primary-400 font-medium">
              👋 Hello, I'm
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-dark-900 dark:text-white">
              Basit Lawal
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-dark-700 dark:text-dark-300">
              Mobile Developer
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-dark-600 dark:text-dark-400 max-w-3xl mx-auto leading-relaxed"
          >
            Crafting exceptional mobile experiences with React Native. 
            Specializing in performance optimization, clean architecture, and 
            delivering apps that users love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center space-x-8 text-center"
          >
            <div>
              <div className="text-2xl font-bold text-primary-600">3+</div>
              <div className="text-sm text-dark-600 dark:text-dark-400">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">3</div>
              <div className="text-sm text-dark-600 dark:text-dark-400">Apps Delivered</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">99%</div>
              <div className="text-sm text-dark-600 dark:text-dark-400">Client Satisfaction</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button  onClick={() =>
                window.open(
                  'https://drive.google.com/drive/folders/1jsQKJTmw_BrwgAsAPLw_Mbi9_tdNM07S?usp=sharing',
                  '_blank'
                )
              } className="btn-primary flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Download Resume</span>
            </button>
            <button onClick={()=>{
               const element = document.querySelector('#projects')
               if (element) {
                 element.scrollIntoView({ behavior: 'smooth' })
               }
            }} className="btn-secondary">
              View My Work
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center space-x-6"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400"
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2 text-dark-600 dark:text-dark-400">
          <span className="text-sm">Scroll Down</span>
          <ArrowDown className="w-6 h-6 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero 
'use client'

import { motion } from 'framer-motion'
import { Code, Smartphone, Zap, Users } from 'lucide-react'

const About = () => {
  const highlights = [
    { icon: Code, title: 'Clean Architecture', description: 'Scalable, testable codebases with clear boundaries and SOLID principles' },
    { icon: Smartphone, title: 'Mobile Excellence', description: 'Delightful UX, native performance, and platform-aware patterns' },
    { icon: Zap, title: 'Performance', description: 'Profiling, memory optimization, and frame-stable animations' },
    { icon: Users, title: 'Leadership', description: 'Mentorship, code reviews, and effective cross-functional collaboration' },
  ]

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white">About</h2>
          <p className="mt-4 text-lg md:text-xl text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            I'm Basit Lawal, a mobile developer focused on building fast, reliable, and elegant React Native apps for iOS and Android.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-dark-900 dark:text-white">A bit about me</h3>
            <p className="text-dark-700 dark:text-dark-300 leading-relaxed">
              With 3+ years delivering production-grade apps, I specialize in clean architecture, state management, complex navigation flows, offline-first strategies, and performance tuning.
            </p>
            <p className="text-dark-700 dark:text-dark-300 leading-relaxed">
              I enjoy working closely with design and product to ship features that feel effortless. I care about developer experience, reliability, accessibility, and maintainability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card p-6"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="text-lg font-semibold text-dark-900 dark:text-white">{item.title}</h4>
                <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 
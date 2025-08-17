'use client'

import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Mobile',
    skills: ['React Native', 'Expo', 'React Native CLI', 'Redux Toolkit', 'SQLite', 'APISAUCE'],
  },
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Cypress'],
  },
  {
    title: 'Backend',
    skills: ['Java', 'Spring Boot', 'SQL', 'REST APIs'],
  },
  {
    title: 'Process & Tools',
    skills: ['Agile', 'JIRA', 'Git', 'GitHub'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card p-6"
            >
              <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-sm bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 border border-primary-200 dark:border-primary-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills 
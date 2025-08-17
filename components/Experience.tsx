'use client'

import { motion } from 'framer-motion'

type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  summary?: string
  highlights: string[]
}

const experiences: ExperienceItem[] = [
  {
    role: 'React Native Developer',
    company: 'UNIQUE LANDUSE',
    location: 'Freiburg, Germany',
    period: 'Feb 2024 – Present',
    highlights: [
      'Participating in design and development of mobile apps for land-use management in forestry and environmental sectors',
      'Integrating forest data, geospatial analysis, and sustainable land management practices into user-friendly solutions',
      'Implementing API integrations to synchronize real-time data from forestry databases and other environmental systems',
      'Utilizing React Native CLI for seamless cross-platform performance on Android and iOS',
      'Conducting code reviews, testing, and debugging to maintain high-quality, scalable code',
      'Participating in Agile ceremonies (sprint planning, daily standups) to deliver milestones on time',
    ],
  },
  {
    role: 'React Native Developer',
    company: 'KL Healthcare Solution',
    location: 'Potsdam, Germany',
    period: 'Aug 2023 – Aug 2024',
    highlights: [
      'Developed EasyMedBox app for elderly users with medication reminders and adherence features',
      'Maintained codebase daily and tracked work using JIRA',
      'Integrated SQLite for local data storage and used APISAUCE for robust API communication',
      'Implemented scalable state management using Redux Toolkit',
    ],
  },
  {
    role: 'Software Developer Associate',
    company: 'NUPAT Technologies',
    location: 'Lagos, Nigeria',
    period: 'Jul 2022 – Sept 2022',
    highlights: [
      'Collaborated with software team to design and develop robust, scalable solutions',
      "Worked closely with UI/UX to enhance clients' web and mobile applications",
    ],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white text-center mb-16"
        >
          Work Experience
        </motion.h2>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-dark-700" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className={`md:grid md:grid-cols-2 gap-8 items-start ${idx % 2 === 0 ? '' : 'md:direction-rtl'}`}
              >
                <div className={`relative ${idx % 2 === 0 ? 'md:text-right' : ''} pb-2 md:pb-0`}>
                  <div className="hidden md:block absolute top-2 -translate-y-1/2 left-[calc(100%+0.75rem)] md:left-auto md:right-[calc(100%+0.75rem)] w-3 h-3 rounded-full bg-primary-600 border-4 border-white dark:border-dark-900" />
                  <h3 className="text-xl font-semibold text-dark-900 dark:text-white">{exp.role}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">{exp.company}</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{exp.location} • {exp.period}</p>
                </div>
                <div className="card p-6">
                  {exp.summary && (
                    <p className="text-dark-700 dark:text-dark-300">{exp.summary}</p>
                  )}
                  <ul className="mt-2 space-y-2 list-disc pl-5 text-dark-700 dark:text-dark-300">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience 
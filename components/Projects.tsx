'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'EasyMedBox App',
    description: 'A medication reminder app for elderly people, helping them manage their medication schedules and adherence.',
    image: '/images/easymedbox.jpeg',
    tech: ['React Native', 'Redux Toolkit', 'SQLite', 'APISAUCE', 'JIRA'],
    links: { github: '#', live: 'https://apps.apple.com/de/app/easymedbox-connect/id6476919242?l=en-GB' },
  },
  {
    title: 'UCollect App',
    description: 'A data collection app for forestry and climate projects, similar to KoboToolbox, enabling field researchers to collect environmental data.',
    image: '/images/ucollect.jpg',
    tech: ['React Native', 'React Native CLI', 'API Integration', 'Geospatial Data', 'Offline Support'],
    links: { github: '#', live: 'https://play.google.com/store/apps/details?id=com.mis_react_app&hl=en' },
  },
  {
    title: 'UCLASS App',
    description: 'Forest image classification app developed as part of Master Thesis for crowdsourced forest image analysis and classification.',
    image: '/images/uclas.jpeg',
    tech: ['React Native', 'Image Processing', 'Machine Learning', 'Forest Sciences', 'Academic Research'],
    links: { github: '#', live: 'https://www.youtube.com/shorts/vFtGZrFSs0g' },
  },
]

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white text-center mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-52 w-full">
                <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-dark-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs bg-gray-100 dark:bg-dark-700 text-dark-700 dark:text-dark-300 border border-gray-200 dark:border-dark-600">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <a href={project.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <ExternalLink className="w-4 h-4" /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects 
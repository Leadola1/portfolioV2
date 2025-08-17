'use client'

import { Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-dark-600 dark:text-dark-400">© {new Date().getFullYear()} Basit Lawal. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/abasitlawal" target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/abasitlawal" target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:lawalbasitolamide@gmail.com" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 text-dark-600 dark:text-dark-400">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer 
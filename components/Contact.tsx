'use client'

import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'

const Contact = () => {
  const email = 'lawalbasitolamide@gmail.com'

  const openMail = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)
    const subject = encodeURIComponent(String(formData.get('subject') || 'Hello Basit'))
    const body = encodeURIComponent(String(formData.get('message') || ''))
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-dark-800/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white">Let's work together</h2>
          <p className="mt-4 text-dark-600 dark:text-dark-400">Have an idea or role in mind? I’d love to hear about it.</p>
          <div className="mt-4 text-sm text-dark-600 dark:text-dark-400">
            <p>Basit Lawal • Sundgauallee 46, Freiburg, Germany</p>
            <p>Phone: (+49) 157 3334 6027</p>
          </div>
        </motion.div>

        <div className="card p-6">
          <form onSubmit={openMail} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-dark-700 dark:text-dark-300">Subject</label>
              <input name="subject" className="w-full rounded-lg border border-gray-200 dark:border-dark-600 bg-white dark:bg-dark-800 px-4 py-2 outline-none focus:ring-2 focus:ring-primary-500" placeholder="Project inquiry" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-dark-700 dark:text-dark-300">Message</label>
              <textarea name="message" rows={5} className="w-full rounded-lg border border-gray-200 dark:border-dark-600 bg-white dark:bg-dark-800 px-4 py-2 outline-none focus:ring-2 focus:ring-primary-500" placeholder="Tell me about your project, timeline, and goals." />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400">
                <Mail className="w-5 h-5" /> {email}
              </a>
              <button type="submit" className="btn-primary inline-flex items-center gap-2">
                <Send className="w-5 h-5" /> Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact 
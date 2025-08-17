'use client'

import { GraduationCap, BadgeCheck, Languages } from 'lucide-react'

const Education = () => {
  return (
    <section id="education" className="py-24 bg-white dark:bg-dark-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white text-center mb-12">Education</h2>

        <div className="space-y-8">
          <div className="card p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white">Albert-Ludwigs-Universität Freiburg</h3>
                <p className="text-dark-600 dark:text-dark-400">M.Sc. Forest Sciences</p>
              </div>
              <div className="text-sm text-dark-500 dark:text-dark-400">Freiburg, Germany • Oct 2022 – Apr 2025</div>
            </div>
            <ul className="mt-3 list-disc pl-5 text-dark-700 dark:text-dark-300 space-y-1">
              <li>Master Thesis: Development of a Mobile App for Crowdsourced Forest Image Classification</li>
              <li>Overview of UCLASS app developed as part of my Master Thesis</li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white">Federal University of Agriculture, Abeokuta</h3>
                <p className="text-dark-600 dark:text-dark-400">B.Sc. Forestry and Wildlife Management</p>
              </div>
              <div className="text-sm text-dark-500 dark:text-dark-400">Ogun State, Nigeria • Nov 2014 – Jan 2020</div>
            </div>
            <p className="mt-3 text-dark-700 dark:text-dark-300">Grade: 1.6/1.0 (90%) – Top 1%, First Class</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education 
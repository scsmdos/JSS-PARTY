import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaSearch } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import SectionWrapper from '../components/SectionWrapper'

const allNews = [
  {
    id: 1, category: 'Youth', date: 'April 20, 2026',
    title: "JSS Youth Empowerment: Training 50,000 Leaders for a Better Jharkhand",
    excerpt: 'Jharkhand Seva Shakti unveils a massive plan to provide personality development and leadership training to youth in rural districts.',
    img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
    featured: true,
  },
  {
    id: 2, category: 'Education', date: 'April 18, 2026',
    title: "Savitribai Phule Pathshala: JSS to Launch 100 Free Digital Learning Centers",
    excerpt: 'Under our new educational initiative, underprivileged children in tribal areas will receive access to high-quality digital learning.',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    featured: false,
  },
  {
    id: 3, category: 'Health', date: 'April 15, 2026',
    title: 'Seva Shakti Health Mission: 500 Free Medical Camps Across Jharkhand',
    excerpt: 'JSS coordination teams to organize weekly health checkups and provide free medicines in remote blocks starting next month.',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80',
    featured: false,
  },
  {
    id: 4, category: 'Environment', date: 'April 12, 2026',
    title: 'Prakriti Raksha Abhiyan: JSS Volunteers Plant 1 Million Saplings',
    excerpt: 'A massive environmental drive to protect Jharkhand\'s green cover and promote nature conservation among the general public.',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    featured: false,
  },
  {
    id: 5, category: 'Social Welfare', date: 'April 10, 2026',
    title: "Nasha Mukt Jharkhand: JSS Leads State-wide De-addiction Campaign",
    excerpt: 'A grassroots movement to raise awareness against drug abuse and provide rehabilitation support to affected youth.',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    featured: false,
  },
  {
    id: 6, category: 'Youth', date: 'April 05, 2026',
    title: 'Spirituality & Mental Health: Workshops for Inner Development',
    excerpt: 'JSS introduces mental health and spiritual wellness programs to help individuals achieve holistic success in life.',
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    featured: false,
  },
]

const categories = ['All', 'Social Welfare', 'Education', 'Environment', 'Health', 'Youth']

export default function News() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = allNews.filter((n) => {
    const matchCat = filter === 'All' || n.category === filter
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <main>
      <PageHero
        title="News & Blog"
        subtitle="Latest updates, stories and social initiatives from Jharkhand Seva Shakti."
        breadcrumb={[{ label: 'News & Blog' }]}
      />

      <SectionWrapper className="bg-white !py-8 md:!py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter Bar: Centered on Mobile */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
            <div className="flex w-full overflow-x-auto pb-4 scrollbar-hide md:pb-0 md:w-auto">
              <div className="flex flex-nowrap gap-2 min-w-max">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`font-heading font-semibold text-[10px] sm:text-[11px] px-5 py-2 rounded-md border-2 transition-all whitespace-nowrap ${
                      filter === cat
                        ? 'bg-maroon text-white border-maroon shadow-md'
                        : 'border-gray-100 text-gray-500 hover:border-maroon-400 hover:text-maroon'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative w-full md:w-auto flex justify-center">
              <FaSearch className="absolute left-6 md:left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
              <input
                type="text"
                placeholder="Search news..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-input pl-12 md:pl-9 py-2 w-full md:w-64 text-sm rounded-md shadow-sm border-gray-100 placeholder:text-gray-300"
              />
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:border-gold/30 transition-all flex flex-col group"
              >
                <Link to={`/news/${n.id}`} className="relative overflow-hidden h-44 block">
                  <img
                    src={n.img}
                    alt={n.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-maroon text-white font-body font-bold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider">
                      {n.category}
                    </span>
                    {n.featured && (
                      <span className="bg-gold text-maroon-dark font-body font-bold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-body text-gray-400 text-[10px] uppercase mb-2">{n.date}</p>
                  <Link to={`/news/${n.id}`} className="hover:text-gold transition-colors">
                    <h3 className="font-heading font-bold text-maroon text-base leading-tight mb-3 line-clamp-2">
                      {n.title}
                    </h3>
                  </Link>
                  <p className="font-body text-gray-500 text-xs leading-relaxed mb-5 line-clamp-2">{n.excerpt}</p>
                  <Link to={`/news/${n.id}`} className="mt-auto font-heading font-bold text-gold text-xs inline-flex items-center gap-1 hover:gap-2 transition-all">
                    READ MORE <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="font-body text-gray-400 text-lg">No articles found. Try a different filter.</p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </main>
  )
}


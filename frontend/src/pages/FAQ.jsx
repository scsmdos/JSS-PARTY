import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaSearch } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import SectionWrapper from '../components/SectionWrapper'

const faqData = [
  {
    category: 'Membership',
    items: [
      { q: 'How do I join Jharkhand Seva Shakti?', a: 'You can join by filling out the volunteer application form on our "Join Us" page. After submission, our team will reach out to guide you on our social service initiatives.' },
      { q: 'Is there any registration fee?', a: 'Joining Jharkhand Seva Shakti is completely free. We are a volunteer-driven organization dedicated to social welfare.' },
      { q: 'Who is eligible to join?', a: 'Any resident of Jharkhand or individual who wishes to serve the state, aged 18 years or above, who believes in our values of holistic development and social reform can join.' },
      { q: 'What kind of work do volunteers do?', a: 'Volunteers participate in health camps, de-addiction awareness, nature conservation, and personality development programs across the state.' },
    ],
  },
  {
    category: 'Donation',
    items: [
      { q: 'How can I support your social causes?', a: 'You can support us through direct donations or by sponsoring specific events like health camps or educational drives. Visit our Donate page for details.' },
      { q: 'Is my donation tax deductible?', a: 'Yes, donations to Jharkhand Seva Shakti are eligible for tax benefits under applicable laws. You will receive an official receipt for every contribution.' },
      { q: 'How are the funds utilized?', a: '100% of the donations go towards our social welfare projects, including purchasing medical supplies for camps, educational materials, and environmental awareness tools.' },
    ],
  },
  {
    category: 'Social Work',
    items: [
      { q: 'Can I suggest a new social initiative?', a: 'Absolutely! We encourage members to bring local issues to our attention. You can propose new projects through your district coordination center.' },
      { q: 'How do I organize a health camp in my village?', a: 'Contact our state office or use the request form in the volunteer portal. Our team will coordinate with you to provide medical staff and resources.' },
      { q: 'Are there programs for youth leadership?', a: 'Yes, we run regular leadership training and personality development workshops specifically designed for the youth of Jharkhand.' },
    ],
  },
  {
    category: 'General',
    items: [
      { q: 'What is your stance on social equality?', a: 'Jharkhand Seva Shakti stands for equality, justice, and dignity for every individual. We work to empower the marginalized sections of our society.' },
      { q: 'How do I report a local social issue?', a: 'You can submit details via the Contact page or call our Seva Helpline. We will work with local authorities to address the matter.' },
      { q: 'Where are your offices located?', a: 'Our head office is in Jharkhand, with regional coordination centers in Ranchi and other major districts.' },
    ],
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'border-gold/50 shadow-gold/10 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className={`font-heading font-semibold text-base transition-colors duration-300 ${open ? 'text-maroon-700' : 'text-gray-800'}`}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${open ? 'bg-gold text-maroon-dark' : 'bg-gray-100 text-gray-500'}`}
        >
          <FaChevronDown className="text-xs" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-gray-100">
              <p className="font-body text-gray-600 text-sm leading-relaxed pt-4">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...faqData.map((f) => f.category)]

  const filteredCategories = faqData
    .filter((cat) => activeCategory === 'All' || cat.category === activeCategory)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.q.toLowerCase().includes(search.toLowerCase()) ||
          item.a.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((cat) => cat.items.length > 0)

  return (
    <main>
      <PageHero
        title="FAQ & Support"
        subtitle="Find quick answers to the most common questions about Jharkhand Seva Shakti."
        breadcrumb={[{ label: 'FAQ & Support' }]}
      />

      <SectionWrapper className="bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {/* Search */}
          <div className="relative mb-8">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="form-input pl-10 py-2.5 text-sm rounded-md shadow-sm"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-heading font-semibold text-xs px-5 py-2 rounded-md border-2 transition-all ${
                  activeCategory === cat
                    ? 'bg-maroon-600 text-white border-maroon-600 shadow-maroon'
                    : 'border-gray-100 text-gray-500 hover:border-maroon-400 hover:text-maroon-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          {filteredCategories.length > 0 ? (
            <div className="space-y-6">
              {filteredCategories.map((cat) => (
                <div key={cat.category}>
                  <h2 className="font-heading font-bold text-maroon-700 text-base mb-3 flex items-center gap-3">
                    {cat.category}
                    <span className="h-px flex-1 bg-gold/20" />
                  </h2>
                  <div className="space-y-2">
                    {cat.items.map((item, i) => (
                      <FAQItem key={i} q={item.q} a={item.a} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="font-body text-gray-400 text-sm">No results found.</p>
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 p-6 bg-gray-50 rounded-lg text-center border border-gray-100">
            <h3 className="font-heading font-bold text-maroon text-lg mb-2">Still have questions?</h3>
            <p className="font-body text-gray-600 text-xs mb-6">Our team is ready to help you.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+918967786752" className="btn-primary py-2 px-5 text-xs">📞 Helpline</a>
              <a href="mailto:support@jharkhnadsevashakti.org" className="btn-outline py-2 px-5 text-xs">
                ✉️ Email Support
              </a>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  )
}


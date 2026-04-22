import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import SectionWrapper from '../components/SectionWrapper'
import aboutImg from '../assets/about.png'
import logo from '../assets/logo.png'

const ideology = [
  'Holistic Development',
  'Health & Wellness',
  'Social Reform',
  'Nature Conservation',
  'Women Empowerment',
  'Youth Leadership',
  'Rights Awareness',
  'Public Advocacy',
]

export default function About() {
  return (
    <main>
      <PageHero
        title="About Jharkhand Seva Shakti"
        subtitle="Dedicated to the holistic development of every individual and the state of Jharkhand."
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* ── Our Story ── */}
      <SectionWrapper className="bg-white !py-8 md:!py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col justify-center"
          >
            <span className="font-body text-maroon-600 font-bold tracking-[3px] uppercase text-xs">Our Mission</span>
            <h2 className="font-heading text-[22px] sm:text-2xl md:text-3xl lg:text-4xl font-bold text-maroon-700 mt-3 whitespace-nowrap">
              Serving the Soul of <span className="text-gold">Jharkhand.</span>
            </h2>
            <div className="w-16 h-1 bg-gold mt-2 mb-6 rounded-full" />
            
            <div className="font-body text-gray-700 text-sm md:text-base leading-relaxed space-y-4">
              <p>
                Jharkhand Seva Shakti was founded with a vision to transform our society through holistic development. We believe that a strong state is built on healthy, educated, and morally upright individuals.
              </p>
              <p>
                Our organization is committed to a <span className="text-maroon-800 font-bold">People-First</span> strategy. From promoting physical and spiritual health to ensuring social justice, we are here to serve.
              </p>
              <p className="border-l-4 border-gold pl-5 font-semibold py-2 italic text-maroon-800 bg-slate-50/80 rounded">
                "We build a Jharkhand where every person thrives with dignity."
              </p>
              <p>
                Join us in our journey to protect nature, empower women and youth, and build a corruption-free society through awareness and leadership.
              </p>
            </div>
            
            <div className="mt-8">
              <Link to="/vision" className="btn-primary">
                Our Objectives <FaArrowRight className="ml-3 text-[10px]" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative order-first lg:order-last"
          >
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-maroon-800 rounded flex items-center justify-center shadow-xl z-10 p-4 border-2 border-white">
              <img src={logo} alt="JSS Logo" className="w-full h-full object-contain" width="80" height="80" decoding="async" />
            </div>
            <div className="overflow-hidden rounded shadow-2xl border-4 md:border-8 border-white">
              <img
                src={aboutImg}
                alt="Leadership"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Core Ideology */}
      <SectionWrapper className="bg-gray-50 !py-8 md:!py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="font-body text-maroon-600 font-bold tracking-[3px] uppercase text-xs">Our Pillars</span>
            <h2 className="section-title mt-2">Core Ideology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ideology.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 bg-white p-5 rounded-xl shadow-sm border border-transparent hover:border-gold/30 transition-all"
              >
                <FaCheckCircle className="text-gold text-base flex-shrink-0" />
                <span className="font-heading font-bold text-maroon-800 text-sm leading-tight">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <section className="bg-maroon-50 py-20 text-center border-y border-maroon-light">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-maroon-800 mb-4 whitespace-nowrap">Be a Part of Our Mission</h2>
          <p className="font-body text-maroon-700/80 mb-8 font-medium">Join thousands of volunteers who are building a stronger Jharkhand with Seva Shakti.</p>
          <Link to="/member/login" className="btn-primary">
            Join the Movement
          </Link>
        </div>
      </section>
    </main>
  )
}

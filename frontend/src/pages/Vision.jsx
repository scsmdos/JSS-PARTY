import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SectionWrapper from '../components/SectionWrapper'

const visionPoints = [
  { icon: '👤', title: 'Holistic Development', desc: 'Focusing on the physical, mental, emotional, and spiritual growth of every individual through health awareness and education.' },
  { icon: '🌱', title: 'Nature Conservation', desc: 'Protecting our environment and wildlife while fostering youth development through sports and outdoor activities.' },
  { icon: '👩‍🦰', title: 'Empowerment', desc: 'Dedicated cells for women and youth to address their specific challenges and unlock their full potential.' },
  { icon: '🗳️', title: 'Political Awareness', desc: 'Educating citizens about political processes to ensure the selection of capable and honest leadership.' },
  { icon: '🎓', title: 'Leadership Training', desc: 'Nurturing the next generation of leaders to serve as Mukhiyas, MLAs, and MPs with integrity.' },
  { icon: '⚖️', title: 'Rights Awareness', desc: 'Empowering people with knowledge of their constitutional and governmental rights to ensure justice for all.' },
  { icon: '📢', title: 'Public Advocacy', desc: 'Holding representatives accountable through peaceful protest and raising a strong voice for public interests.' },
  { icon: '🌍', title: 'Social Action', desc: 'Organizing peaceful movements and demonstrations to address critical state and social issues.' },
]

const missionPillars = [
  { no: '01', title: 'Character Building', desc: 'Instilling good values and positive thoughts to create a society free from discrimination and addiction.' },
  { no: '02', title: 'Knowledge Expansion', desc: 'Spreading social, moral, and spiritual wisdom alongside formal academic education.' },
  { no: '03', title: 'Social Responsibility', desc: 'Inspiring a sense of accountability towards the state and active participation in nation-building.' },
  { no: '04', title: 'Healthy Society', desc: 'Campaigning against drug abuse and promoting holistic well-being through health camps and awareness.' },
]

export default function Vision() {
  return (
    <main>
      <PageHero
        title="Vision & Mission"
        subtitle="Our blueprint for personality development, social awareness and a stronger Jharkhand."
        breadcrumb={[{ label: 'Vision & Mission' }]}
      />

      {/* Vision Statement */}
      <SectionWrapper className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="font-body text-gold font-bold tracking-[3px] uppercase text-[10px]">Our Core Objectives</span>
            <h2 className="font-heading text-2xl md:text-3xl font-black text-maroon-800 mt-2">Vision for the People</h2>
            <div className="mt-8 p-10 rounded-2xl bg-maroon-50 border border-maroon-light relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-maroon-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <p className="font-heading text-lg md:text-xl font-medium leading-relaxed italic text-maroon-800 relative z-10">
                "To work for the holistic development of every individual and society, ensuring health, education, and moral values reach every corner of Jharkhand."
              </p>
              <div className="w-12 h-0.5 bg-gold mx-auto my-4 rounded-full opacity-50" />
              <p className="font-body font-bold text-gold text-[10px] uppercase tracking-[2px] relative z-10">— Jharkhand Seva Shakti Objectives</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visionPoints.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-8 bg-slate-50/50 rounded-lg border border-slate-100 hover:border-gold/30 hover:shadow-xl transition-all"
              >
                <div className="text-3xl mb-4 opacity-80">{v.icon}</div>
                <h3 className="font-heading font-black text-maroon-800 text-sm uppercase tracking-wider mb-2">{v.title}</h3>
                <p className="font-body text-slate-500 text-[11px] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Mission Pillars */}
      <SectionWrapper className="bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-body text-gold font-bold tracking-[3px] uppercase text-[10px]">Mission Pillars</span>
            <h2 className="font-heading text-2xl md:text-3xl font-black text-maroon-800 mt-2">Our Foundation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missionPillars.map((p, i) => (
              <motion.div
                key={p.no}
                className="flex gap-6 bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:border-gold/20 transition-all"
              >
                <span className="font-heading font-black text-4xl text-gold/20 flex-shrink-0">{p.no}</span>
                <div>
                  <h3 className="font-heading font-black text-maroon-800 text-base mb-2 uppercase tracking-tight">{p.title}</h3>
                  <p className="font-body text-slate-500 text-[11px] leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 100-Day Plan CTA */}
      <SectionWrapper className="bg-maroon-50 border-t border-maroon-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="font-body text-gold font-bold tracking-[4px] uppercase text-[10px]">Join the Movement</span>
          <h2 className="font-heading text-2xl md:text-3xl font-black text-maroon-800 mt-2 mb-4">Our Action Items</h2>
          <p className="font-body text-slate-600 text-xs md:text-sm mb-10 leading-relaxed max-w-2xl mx-auto font-medium">
            We are committed to immediate action on social reforms, environment protection, and leadership training across Jharkhand.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {['Health Camps', 'Clean Earth', 'Youth Sports', 'Leadership'].map((item) => (
              <div key={item} className="bg-white p-6 rounded-md border border-maroon-light shadow-sm flex items-center justify-center min-h-[100px]">
                <p className="font-heading font-black text-maroon-800 text-[10px] uppercase tracking-wider">{item}</p>
              </div>
            ))}
          </div>
          <Link to="/member/login" className="inline-flex items-center justify-center bg-maroon-800 text-white font-heading font-bold text-[10px] uppercase tracking-[2px] px-10 py-4 rounded-md hover:bg-maroon transition-all shadow-xl">
            Become a Volunteer
          </Link>
        </div>
      </SectionWrapper>
    </main>
  )
}



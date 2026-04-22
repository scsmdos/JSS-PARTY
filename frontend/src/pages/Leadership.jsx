import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTwitter, FaFacebookF, FaInstagram, FaTimes } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import SectionWrapper from '../components/SectionWrapper'

import l1 from '../assets/Dr Abhishek kr Singh.jpeg'
import l2 from '../assets/Meenakshi Singh.jpeg'
import l3 from '../assets/Ashawani Singh.jpeg'
import l4 from '../assets/Bhrigu Ram.jpeg'
import l5 from '../assets/Indrajit Singh.jpeg'
import l6 from '../assets/Tariq Anwar.jpeg'
import l7 from '../assets/Zaiki Ahmed.jpeg'
import l8 from '../assets/Binod Yadav.jpeg'
import l9 from '../assets/Vivek Kumar.jpeg'
import l10 from '../assets/Yogesh Singh.jpeg'
import l11 from '../assets/Mr. Abhimanyu Singh.jpeg'

const leaders = [
  {
    name: 'Dr. Abhishek Singh',
    role: 'Convenor',
    state: 'Jharkhand',
    years: '12+ years in Medical Service',
    img: l1,
    bio: 'Dr. Abhishek Singh is the Convenor of JSS. He is dedicated to bringing healthcare awareness and free medical services to the remote areas of Jharkhand. His vision is a disease-free and healthy state.',
    achievements: ['Led 100+ Health Camps', 'Medical awareness pioneer', 'Healthcare accessibility advocate', 'Social service awardee'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Vinod Yadav',
    role: 'President',
    state: 'Jharkhand',
    years: '16+ years in Public Service',
    img: l8,
    bio: 'Mr. Vinod Yadav is a dedicated social worker with years of experience in grass-root level mobilization in Jharkhand. He focuses on community development and social justice for all sections of society.',
    achievements: ['Grass-root organizer', 'Community development lead', 'Public service veteran', 'Social justice advocate'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Yogesh Singh',
    role: 'Executive President',
    state: 'Jharkhand',
    years: '15+ years in Financial Management',
    img: l10,
    bio: 'Mr. Yogesh Singh manages the executive operations and resources of JSS. His leadership ensures that the organization\'s goals are met with efficiency and transparency for the welfare of Jharkhand.',
    achievements: ['Executive operations lead', 'Resource management expert', 'Transparency advocate', 'Strategic planning member'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Indrajeet Singh',
    role: 'State Vice President',
    state: 'Jharkhand',
    years: '9+ years in Youth Mobilization',
    img: l5,
    bio: 'Mr. Indrajeet Singh is a dynamic youth leader focused on channelizing the energy of Jharkhand\'s youth into social service and sports. He leads our personality development workshops for students.',
    achievements: ['Youth sports organizer', 'Student mentor', 'Skill training lead', 'Digital literacy pioneer'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Tariq Anwar',
    role: 'State Vice President',
    state: 'Jharkhand',
    years: '15+ years in Social Harmony',
    img: l6,
    bio: 'Mr. Tariq Anwar leads the minority outreach with a focus on education and social harmony. He has been instrumental in promoting communal unity and ensuring educational opportunities for all.',
    achievements: ['Harmony promote advocate', 'Educational outreach lead', 'Community unity builder', 'Social integration expert'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Vivek Singh',
    role: 'General Secretary',
    state: 'Jharkhand',
    years: '8+ years in Digital Communication',
    img: l9,
    bio: 'Mr. Vivek Singh manages the essential communications and strategic planning of JSS. He is responsible for spreading the vision of Jharkhand Seva Shakti through effective organizational management.',
    achievements: ['Strategic strategy head', 'Organizational pioneer', 'Tech for good advocate', 'Content communication expert'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Ashwini Singh',
    role: 'Secretary',
    state: 'Jharkhand',
    years: '14+ years in Administration',
    img: l3,
    bio: 'Mr. Ashwini Singh manages the administrative and strategic operations of JSS Jharkhand. His expertise in organizational management has been key to the rapid expansion of our units in all 24 districts.',
    achievements: ['Strategic planning lead', 'Organizational growth expert', 'District coordination head', 'Policy implementation specialist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Bhrigu Ram',
    role: 'Organization Minister',
    state: 'Jharkhand',
    years: '18+ years in Social Equality',
    img: l4,
    bio: 'Mr. Bhrigu Ram works tirelessly for the upliftment of marginalized communities in Jharkhand. He ensures that our social welfare programs reach the most vulnerable sections of society with dignity.',
    achievements: ['Champion of social justice', 'Marginalized community lead', 'Welfare scheme coordinator', 'Equality advocate'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: "Dr. Meenakshi Singh",
    role: "President, Women's Wing",
    state: 'Jharkhand',
    years: '10+ years in Women Empowerment',
    img: l2,
    bio: 'Dr. Meenakshi Singh is a strong advocate for women\'s rights and empowerment. Under her leadership, the JSS Women Wing has launched multiple initiatives for skill development and safety awareness across Jharkhand.',
    achievements: ['Empowered 5000+ Women', 'Skill development leader', 'Safety awareness pioneer', 'Women rights activist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Zaiki Ahmad',
    role: 'President, Youth Wing',
    state: 'Jharkhand',
    years: '20+ years in Social Strategy',
    img: l7,
    bio: 'Mr. Zaiki Ahmad leads the Youth Wing with a focus on mobilizing the next generation for social change. His strategic guidance helps the organization navigate complex challenges while maintaining its core values.',
    achievements: ['Youth mobilization lead', 'Social strategy expert', 'Policy guide', 'Values guardian'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Abhimanyu Singh',
    role: 'Media In-Charge',
    state: 'Jharkhand',
    years: '10+ years in Media & Communication',
    img: l11,
    bio: 'Mr. Abhimanyu Singh is the Media In-Charge of JSS. He is responsible for managing the organization\'s public relations and ensuring that the message of Jharkhand Seva Shakti reaches every corner of the state.',
    achievements: ['Public relations expert', 'Media strategy lead', 'Digital outreach coordinator', 'Communication specialist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
]

export default function Leadership() {
  const [selected, setSelected] = useState(null)

  return (
    <main className="bg-slate-50">
      <PageHero
        title="Our Leadership"
        subtitle="The visionaries leading Jharkhand Seva Shakti towards a prosperous state."
        breadcrumb={[{ label: 'Leadership' }]}
      />

      <SectionWrapper className="bg-slate-50 relative pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-body text-gold font-bold tracking-[4px] uppercase text-xs">The Pillars of JSS</span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-maroon-800 mt-2">National & State Leadership</h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded" />
            <p className="mt-6 text-slate-500 font-body max-w-2xl mx-auto text-sm md:text-base italic leading-relaxed">
              "True leadership is not about power; it's about the responsibility to empower others for the welfare of the soil."
            </p>
          </div>

          {/* Responsive Leadership Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
            {leaders.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                onClick={() => setSelected(leader)}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-gold hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
              >
                <div className="relative h-80 overflow-hidden bg-slate-100">
                  <img 
                    src={leader.img} 
                    alt={leader.name} 
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${leader.name === 'Mr. Vinod Yadav' ? 'object-[center_5%]' : 'object-top'}`} 
                    loading="lazy" 
                    decoding="async" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6 text-center flex-grow flex flex-col items-center">
                  <h3 className="font-heading font-extrabold text-maroon-800 text-lg mb-1">{leader.name}</h3>
                  <p className="font-body text-gold text-xs font-bold uppercase tracking-widest">{leader.role}</p>
                  <div className="w-8 h-0.5 bg-gold/30 mx-auto my-3 group-hover:w-16 transition-all duration-500" />
                  <p className="text-sm text-slate-500 font-body italic leading-relaxed line-clamp-2 px-2">
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Leader Modal - Unified for both desktop/mobile details */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-maroon-950/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded shadow-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 relative h-64 md:h-auto">
                <img src={selected.img} alt={selected.name} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 md:hidden" />
                <div className="absolute bottom-6 left-6 md:hidden">
                  <h2 className="font-heading font-bold text-white text-2xl">{selected.name}</h2>
                  <p className="font-body text-gold text-xs font-bold uppercase tracking-widest">{selected.role}</p>
                </div>
              </div>
              
              <div className="md:w-3/5 p-8 md:p-12 overflow-y-auto relative">
                <button 
                  onClick={() => setSelected(null)} 
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-maroon-light hover:text-maroon transition-all z-10"
                >
                  <FaTimes />
                </button>

                <div className="hidden md:block mb-8">
                  <span className="font-body text-gold font-bold tracking-[3px] uppercase text-xs mb-2 block">{selected.name} • Profile</span>
                  <h2 className="font-heading font-black text-maroon-dark text-3xl mb-1">{selected.name}</h2>
                  <p className="font-body text-maroon-600/70 text-sm font-bold uppercase tracking-widest">{selected.role}</p>
                  <div className="w-12 h-1 bg-gold mt-4 rounded" />
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="font-heading font-black text-maroon-800 text-xs uppercase tracking-[2px] mb-4 flex items-center gap-2">
                       Biography
                    </h4>
                    <p className="font-body text-slate-600 leading-relaxed text-sm md:text-base">
                      {selected.bio}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-heading font-black text-maroon-800 text-xs uppercase tracking-[2px] mb-4">
                      Key Contributions
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selected.achievements.map((a, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                          <span className="font-body text-slate-700 text-xs font-semibold">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-4">
                      <a href={selected.social.twitter} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-500 transition-all"><FaTwitter /></a>
                      <a href={selected.social.fb} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-100 hover:text-blue-800 transition-all"><FaFacebookF /></a>
                      <a href={selected.social.ig} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-pink-50 hover:text-pink-600 transition-all"><FaInstagram /></a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}


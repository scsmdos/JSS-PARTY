import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTwitter, FaFacebookF, FaInstagram, FaTimes, FaQuoteLeft, FaArrowRight } from 'react-icons/fa'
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
import l12 from '../assets/Suraj singh-Publicity Minister.jpeg'
import l13 from '../assets/Rahul Ojha-Campaigner.jpeg'
import l14 from '../assets/Mr. Dilip Prasad – Secretary.jpeg'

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
    name: 'Mr. Yogesh Singh',
    role: 'President',
    state: 'Jharkhand',
    years: '15+ years in Financial Management',
    img: l10,
    bio: 'Mr. Yogesh Singh manages the executive operations and resources of JSS. His leadership ensures that the organization\'s goals are met with efficiency and transparency for the welfare of Jharkhand.',
    achievements: ['Executive operations lead', 'Resource management expert', 'Transparency advocate', 'Strategic planning member'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Vinod Yadav',
    role: 'Executive President',
    state: 'Jharkhand',
    years: '16+ years in Public Service',
    img: l8,
    bio: 'Mr. Vinod Yadav is a dedicated social worker with years of experience in grass-root level mobilization in Jharkhand. He focuses on community development and social justice for all sections of society.',
    achievements: ['Grass-root organizer', 'Community development lead', 'Public service veteran', 'Social justice advocate'],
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
    role: "Treasurer",
    state: 'Jharkhand',
    years: '10+ years in Financial Administration',
    img: l2,
    bio: 'Dr. Meenakshi Singh is a strong advocate for organizational transparency and financial integrity. Under her guidance, the JSS has streamlined its resource management and welfare funding.',
    achievements: ['Financial management expert', 'Resource allocation lead', 'Organizational integrity pioneer', 'Welfare fund coordinator'],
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
    name: 'Mr. Suraj Singh',
    role: 'National President',
    state: 'Jharkhand',
    years: '10+ years in Media & PR',
    img: l12,
    bio: 'Mr. Suraj Singh is responsible for the publicity and outreach of JSS. He works to ensure that the vision and activities of the organization reach every citizen through various media channels.',
    achievements: ['Media outreach head', 'Public relations expert', 'Awareness campaign leader', 'Communication strategist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Rahul Ojha',
    role: 'Campaigner',
    state: 'Jharkhand',
    years: '7+ years in Ground Mobilization',
    img: l13,
    bio: 'Mr. Rahul Ojha is a dedicated campaigner who focuses on ground-level mobilization and community engagement. He plays a vital role in organizing events and campaigns across the state.',
    achievements: ['Field campaign lead', 'Community mobilizer', 'Event coordination expert', 'Ground-level activist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Dilip Prasad',
    role: 'Secretary',
    state: 'Jharkhand',
    years: '12+ years in Administration',
    img: l14,
    bio: 'Mr. Dilip Prasad serves as a Secretary, managing administrative tasks and ensuring smooth coordination between different wings of JSS. His organizational skills are vital for the efficiency of our missions.',
    achievements: ['Administrative coordinator', 'Operational manager', 'Organizational lead', 'Strategy implementation head'],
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

      <section className="bg-slate-50 relative pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-body text-gold font-bold tracking-[4px] uppercase text-xs">The Pillars of JSS</span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-maroon-800 mt-2">National & State Leadership</h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded" />
            <p className="mt-6 text-slate-500 font-body max-w-2xl mx-auto text-sm md:text-base italic leading-relaxed">
              "True leadership is not about power; it's about the responsibility to empower others for the welfare of the soil."
            </p>
          </div>

          {/* Mobile Leadership Stacking (Sticky Effect) */}
          <div className="md:hidden -mx-4 -mt-8">
            {leaders.map((leader, i) => (
              <div 
                key={leader.name} 
                className="sticky top-0 h-[100dvh] w-full overflow-hidden px-[10px]"
                style={{ zIndex: i }}
              >
                <div className="relative h-full w-full">
                  <img 
                    src={leader.img} 
                    alt={leader.name} 
                    className={`w-full h-full object-cover ${leader.name === 'Mr. Vinod Yadav' ? 'object-[center_25%]' : 'object-top'}`} 
                  />
                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />
                  
                  {/* Content at Bottom - Matching Screenshot Style */}
                  <div className="absolute inset-x-0 bottom-0 bg-white p-6 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] border-t-[3px] border-gold">
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="text-left"
                    >
                      <h3 className="font-heading font-black text-maroon-900 text-2xl leading-tight mb-1">{leader.name}</h3>
                      <p className="font-body text-gold text-[10px] font-black uppercase tracking-[2.5px] mb-4">{leader.role}</p>
                      
                      <div className="relative flex gap-3">
                        <div className="shrink-0 pt-1">
                          <FaQuoteLeft className="text-gold/20 text-3xl" />
                        </div>
                        <p className="font-body text-gray-700 text-sm italic leading-relaxed py-1 line-clamp-3">
                          "{leader.bio}"
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Leadership Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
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
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${leader.name === 'Mr. Vinod Yadav' ? 'object-[center_25%]' : 'object-top'}`} 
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
      </section>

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


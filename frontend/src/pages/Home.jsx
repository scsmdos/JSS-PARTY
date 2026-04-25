import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import {
  FaGraduationCap, FaHeartbeat, FaBriefcase, FaSeedling, FaFemale, FaShieldAlt,
  FaArrowRight, FaQuoteLeft, FaPlay, FaUsers, FaFlag, FaMapMarkedAlt, FaAward,
  FaTimes, FaTwitter, FaFacebookF, FaInstagram
} from 'react-icons/fa'
import { GiLotus } from 'react-icons/gi'
import logo from '../assets/logo.png'

import HeroSlider from '../components/HeroSlider'
import SectionWrapper from '../components/SectionWrapper'
import SankalpCarousel from '../components/SankalpCarousel'

import l1 from '../assets/Dr Abhishek kr Singh.jpeg'
import l2 from '../assets/Meenakshi Singh.jpeg'
import l3 from '../assets/Ashawani Singh.jpeg'
import l4 from '../assets/Bhrigu Ram.jpeg'
import l5 from '../assets/Indrajit Singh.jpeg'
import l6 from '../assets/Tariq Anwar.jpeg'
import l7 from '../assets/Zaiki Ahmed.jpeg'
import aboutImg from '../assets/about.png'
import vidhanSabha from '../assets/vidhan-sabha.png'
import l8 from '../assets/Binod Yadav.jpeg'
import l9 from '../assets/Vivek Kumar.jpeg'
import l10 from '../assets/Yogesh Singh.jpeg'
import l11 from '../assets/Mr. Abhimanyu Singh.jpeg'
import l12 from '../assets/Suraj singh-Publicity Minister.jpeg'
import l13 from '../assets/Rahul Ojha-Campaigner.jpeg'
import l14 from '../assets/Mr. Dilip Prasad – Secretary.jpeg'

// Data
const values = [
  { icon: <FaHeartbeat />, title: 'Holistic Health', desc: 'Promoting physical, mental, and spiritual well-being through awareness and medical support.' },
  { icon: <FaGraduationCap />, title: 'Practical Education', desc: 'Spreading social, moral, and spiritual wisdom alongside formal academic training.' },
  { icon: <FaSeedling />, title: 'Nature Conservation', desc: 'Protecting our environment and wildlife for a sustainable and green Jharkhand.' },
  { icon: <FaFemale />, title: 'Women & Youth', desc: 'Empowering the backbone of our society through dedicated cells and targeted support.' },
  { icon: <FaShieldAlt />, title: 'Rights Awareness', desc: 'Ensuring every citizen knows and secures their social and governmental rights.' },
  { icon: <FaUsers />, title: 'Leadership Building', desc: 'Nurturing future public representatives with strong moral values and integrity.' },
]

const stats = [
  { icon: <FaUsers />, value: 25, suffix: 'K+', label: 'Volunteers' },
  { icon: <FaFlag />, value: 24, suffix: '', label: 'Districts Reached' },
  { icon: <FaMapMarkedAlt />, value: 500, suffix: '+', label: 'Village Units' },
  { icon: <FaAward />, value: 100, suffix: '+', label: 'Health Camps' },
]

const leaders = [
  {
    name: 'Dr. Abhishek Singh',
    role: 'Convenor',
    img: l1,
    quote: 'Healthcare is a right, not a privilege. We are bringing it to every village.',
    bio: 'Dr. Abhishek Singh is the Convenor of JSS. He is dedicated to bringing healthcare awareness and free medical services to the remote areas of Jharkhand. His vision is a disease-free and healthy state.',
    achievements: ['Led 100+ Health Camps', 'Medical awareness pioneer', 'Healthcare accessibility advocate', 'Social service awardee'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Yogesh Singh',
    role: 'President',
    img: l10,
    quote: 'Transparency and efficiency in resources lead to greater social impact.',
    bio: 'Mr. Yogesh Singh manages the executive operations and resources of JSS. His leadership ensures that the organization\'s goals are met with efficiency and transparency for the welfare of Jharkhand.',
    achievements: ['Executive operations lead', 'Resource management expert', 'Transparency advocate', 'Strategic planning member'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Vinod Yadav',
    role: 'Executive President',
    img: l8,
    quote: 'Community development is the heart of our mission in Jharkhand.',
    bio: 'Mr. Vinod Yadav is a dedicated social worker with years of experience in grass-root level mobilization in Jharkhand. He focuses on community development and social justice for all sections of society.',
    achievements: ['Grass-root organizer', 'Community development lead', 'Public service veteran', 'Social justice advocate'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Indrajeet Singh',
    role: 'State Vice President',
    img: l5,
    quote: 'The energy of youth can transform Jharkhand into a model state.',
    bio: 'Mr. Indrajeet Singh is a dynamic youth leader focused on channelizing the energy of Jharkhand\'s youth into social service and sports. He leads our personality development workshops for students.',
    achievements: ['Youth sports organizer', 'Student mentor', 'Skill training lead', 'Digital literacy pioneer'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Tariq Anwar',
    role: 'State Vice President',
    img: l6,
    quote: 'Unity in diversity is our strength. Education is our weapon.',
    bio: 'Mr. Tariq Anwar leads the minority outreach with a focus on education and social harmony. He has been instrumental in promoting communal unity and ensuring educational opportunities for all.',
    achievements: ['Harmony promote advocate', 'Educational outreach lead', 'Community unity builder', 'Social integration expert'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Vivek Singh',
    role: 'General Secretary',
    img: l9,
    quote: 'Technology is a powerful tool to connect and empower our people.',
    bio: 'Mr. Vivek Singh manages the essential communications and strategic planning of JSS. He is responsible for spreading the vision of Jharkhand Seva Shakti through effective organizational management.',
    achievements: ['Strategic strategy head', 'Organizational pioneer', 'Tech for good advocate', 'Content communication expert'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Ashwini Singh',
    role: 'Secretary',
    img: l3,
    quote: 'Strong organization is the backbone of successful social change.',
    bio: 'Mr. Ashwini Singh manages the administrative and strategic operations of JSS Jharkhand. His expertise in organizational management has been key to the rapid expansion of our units in all 24 districts.',
    achievements: ['Strategic planning lead', 'Organizational growth expert', 'District coordination head', 'Policy implementation specialist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Bhrigu Ram',
    role: 'Organization Minister',
    img: l4,
    quote: 'Justice and equality for all sections of society is our prime goal.',
    bio: 'Mr. Bhrigu Ram works tirelessly for the upliftment of marginalized communities in Jharkhand. He ensures that our social welfare programs reach the most vulnerable sections of society with dignity.',
    achievements: ['Champion of social justice', 'Marginalized community lead', 'Welfare scheme coordinator', 'Equality advocate'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: "Dr. Meenakshi Singh",
    role: "Treasurer",
    img: l2,
    quote: 'Transparency and integrity are the foundations of any successful social movement.',
    bio: 'Dr. Meenakshi Singh is a strong advocate for organizational transparency and financial integrity. Under her guidance, the JSS has streamlined its resource management and welfare funding.',
    achievements: ['Financial management expert', 'Resource allocation lead', 'Organizational integrity pioneer', 'Welfare fund coordinator'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Zaiki Ahmad',
    role: 'President, Youth Wing',
    img: l7,
    quote: 'Guidance and wisdom are essential to sustain a long-term social movement.',
    bio: 'Mr. Zaiki Ahmad leads the Youth Wing with a focus on mobilizing the next generation for social change. His strategic guidance helps the organization navigate complex challenges while maintaining its core values.',
    achievements: ['Youth mobilization lead', 'Social strategy expert', 'Policy guide', 'Values guardian'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Suraj Singh',
    role: 'National President',
    img: l12,
    quote: 'Spreading the message of service and unity across every corner of Jharkhand.',
    bio: 'Mr. Suraj Singh is responsible for the publicity and outreach of JSS. He works to ensure that the vision and activities of the organization reach every citizen through various media channels.',
    achievements: ['Media outreach head', 'Public relations expert', 'Awareness campaign leader', 'Communication strategist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Rahul Ojha',
    role: 'Campaigner',
    img: l13,
    quote: 'Grassroots mobilization is the key to creating a real impact on the ground.',
    bio: 'Mr. Rahul Ojha is a dedicated campaigner who focuses on ground-level mobilization and community engagement. He plays a vital role in organizing events and campaigns across the state.',
    achievements: ['Field campaign lead', 'Community mobilizer', 'Event coordination expert', 'Ground-level activist'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
  {
    name: 'Mr. Dilip Prasad',
    role: 'Secretary',
    img: l14,
    quote: 'Effective administration and coordination are the pillars of a strong organization.',
    bio: 'Mr. Dilip Prasad serves as a Secretary, managing administrative tasks and ensuring smooth coordination between different wings of JSS. His organizational skills are vital for the efficiency of our missions.',
    achievements: ['Administrative coordinator', 'Operational manager', 'Organizational lead', 'Strategy implementation head'],
    social: { twitter: '#', fb: '#', ig: '#' },
  },
]

const news = [
  {
    id: 1,
    tag: 'Social Reform',
    date: 'April 20, 2026',
    title: "Anti-Drug Campaign: Reaching 100 Villages in Jharkhand",
    excerpt: 'Jharkhand Seva Shakti launches a massive awareness drive to eliminate addiction and promote a healthy lifestyle among youth.',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80',
  },
  {
    id: 2,
    tag: 'Education',
    date: 'April 18, 2026',
    title: "Sanskriti Pathshala: Reviving Values in Local Schools",
    excerpt: 'Opening digital learning centers that focus on moral values and practical knowledge alongside standard education.',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
  },
  {
    id: 3,
    tag: 'Environment',
    date: 'April 15, 2026',
    title: 'Green Jharkhand: Planting 1 Lakh Trees This Season',
    excerpt: 'To combat climate change, we are mobilizing thousands of volunteers to protect our forests and plant native species.',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80',
  },
]

// Card animation helper
function AnimCard({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [selectedLeader, setSelectedLeader] = useState(null)

  return (
    <main>
      <HeroSlider />
      <SankalpCarousel />

      <section className="relative w-full overflow-hidden py-12 md:py-16">
        <div className="absolute inset-0 z-0">
          <img
            src={vidhanSabha}
            alt="Jharkhand Development BG"
            className="w-full h-full object-cover opacity-5"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-gray-50/90" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimCard className="relative overflow-hidden rounded shadow-2xl">
              <img
                src={vidhanSabha}
                alt="Jharkhand Seva Shakti"
                className="w-full h-auto object-cover min-h-[300px] md:min-h-[400px]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded border border-white/20 p-2 shadow-2xl">
                <img src={logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
            </AnimCard>

            <AnimCard delay={0.2} className="flex flex-col justify-center">
              <div className="relative">
                <span className="font-body text-gold font-bold tracking-[5px] uppercase text-[10px]">The Vision for Jharkhand</span>
                <h2 className="section-title mt-3 leading-tight uppercase">
                  Empowering Every <br className="hidden md:block" /> Person and Personality
                </h2>
                <div className="w-16 h-1 bg-gold mt-6 mb-8 rounded" />
                <div className="font-body text-gray-700 leading-relaxed text-sm md:text-base space-y-4">
                  <p className="text-base font-medium text-maroon-dark/80 italic border-l-4 border-maroon-light pl-4 py-1">
                    "Jharkhand Seva Shakti is committed to the holistic growth of our state and its citizens."
                  </p>
                  <p className="text-sm md:text-base">
                    We focus on <span className="text-maroon font-bold">Health, Education, and Social Reform</span>. Our mission is to ensure every citizen is aware of their rights and contributes to nation-building.
                  </p>
                </div>
                <div className="mt-8 flex gap-4 flex-wrap">
                  <Link to="/vision" className="btn-primary text-xs group uppercase font-heading font-black tracking-widest">
                    Our Vision
                    <FaArrowRight className="inline-block ml-3 transition-transform group-hover:translate-x-2" />
                  </Link>
                </div>
              </div>
            </AnimCard>
          </div>
        </div>
      </section>

      <SectionWrapper className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="font-body text-gold font-semibold tracking-widest uppercase text-xs">Our Objectives</span>
            <h2 className="section-title mt-2 gold-underline">Core Goals</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimCard key={v.title} delay={i * 0.1}>
                <div className="value-card rounded-lg">
                  <div className="w-14 h-14 rounded-lg bg-maroon-gradient text-gold text-xl flex items-center justify-center mx-auto mb-4">
                    {v.icon}
                  </div>
                  <h3 className="font-heading font-bold text-maroon text-xl mb-2">{v.title}</h3>
                  <p className="font-body text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-maroon-gradient">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10 text-white">
            <span className="font-body text-gold font-semibold tracking-widest uppercase text-xs">Our Resolve</span>
            <h2 className="section-title mt-2 gold-underline text-white">Mission Statement</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Holistic Growth', icon: '👤', content: "To foster the physical, mental, and spiritual development of every person, creating a stronger and more aware society." },
              { title: 'Social Reform', icon: '🤝', content: "To eliminate social evils like addiction and discrimination, promoting mutual love and harmony across Jharkhand." },
            ].map((item, i) => (
              <AnimCard key={item.title} delay={i * 0.2}>
                <div className="glass-card p-8 h-full rounded-lg">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-heading text-xl font-bold text-gold mb-3">{item.title}</h3>
                  <p className="font-body text-white/80 text-sm leading-relaxed">{item.content}</p>
                </div>
              </AnimCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <section className="bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="font-body text-gold font-bold tracking-[4px] uppercase text-xs">Our Pillars</span>
            <h2 className="section-title mt-2">Dedicated Leadership</h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          {/* Mobile Leadership Stacking (Sticky Effect) */}
          <div className="md:hidden -mx-4 -mt-12">
            {leaders.map((l, i) => (
              <div 
                key={l.name} 
                className="sticky top-0 h-[100dvh] w-full overflow-hidden px-[10px]"
                style={{ zIndex: i }}
              >
                <div className="relative h-full w-full">
                  <img 
                    src={l.img} 
                    alt={l.name} 
                    className={`w-full h-full object-cover ${l.name === 'Mr. Vinod Yadav' ? 'object-[center_25%]' : 'object-top'}`} 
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
                      <h3 className="font-heading font-black text-maroon-900 text-2xl leading-tight mb-1">{l.name}</h3>
                      <p className="font-body text-gold text-[10px] font-black uppercase tracking-[2.5px] mb-4">{l.role}</p>
                      
                      <div className="relative flex gap-3">
                        <div className="shrink-0 pt-1">
                          <FaQuoteLeft className="text-gold/20 text-3xl" />
                        </div>
                        <p className="font-body text-gray-700 text-sm italic leading-relaxed py-1">
                          "{l.quote}"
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
            {leaders.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setSelectedLeader(l)}
                className="group cursor-pointer bg-white rounded overflow-hidden border border-slate-200 hover:border-gold hover:shadow-xl transition-all duration-500 flex flex-col h-full"
              >
                <div className="relative h-72 sm:h-64 overflow-hidden bg-slate-100">
                  <img 
                    src={l.img} 
                    alt={l.name} 
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${l.name === 'Mr. Vinod Yadav' ? 'object-[center_25%]' : 'object-top'}`}
                    loading="lazy" 
                    decoding="async" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-5 text-center flex-grow flex flex-col items-center">
                  <h3 className="font-heading font-black text-maroon-800 text-[15px] xl:text-base mb-1 whitespace-nowrap overflow-hidden text-ellipsis w-full">
                    {l.name}
                  </h3>
                  <p className="font-body text-gold text-[10px] font-bold uppercase tracking-widest h-8 flex items-center">
                    {l.role}
                  </p>
                  <div className="w-8 h-0.5 bg-gold/30 mx-auto mt-2 group-hover:w-full transition-all duration-500" />
                  <div className="mt-4 min-h-[70px] flex items-center justify-center">
                    <p className="font-body text-slate-500 text-xs leading-relaxed italic line-clamp-3">
                      "{l.quote}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionWrapper className="bg-[#f0fdf4] py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center p-6 bg-white rounded-2xl border border-maroon-light shadow-sm">
                <div className="text-2xl mb-4 text-maroon-600 flex justify-center">{s.icon}</div>
                <div className="font-heading text-3xl md:text-4xl font-bold text-maroon-800 mb-1 tabular-nums">
                  <CountUp end={s.value} duration={2.5} separator="," suffix={s.suffix} enableScrollSpy />
                </div>
                <p className="font-body text-[10px] md:text-xs font-semibold text-gray-500 uppercase tracking-widest">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title gold-underline text-center mb-10">Activities & Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((n, i) => (
              <AnimCard key={n.id} delay={i * 0.1}>
                <div onClick={() => navigate(`/news/${n.id}`)} className="news-card rounded-lg block group cursor-pointer border border-transparent hover:border-gold/20 transition-all duration-300 shadow-sm hover:shadow-xl">
                  <div className="overflow-hidden h-44">
                    <img src={n.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={n.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-maroon text-sm mb-2 leading-tight group-hover:text-gold transition-colors">{n.title}</h3>
                    <p className="font-body text-gray-500 text-xs line-clamp-2">{n.excerpt}</p>
                    <div className="mt-4 flex items-center gap-1 text-gold font-bold text-xs uppercase tracking-wider">Read Details <FaArrowRight className="text-[10px]" /></div>
                  </div>
                </div>
              </AnimCard>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/news" className="btn-primary">View All Activities</Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-maroon-900 relative overflow-hidden py-12">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row gap-12 items-center text-white">
          <div className="lg:w-1/2">
            <span className="font-body text-gold font-bold tracking-[4px] uppercase text-xs">Get Involved</span>
            <h2 className="section-title mt-4 leading-tight text-white whitespace-nowrap">Become a Volunteer</h2>
            <p className="font-body text-white/80 text-base mt-6 leading-relaxed max-w-xl">Your time, skills and voice can change a street, a village, or the entire state of Jharkhand. Join our Seva missions today.</p>
            <ul className="mt-8 space-y-3">
              {['Participation in Health Camps', 'Environment & Cleaning drives', 'Leadership training programs', "Contribution to social reform"].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/90 font-body text-xs font-medium"><div className="w-1 h-1 rounded-full bg-gold" />{item}</li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full bg-white rounded p-8 md:p-10 shadow-2xl text-gray-900">
            <div className="mb-6"><span className="font-body text-maroon-600 font-bold tracking-widest uppercase text-xs">Volunteer Sign-up</span><h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold mt-1 whitespace-nowrap">Join Jharkhand Seva Shakti.</h3></div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block font-body text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-widest">Full Name</label><input type="text" placeholder="Your name" className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-sm font-body focus:ring-2 focus:ring-gold transition-all outline-none" /></div>
                <div><label className="block font-body text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-widest">Phone</label><input type="tel" placeholder="+91 98xx" className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-sm font-body focus:ring-2 focus:ring-gold transition-all outline-none" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block font-body text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-widest">Email</label><input type="email" placeholder="you@email.com" className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-sm font-body focus:ring-2 focus:ring-gold transition-all outline-none" /></div>
                <div><label className="block font-body text-[10px] font-bold uppercase text-gray-400 mb-1 tracking-widest">City</label><input type="text" placeholder="e.g. Ranchi" className="w-full bg-white border border-gray-200 rounded px-4 py-2 text-sm font-body focus:ring-2 focus:ring-gold transition-all outline-none" /></div>
              </div>
              <button className="w-full bg-maroon-700 text-white font-heading font-black text-xs uppercase tracking-[3px] py-3 rounded hover:bg-maroon-600 transition-all shadow-xl flex items-center justify-center gap-3 mt-4 h-12">Register Now <FaArrowRight className="text-[9px]" /></button>
              <p className="text-[8px] text-gray-400 text-center font-body mt-6 leading-relaxed">By signing up you agree to receive communications from Jharkhand Seva Shakti. We value your privacy.</p>
            </form>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold/20">
            {[
              { tag: 'Primary Goal', title: 'Holistic Development', desc: 'Working on physical, mental, and spiritual growth of every citizen in Jharkhand.', icon: '01' },
              { tag: 'Our Commitment', title: 'Social Reform', desc: 'Promoting a drug-free and harmonious society through awareness and action.', icon: '02' },
              { tag: 'Our Mission', title: 'Empowering Youth', desc: 'Providing leadership training and rights awareness to the future of our state.', icon: '03' }
            ].map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="px-8 py-10 md:py-0 text-center md:text-left group">
                <div className="font-heading text-6xl font-black text-gold/10 mb-4 group-hover:text-gold/20 transition-all duration-700 leading-none">{p.icon}</div>
                <span className="font-body text-gold font-bold tracking-[3px] uppercase text-xs mb-2 block">{p.tag}</span>
                <h3 className="font-heading font-black text-maroon-dark text-xl mb-4 group-hover:text-maroon-600 transition-colors">{p.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed max-w-xs">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Leader Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-maroon-950/90 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedLeader(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded shadow-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 relative h-64 md:h-auto">
                <img src={selectedLeader.img} alt={selectedLeader.name} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 md:hidden" />
                <div className="absolute bottom-6 left-6 md:hidden">
                  <h2 className="font-heading font-bold text-white text-2xl">{selectedLeader.name}</h2>
                  <p className="font-body text-gold text-xs font-bold uppercase tracking-widest">{selectedLeader.role}</p>
                </div>
              </div>
              <div className="md:w-3/5 p-8 md:p-12 overflow-y-auto relative text-left">
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-maroon-light hover:text-maroon transition-all z-10"
                >
                  <FaTimes />
                </button>
                <div className="hidden md:block mb-8">
                  <span className="font-body text-gold font-bold tracking-[3px] uppercase text-xs mb-2 block">{selectedLeader.name} • Profile</span>
                  <h2 className="section-title mt-2 !mb-1">{selectedLeader.name}</h2>
                  <p className="font-body text-maroon-600/70 text-sm font-bold uppercase tracking-widest">{selectedLeader.role}</p>
                  <div className="w-12 h-1 bg-gold mt-4 rounded" />
                </div>
                <div className="space-y-8">
                  <div>
                    <h4 className="font-heading font-black text-maroon-800 text-xs uppercase tracking-[2px] mb-4">Biography</h4>
                    <p className="font-body text-slate-600 leading-relaxed text-sm md:text-base">{selectedLeader.bio}</p>
                  </div>
                  <div>
                    <h4 className="font-heading font-black text-maroon-800 text-xs uppercase tracking-[2px] mb-4">Key Contributions</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedLeader.achievements?.map((a, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                          <span className="font-body text-slate-700 text-xs font-semibold">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
                    <a href={selectedLeader.social.twitter} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-500 transition-all"><FaTwitter /></a>
                    <a href={selectedLeader.social.fb} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-100 hover:text-blue-800 transition-all"><FaFacebookF /></a>
                    <a href={selectedLeader.social.ig} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-pink-50 hover:text-pink-600 transition-all"><FaInstagram /></a>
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


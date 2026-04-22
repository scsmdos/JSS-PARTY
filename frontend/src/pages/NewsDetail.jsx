import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaCalendar, FaArrowLeft, FaShareAlt, FaFacebookF, 
  FaTwitter, FaWhatsapp, FaRegClock, FaRegUser 
} from 'react-icons/fa'
import { HiOutlineMicrophone } from 'react-icons/hi'

// Data (Simulated Article Database)
const allNews = [
  {
    id: 1, category: 'Youth', date: 'April 20, 2026', time: '10:30 AM IST', author: 'JSS Media Cell',
    title: "JSS Youth Empowerment: Training 50,000 Leaders for a Better Jharkhand",
    excerpt: 'Jharkhand Seva Shakti unveils a massive plan to provide personality development and leadership training to youth in rural districts.',
    content: `Ranchi: Jharkhand Seva Shakti (JSS) today announced a comprehensive youth empowerment program aimed at creating 50,000 leaders across Jharkhand over the next three years. The initiative, titled 'Shakti Yuva', focuses on personality development, spiritual wellness, and vocational skills.

"Jharkhand's strength lies in its youth. It is time we empower them with the right values and skills to lead the state towards prosperity," said Abhimanyu Kumar Singh during a youth workshop in Ranchi. The program includes workshops on public speaking, mental health, and community service.

The organization also proposed a 'Youth Volunteer Corps' which would engage local youths in social welfare projects like health camps and environmental drives. This move is seen as a major step towards channelizing youth energy into positive social change.

Experts suggest that this holistic approach to youth development will not only reduce social unrest but also create a new generation of entrepreneurs and social workers in the state.`,
    img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200&q=80',
  },
  {
    id: 2, category: 'Education', date: 'April 18, 2026', time: '02:15 PM IST', author: 'Education Wing',
    title: "Savitribai Phule Pathshala: JSS to Launch 100 Free Digital Learning Centers",
    content: `In a major push for educational equity, JSS has pledged to establish 100 'Savitribai Phule Pathshalas' in tribal areas of Jharkhand. These centers will be equipped with high-speed internet and digital learning tools to support underprivileged students.

The initiative aims to bridge the digital divide in the state's remote villages. "Education is the most powerful tool for social reform. We want every child in Jharkhand to have access to quality learning," stated a JSS coordinator.

The program also includes free coaching for competitive exams and skill-based training for school dropouts. Local communities have praised the initiative, noting that it will significantly improve the educational outcomes for tribal children.`,
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80',
  },
  {
    id: 3, category: 'Health', date: 'April 15, 2026', time: '09:00 AM IST', author: 'Health Service Cell',
    title: 'Seva Shakti Health Mission: 500 Free Medical Camps Across Jharkhand',
    content: `Jharkhand Seva Shakti has launched the 'Seva Shakti Health Mission' to provide free healthcare services in rural districts. The organization plans to organize 500 medical camps over the next year, providing free checkups and medicines to those in need.

"Healthcare should be a right, not a luxury. Our mission is to reach those who have been neglected for too long," said a lead doctor at a JSS camp. The mission focuses on maternal health, child nutrition, and chronic disease management.

Each camp is staffed by volunteer doctors and paramedics who provide immediate care and refer serious cases to regional hospitals. JSS also plans to distribute health awareness materials in local tribal languages.`,
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80',
  },
  {
    id: 4, category: 'Environment', date: 'April 12, 2026', time: '11:00 AM IST', author: 'Nature Wing',
    title: 'Prakriti Raksha Abhiyan: JSS Volunteers Plant 1 Million Saplings',
    content: `Jamshedpur: In a massive environmental drive, Jharkhand Seva Shakti (JSS) has launched the 'Prakriti Raksha Abhiyan'. Thousands of volunteers have joined hands to plant 1 million saplings across the state's forest areas and city peripheries.

"Protecting our forests and rivers is essential for the survival of our culture and future generations," a JSS environment lead stated. The campaign also focuses on water conservation and organic farming awareness.

JSS is working with local village committees to ensure the survival of the planted saplings and promote traditional methods of nature conservation.`,
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80',
  },
  {
    id: 5, category: 'Social Welfare', date: 'April 10, 2026', time: '04:30 PM IST', author: 'Social Reform Cell',
    title: "Nasha Mukt Jharkhand: JSS Leads State-wide De-addiction Campaign",
    content: `Bokaro: Addressing a critical social issue, JSS has initiated the 'Nasha Mukt Jharkhand' campaign. The drive aims to create a drug-free society through awareness programs, counseling centers, and community involvement.

"Addiction is destroying our youth and families. We must stand together to fight this social evil," said a JSS volunteer during a street play in Bokaro. The campaign includes school outreach programs and support for rehabilitation centers.

JSS is also providing vocational training to recovering addicts to help them reintegrate into society and lead productive lives.`,
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80',
  },
  {
    id: 6, category: 'Youth', date: 'April 05, 2026', time: '01:00 PM IST', author: 'Spiritual Cell',
    title: 'Spirituality & Mental Health: Workshops for Inner Development',
    content: `Dhanbad: Recognizing the importance of mental well-being, JSS has introduced spiritual and mental health workshops for the general public. These programs focus on stress management, meditation, and developing a positive outlook on life.

"True prosperity begins with inner peace. Our workshops aim to help people build mental resilience and holistic success," a JSS counselor explained. The initiative has received a great response from both youth and elderly participants.

The program combines traditional wisdom with modern psychological techniques to provide a comprehensive wellness experience.`,
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80',
  },
]

export default function NewsDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const article = allNews.find(n => n.id === parseInt(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!article) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="text-center p-8">
          <HiOutlineMicrophone className="text-5xl text-gray-200 mx-auto mb-4" />
          <h2 className="text-lg font-heading font-bold text-gray-800">Article Not Found</h2>
          <button 
            onClick={() => navigate('/news')}
            className="text-maroon font-bold hover:underline mt-4 text-xs uppercase tracking-widest"
          >
            Back to Newsroom
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="bg-white min-h-screen pt-24 md:pt-32">
      {/* ─── Breadcrumb ─── */}
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
          <Link to="/" className="hover:text-maroon">Home</Link>
          <span>/</span>
          <Link to="/news" className="hover:text-maroon">News</Link>
          <span>/</span>
          <span className="text-maroon">{article.category}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Article */}
          <article className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-block bg-maroon-800 text-white text-[9px] font-bold px-2 py-1 mb-4 rounded-sm uppercase tracking-wider">
                {article.category}
              </div>
              <h1 className="font-heading text-lg md:text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-6 line-clamp-2">
                {article.title}
              </h1>

              <div className="flex flex-nowrap items-center gap-3 text-gray-500 font-body text-[10px] pb-6 border-b border-gray-100 mb-8 mt-2 overflow-x-auto no-scrollbar whitespace-nowrap">
                <div className="flex items-center gap-2 pr-3 border-r border-gray-100 flex-shrink-0">
                  <div className="w-6 h-6 bg-slate-50 rounded-full flex items-center justify-center text-maroon">
                    <FaRegUser className="text-[9px]" />
                  </div>
                  <span className="font-bold text-gray-900">{article.author}</span>
                </div>
                <div className="flex items-center gap-1.5 pr-3 border-r border-gray-100 flex-shrink-0">
                  <FaCalendar className="text-gold text-[9px]" /> {article.date}
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <FaRegClock className="text-gold text-[9px]" /> {article.time}
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative aspect-video rounded-md overflow-hidden mb-8 shadow-sm">
                <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[8px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                  Bihar Media Hub
                </div>
              </div>

              {/* Content */}
              <div className="font-body text-gray-700 text-sm md:text-base leading-relaxed space-y-6">
                {article.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Share */}
              <div className="mt-12 py-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <div className="font-heading font-black text-gray-900 text-xs uppercase tracking-widest italic">Share this update</div>
                <div className="flex items-center gap-2">
                  {[
                    { icon: <FaFacebookF />, color: 'text-blue-600' },
                    { icon: <FaTwitter />, color: 'text-sky-400' },
                    { icon: <FaWhatsapp />, color: 'text-maroon-light' },
                    { icon: <FaShareAlt />, color: 'text-gray-400' },
                  ].map((s, i) => (
                    <button key={i} className={`w-9 h-9 rounded-md bg-slate-50 flex items-center justify-center ${s.color} hover:bg-maroon-50 transition-all text-xs`}>
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-1">
              <h4 className="font-heading font-bold text-gray-900 text-xs uppercase tracking-[2px] mb-5 pb-2 border-b border-gold/30 inline-block">
                Recent Updates
              </h4>
              <div className="space-y-5">
                {allNews.filter(n => n.id !== article.id).map(n => (
                  <Link key={n.id} to={`/news/${n.id}`} className="flex gap-3 group items-start">
                    <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-slate-100">
                      <img src={n.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div>
                      <span className="text-[8px] font-bold text-maroon uppercase tracking-wide mb-1 block">{n.category}</span>
                      <h5 className="font-heading font-bold text-gray-800 text-[12px] group-hover:text-maroon transition-colors leading-tight">
                        {n.title}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-maroon-dark p-6 rounded-lg text-white shadow-lg relative overflow-hidden">
               <h4 className="font-heading font-black text-lg text-gold mb-2">Join JSS</h4>
               <p className="font-body text-[11px] text-white/70 mb-5 leading-relaxed">Join the movement to transform Jharkhand into a model of social reform and prosperity.</p>
               <Link to="/join-us" className="block w-full text-center py-3 bg-gold text-maroon-950 font-black text-[10px] uppercase tracking-widest rounded hover:brightness-110 transition-all">
                  Sign Up Today
               </Link>
            </div>

            <div className="pt-4">
              <Link 
                to="/news" 
                className="flex items-center gap-2 text-maroon font-bold text-[11px] uppercase tracking-widest hover:gap-4 transition-all"
              >
                <FaArrowLeft className="text-[9px]" /> Back to all News
              </Link>
            </div>
          </aside>

        </div>
      </div>
      <div className="h-10 md:h-16" /> {/* Extra spacing at bottom */}
    </main>
  )
}


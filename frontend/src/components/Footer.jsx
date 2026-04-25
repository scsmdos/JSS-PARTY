import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import logo from '../assets/logo.png'
import footerTextLogo from '../assets/footer-text-logo.png'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Vision & Mission', path: '/vision' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Campaigns', path: '/campaigns' },
  { label: 'News & Blog', path: '/news' },
]

const connectLinks = [
  { label: 'Gallery', path: '/gallery' },
  { label: 'Media', path: '/media' },
  { label: 'Join Us', path: '/member/login' },
  { label: 'Donate', path: '/donate' },
  { label: 'Contact', path: '/contact' },
  { label: 'FAQ', path: '/faq' },
]

const socials = [
  { icon: <FaFacebookF />, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: <FaWhatsapp />, href: '#', label: 'WhatsApp', color: 'hover:bg-maroon-600' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-maroon-800 text-white">

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About Column */}
        <div>
          <div className="flex items-center gap-3 mb-8 group">
            <div className="bg-white p-1.5 rounded-full shadow-lg group-hover:scale-105 transition-transform duration-300">
              <img
                src={logo}
                alt="JSS Logo"
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
                width="48"
                height="48"
                decoding="async"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col">
              <h2 className="font-heading font-black text-sm md:text-base tracking-tighter leading-none whitespace-nowrap">
                <span className="text-white">JHARKHAND</span>{' '}
                <span className="text-gold">SEVA SHAKTI</span>
              </h2>
            </div>
          </div>
          <p className="font-body text-white/80 text-sm font-semibold leading-relaxed mb-6">
            Dedicated to the holistic development of Jharkhand — Personality Development, Social Awareness & Empowerment.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs transition-all duration-300 ${s.color} hover:scale-110`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-gold text-base mb-5">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="font-body text-white/80 text-sm font-semibold hover:text-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect Links */}
        <div>
          <h4 className="font-heading font-bold text-gold text-base mb-5">Connect</h4>
          <ul className="space-y-2">
            {connectLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="font-body text-white/80 text-sm font-semibold hover:text-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-heading font-bold text-gold text-base mb-5">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-gold mt-1.5 flex-shrink-0 text-base" />
              <span className="font-body text-white/80 text-sm font-semibold leading-relaxed">
                HI-157, Harmu Housing Colony,<br />
                Kadru More, Ranchi (Jharkhand) - 834002
              </span>
            </li>
            <li className="flex items-center gap-4">
              <FaPhone className="text-gold flex-shrink-0 text-base" />
              <a href="tel:+918967786752" className="font-body text-white/80 text-sm font-semibold hover:text-gold transition-colors">
                +91 89677 86752
              </a>
            </li>
            <li className="flex items-center gap-4">
              <FaEnvelope className="text-gold flex-shrink-0 text-base" />
              <a href="mailto:info@jharkhnadsevashakti.org" className="font-body text-white/80 text-sm font-semibold hover:text-gold transition-colors">
                info@jharkhnadsevashakti.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 mx-4">
        <div className="max-w-7xl mx-auto py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p className="font-body text-white/40 text-xs text-center md:text-left">
            © {year} Jharkhand Seva Shakti. All rights reserved. 
            <span className="hidden md:inline"> | </span>
            <br className="md:hidden" />
            Made by{' '}
            <a href="https://techinovant.com/" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white transition-colors font-bold">Techinovant Pvt. Ltd.</a>
          </p>
          <div className="flex gap-6 justify-center md:justify-end">
            <a href="#" className="font-body text-white/40 text-xs hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="font-body text-white/40 text-xs hover:text-gold transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}


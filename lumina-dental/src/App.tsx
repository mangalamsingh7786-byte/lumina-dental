/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles, X, Menu, Sun, Moon, ChevronDown, Star, Quote } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const [activeSection, setActiveSection] = useState('home');

  const careRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: careRef,
    offset: ["start end", "end start"]
  });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  const navLinks = ["Home", "About", "Services", "Reviews", "Bookings", "Location"];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ["home", "about", "services", "reviews", "bookings", "location"];
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowWhatsApp(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    
    // Use a setTimeout to ensure the DOM is ready
    setTimeout(() => {
      const bookingsSection = document.getElementById('bookings');
      if (bookingsSection) {
        observer.observe(bookingsSection);
      }
    }, 100);
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`relative w-full font-inter transition-colors duration-500 selection:bg-teal-900 selection:text-white ${isDark ? 'dark bg-neutral-950 text-white' : 'bg-white text-neutral-900'}`}>
      {/* Navbar */}
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? (isDark ? 'bg-neutral-950/90 backdrop-blur-md shadow-sm py-4 border-b border-neutral-800' : 'bg-white/90 backdrop-blur-md shadow-sm py-4 border-b border-neutral-100') : 'bg-transparent py-5 lg:py-7'} px-6 sm:px-10 lg:px-16`}>
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className={`font-display text-2xl tracking-wider uppercase transition-colors ${scrolled ? (isDark ? 'text-white' : 'text-neutral-900') : 'text-white'} sm:text-3xl`}>
            Lumina Dental
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex lg:gap-12">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`relative font-inter text-xs uppercase tracking-widest transition-colors py-1 ${scrolled ? (isDark ? 'text-neutral-300 hover:text-white' : 'text-neutral-500 hover:text-neutral-900') : 'text-white/80 hover:text-white'} ${activeSection === link.toLowerCase() ? (scrolled ? (isDark ? 'text-white' : 'text-neutral-900') : 'text-white') : ''}`}
              >
                {link}
                <span className={`absolute -bottom-1 left-1/2 h-[2px] w-1/2 -translate-x-1/2 rounded-full transition-all duration-300 ${activeSection === link.toLowerCase() ? 'opacity-100' : 'opacity-0'} ${scrolled ? (isDark ? 'bg-white' : 'bg-neutral-900') : 'bg-white'}`}></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-colors ${scrolled ? (isDark ? 'text-neutral-300 hover:text-white' : 'text-neutral-500 hover:text-neutral-900') : 'text-white/80 hover:text-white'}`}
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {/* Desktop CTA */}
            <a
              href="#bookings"
              className={`group flex items-center gap-2 rounded-full border px-6 py-3 font-inter text-xs font-semibold uppercase tracking-widest transition-all ${scrolled ? (isDark ? 'border-neutral-700 text-white hover:bg-neutral-800' : 'border-neutral-200 text-neutral-900 hover:bg-neutral-50 hover:border-neutral-300') : 'border-white/30 text-white hover:bg-white hover:text-neutral-900'}`}
            >
              Book Now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 transition-colors ${scrolled ? (isDark ? 'text-white' : 'text-neutral-900') : 'text-white'}`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className={`p-2 transition-colors ${scrolled ? (isDark ? 'text-white' : 'text-neutral-900') : 'text-white'}`}
              aria-label="Open Menu"
            >
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col transition-all duration-500 ${isDark ? 'bg-neutral-950' : 'bg-white'} ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <div className={`font-display text-2xl tracking-wider uppercase sm:text-3xl ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            Lumina Dental
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className={`p-2 ${isDark ? 'text-white' : 'text-neutral-900'}`}
            aria-label="Close Menu"
          >
            <X className="h-8 w-8" />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={`relative font-display text-4xl uppercase tracking-wider transition-all duration-500 sm:text-5xl ${isDark ? 'text-white hover:text-teal-400' : 'text-neutral-900 hover:text-teal-700'} ${activeSection === link.toLowerCase() ? (isDark ? 'text-teal-400' : 'text-teal-700') : ''}`}
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              {link}
              <span className={`absolute -bottom-2 left-1/2 h-[3px] w-1/3 -translate-x-1/2 rounded-full transition-all duration-300 ${activeSection === link.toLowerCase() ? 'opacity-100' : 'opacity-0'} ${isDark ? 'bg-teal-400' : 'bg-teal-700'}`}></span>
            </a>
          ))}
          <a
            href="#bookings"
            onClick={() => setMenuOpen(false)}
            className={`group mt-8 flex items-center gap-2 rounded-full border px-8 py-4 font-inter text-sm font-semibold uppercase tracking-widest transition-all duration-500 ${isDark ? 'border-neutral-700 text-white hover:bg-neutral-900' : 'border-neutral-200 text-neutral-900 hover:bg-neutral-50'}`}
            style={{
              transitionDelay: `${(navLinks.length + 1) * 80 + 100}ms`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            Book Now
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative z-10 flex h-screen min-h-[600px] flex-col justify-center px-6 sm:px-10 lg:px-16 pt-24 pb-16 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-60 dark:opacity-40"
          >
            <source src="/teeth_4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="animate-fade-up mb-6 flex items-center gap-3 lg:mb-8">
            <Sparkles className="h-4 w-4 text-white/70" />
            <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
              Advanced Dental Care
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 flex flex-col font-display text-[clamp(2.8rem,8vw,7rem)] uppercase leading-[0.92] tracking-tight text-white">
            <span>Restore.</span>
            <span>Enhance.</span>
            <span>Smile.</span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-md font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
            We provide world-class cosmetic and general dentistry<br className="hidden sm:block" />
            that doesn't just improve your health &mdash; <strong className="text-white font-semibold">it transforms your confidence.</strong>
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4 sm:gap-6 lg:mt-10">
            <a
              href="#bookings"
              className="group flex items-center gap-3 rounded-full bg-teal-800 px-7 py-4 font-inter text-[11px] font-semibold uppercase tracking-widest text-white transition-all hover:bg-teal-700 sm:px-9 sm:py-5 sm:text-xs shadow-2xl hover:shadow-teal-900/20 hover:-translate-y-0.5 border border-teal-700/50 hover:border-teal-600"
            >
              Book Appointment
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="hidden items-center gap-3 sm:flex">
              <ShieldCheck className="h-8 w-8 text-teal-400" />
              <div className="flex flex-col font-inter text-xs uppercase tracking-wider text-white/80">
                <span>Top-Rated</span>
                <span>Dental Practice</span>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-up-delay-4 mt-12 flex flex-wrap gap-8 sm:mt-16 sm:gap-16 lg:mt-20">
            <div className="flex flex-col">
              <span className="font-display text-3xl text-white sm:text-4xl lg:text-5xl">
                5,000+
              </span>
              <span className="mt-2 font-inter text-[9px] uppercase tracking-widest text-teal-400 sm:text-xs">
                Happy Patients
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl text-white sm:text-4xl lg:text-5xl">
                98%
              </span>
              <span className="mt-2 font-inter text-[9px] uppercase tracking-widest text-teal-400 sm:text-xs">
                Client Satisfaction
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl text-white sm:text-4xl lg:text-5xl">
                15+
              </span>
              <span className="mt-2 font-inter text-[9px] uppercase tracking-widest text-teal-400 sm:text-xs">
                Years of Excellence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="dark:bg-neutral-900 bg-[#FAF9F6] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 sm:mb-28 text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl dark:text-white text-neutral-900 tracking-tight leading-tight">
              Welcome to <span className="italic dark:text-teal-400 text-teal-800">Lumina Dental</span>
            </h2>
          </div>
          
          <div className="grid gap-12 md:grid-cols-2 lg:gap-24 mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Our Promise</span>
              <h3 className="font-display text-3xl mb-6 dark:text-white text-neutral-900">Elevating Dental Care</h3>
              <p className="dark:text-neutral-400 text-neutral-600 leading-relaxed text-lg">
                At Lumina Dental, we blend advanced treatments with gentle care to bring your best smile to life. We are committed to providing the highest quality dental care in a comfortable and relaxing environment.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Our Approach</span>
              <h3 className="font-display text-3xl mb-6 dark:text-white text-neutral-900">Personalized for You</h3>
              <p className="dark:text-neutral-400 text-neutral-600 leading-relaxed text-lg">
                We focus on personalized treatment plans in a calming environment, ensuring every visit feels comfortable and trustworthy. Your smile is our priority, and we strive to make every experience positive.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full mb-32 overflow-hidden rounded-[2rem] shadow-2xl"
          >
            <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop" alt="Dental Team" className="w-full h-[60vh] object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 items-center mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop" alt="Dr. Sarah Jenkins" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-center lg:pl-10"
            >
              <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Expertise</span>
              <h3 className="font-display text-4xl sm:text-5xl dark:text-white text-neutral-900 mb-6">About the Doctor</h3>
              <h4 className="font-inter text-2xl font-bold mb-2 dark:text-white text-neutral-900">Dr. Sarah Jenkins</h4>
              <p className="dark:text-neutral-400 text-neutral-500 font-medium mb-8 text-sm uppercase tracking-widest">Chief Dental Surgeon & Founder</p>
              
              <div className="space-y-6 dark:text-neutral-300 text-neutral-600 leading-relaxed text-lg">
                <p>
                  Dr. Jenkins is a dedicated dental professional known for delivering gentle, patient-focused care. With over 15 years of experience, she has successfully treated 5,000+ patients and built a strong reputation with hundreds of positive reviews.
                </p>
                <p>
                  As the founder of Lumina Dental, she leads a highly skilled team of specialists across <strong className="dark:text-white text-neutral-900 font-semibold">all major departments of dentistry</strong>, ensuring comprehensive care and comfort.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="text-center mb-16">
            <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Gallery</span>
            <h3 className="font-display text-4xl sm:text-5xl dark:text-white text-neutral-900 mb-6">Our Care</h3>
            <p className="dark:text-neutral-400 text-neutral-500 uppercase tracking-widest text-sm">Snapshots of smiles and moments at Lumina.</p>
          </div>
        </div>

        <div ref={careRef} className="overflow-hidden space-y-4 sm:space-y-6 pb-16 pt-8 w-full">
          <motion.div style={{ x: x1 }} className="flex gap-4 sm:gap-6 w-max">
            {[
              '1606811841689-23dfddce3e95', '1527613426441-4da17471b66d', '1593085260707-5377ba37f868', '1559839734-2b71ea197ec2', '1581594693702-fbdc51b2763b',
              '1606811841689-23dfddce3e95', '1527613426441-4da17471b66d', '1593085260707-5377ba37f868', '1559839734-2b71ea197ec2', '1581594693702-fbdc51b2763b'
            ].map((id, i) => (
              <div key={i} className="w-56 sm:w-72 lg:w-80 aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-sm shrink-0">
                <img src={`https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`} alt="Care" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </motion.div>
          <motion.div style={{ x: x2 }} className="flex gap-4 sm:gap-6 w-max">
            {[
              '1629909613654-28e377c37b09', '1519494026892-80bbd2d6fd0d', '1606811841689-23dfddce3e95', '1527613426441-4da17471b66d', '1593085260707-5377ba37f868',
              '1629909613654-28e377c37b09', '1519494026892-80bbd2d6fd0d', '1606811841689-23dfddce3e95', '1527613426441-4da17471b66d', '1593085260707-5377ba37f868'
            ].map((id, i) => (
              <div key={i} className="w-56 sm:w-72 lg:w-80 aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-sm shrink-0">
                <img src={`https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`} alt="Care" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="dark:bg-neutral-950 bg-white px-6 py-24 sm:px-10 lg:px-16 lg:py-32 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">What We Offer</span>
            <h2 className="font-display text-4xl sm:text-5xl dark:text-white text-neutral-900 mb-6">Our Services</h2>
            <p className="dark:text-neutral-400 text-neutral-500 uppercase tracking-widest text-sm">Personalized Dental Care for Your Perfect Smile</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-32">
            {[
              { title: 'Dental Implants', desc: 'Restore missing teeth with natural-looking, durable implants engineered for longevity and seamless integration.', img: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=800&auto=format&fit=crop' },
              { title: 'Teeth Whitening', desc: 'Brighten your smile with safe, highly-effective professional whitening treatments for immediate radiance.', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop' },
              { title: 'Pediatric Dental Care', desc: 'A gentle, stress-free experience tailored for children, establishing lifelong habits for healthy smiles.', img: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop' },
              { title: 'Orthodontics', desc: 'Straighten teeth comfortably with personalized braces and clear aligner options designed for modern lifestyles.', img: 'https://images.unsplash.com/photo-1593085260707-5377ba37f868?q=80&w=800&auto=format&fit=crop' },
            ].map((service, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="dark:bg-neutral-900 bg-[#FAF9F6] border dark:border-neutral-800 border-neutral-100 rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="h-64 sm:h-80 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 relative z-0" />
                </div>
                <div className="p-8 sm:p-12">
                  <h3 className="font-display text-3xl dark:text-white text-neutral-900 mb-4">{service.title}</h3>
                  <div className="w-12 h-px bg-teal-700 dark:bg-teal-500 mb-6"></div>
                  <p className="dark:text-neutral-400 text-neutral-600 text-lg leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="dark:bg-neutral-900 bg-[#FAF9F6] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Testimonials</span>
            <h2 className="font-display text-4xl sm:text-5xl dark:text-white text-neutral-900 mb-6">Patient Stories</h2>
            <p className="dark:text-neutral-400 text-neutral-500 uppercase tracking-widest text-sm">Hear from those who trust us with their smiles.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Michael R.', text: 'The team at Lumina completely changed my view on going to the dentist. It was a painless, highly professional experience from start to finish.' },
              { name: 'Sarah L.', text: 'I had my teeth whitened here and the results were incredible. The clinic is gorgeous and the staff is so welcoming.' },
              { name: 'David W.', text: 'Dr. Jenkins is a true professional. She took the time to explain every step of my implant procedure. Highly recommend!' }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="dark:bg-neutral-950 bg-white p-8 sm:p-10 rounded-[2rem] border dark:border-neutral-800 border-neutral-100 shadow-sm relative"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 dark:text-neutral-800 text-neutral-100" />
                <div className="flex gap-1 mb-6 relative z-10">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className="w-4 h-4 fill-teal-500 text-teal-500" />
                  ))}
                </div>
                <p className="dark:text-neutral-300 text-neutral-700 leading-relaxed mb-8 relative z-10">"{review.text}"</p>
                <div className="font-inter font-semibold dark:text-white text-neutral-900 text-sm uppercase tracking-widest relative z-10">{review.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookings Section */}
      <section id="bookings" className="dark:bg-neutral-900 bg-[#FAF9F6] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative order-2 lg:order-1"
            >
               <div className="aspect-square sm:aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
                <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop" alt="Premium Clinic" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Reservation</span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl dark:text-white text-neutral-900 mb-12 tracking-tight">Book Your Visit</h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold dark:text-neutral-400 text-neutral-500 mb-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full border-b dark:border-neutral-700 border-neutral-300 bg-transparent px-0 py-3 focus:outline-none focus:border-teal-700 dark:focus:border-teal-400 transition-colors text-lg dark:text-white text-neutral-900 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 rounded-none" required />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold dark:text-neutral-400 text-neutral-500 mb-2">Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className="w-full border-b dark:border-neutral-700 border-neutral-300 bg-transparent px-0 py-3 focus:outline-none focus:border-teal-700 dark:focus:border-teal-400 transition-colors text-lg dark:text-white text-neutral-900 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 rounded-none" required />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold dark:text-neutral-400 text-neutral-500 mb-2">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full border-b dark:border-neutral-700 border-neutral-300 bg-transparent px-0 py-3 focus:outline-none focus:border-teal-700 dark:focus:border-teal-400 transition-colors text-lg dark:text-white text-neutral-900 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 rounded-none" required />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold dark:text-neutral-400 text-neutral-500 mb-2">Dental Concern</label>
                  <textarea placeholder="How can we help you today?" rows={3} className="w-full border-b dark:border-neutral-700 border-neutral-300 bg-transparent px-0 py-3 focus:outline-none focus:border-teal-700 dark:focus:border-teal-400 transition-colors text-lg dark:text-white text-neutral-900 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 resize-none rounded-none" required></textarea>
                </div>
                <button type="submit" className="dark:bg-white bg-neutral-900 dark:hover:bg-neutral-200 hover:bg-teal-900 dark:text-neutral-900 text-white font-medium px-12 py-5 rounded-full transition-all duration-300 w-full sm:w-auto text-xs uppercase tracking-widest mt-6">
                  Request Appointment
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="dark:bg-neutral-950 bg-white px-6 py-24 sm:px-10 lg:px-16 lg:py-32 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-teal-700 dark:text-teal-400 uppercase tracking-widest text-xs font-semibold mb-3 block">Find Us</span>
            <h2 className="font-display text-4xl sm:text-5xl dark:text-white text-neutral-900 mb-6">Our Location</h2>
            <p className="dark:text-neutral-400 text-neutral-500 uppercase tracking-widest text-sm">Visit our state-of-the-art facility.</p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-1 flex flex-col justify-center space-y-8 p-8 sm:p-10 dark:bg-neutral-900 bg-[#FAF9F6] rounded-[2rem]"
            >
              <div>
                <h3 className="font-display text-2xl dark:text-white text-neutral-900 mb-2">Lumina Dental Clinic</h3>
                <p className="dark:text-neutral-400 text-neutral-600 text-lg">
                  123 Safdarjung Enclave<br />
                  New Delhi, 110029<br />
                  India
                </p>
              </div>
              <div>
                <h4 className="font-inter text-xs uppercase tracking-widest font-semibold dark:text-neutral-500 text-neutral-400 mb-2">Hours</h4>
                <ul className="space-y-1 dark:text-neutral-300 text-neutral-700">
                  <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 AM - 7:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 5:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                </ul>
              </div>
              <div>
                <h4 className="font-inter text-xs uppercase tracking-widest font-semibold dark:text-neutral-500 text-neutral-400 mb-2">Contact</h4>
                <p className="dark:text-neutral-300 text-neutral-700">
                  +91 98765 43210<br />
                  hello@luminadental.in
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2 overflow-hidden rounded-[2rem] shadow-xl min-h-[400px]"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.29809939524!2d77.19520861508129!3d28.56079938244621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce27090b8f413%3A0xaec17e08216fcb6e!2sClove%20Dental!5e0!3m2!1sen!2sin!4v1689255146603!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lumina Dental Location"
                className="w-full h-full object-cover"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noreferrer" 
        className={`fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all duration-500 ${showWhatsApp ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-10 invisible'} hover:scale-110`}
        aria-label="Contact on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}

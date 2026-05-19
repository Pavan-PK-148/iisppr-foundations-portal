import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  BookOpen, 
  Calendar, 
  ChevronDown, 
  Clock, 
  FileText, 
  Globe, 
  GraduationCap, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import home from "./assets/home.png";

// --- ADVANCED FRAMER MOTION VARIANTS ---
const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const itemReveal = {
  hidden: { opacity: 0, y: 30, scale: 0.99 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 } 
  }
};

const cardStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const scrollReveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function App() {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="bg-brand-cream min-h-screen font-sans selection:bg-brand-gold selection:text-brand-dark pb-24 md:pb-0 select-none">
      
      {/* 1. GLOBAL RUNNING TOP STRIP */}
      <div className="bg-emerald-950 text-brand-cream text-center py-2.5 px-4 text-[11px] font-bold tracking-widest uppercase border-b border-brand-gold/20 shadow-xs">
        International Institute of SDGs & Public Policy Research
      </div>

      {/* 2. STICKY PREMIUM HEADER NAVIGATION */}
      <nav className="w-full py-4.5 bg-brand-cream/95 backdrop-blur-md border-b border-brand-dark/5 sticky top-0 z-50 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-950 flex items-center justify-center text-brand-gold text-sm font-black font-serif group-hover:rotate-[360deg] transition-transform duration-700 shadow-md">
              IIS
            </div>
            <div>
              <span className="font-serif font-extrabold tracking-widest text-brand-dark text-base block group-hover:text-emerald-800 transition-colors">IISPPR</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-dark/60 font-bold block -mt-0.5">Academy Portal</span>
            </div>
          </motion.div>
          
          <motion.button 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="bg-brand-dark text-brand-cream text-xs px-6 py-3 rounded font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 shadow-sm cursor-pointer border border-transparent hover:border-brand-dark/10"
          >
            Apply Now
          </motion.button>
        </div>
      </nav>

      {/* 3. PERFECTLY CENTERED HERO SECTION & INSTITUTIONAL EMBLEM */}
      <header className="px-6 pt-6 pb-12 md:pt-10 md:pb-16 max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        <motion.div 
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center w-full"
        >
          {/* LOGO IMAGE HUB */}
          <motion.div 
            variants={itemReveal}
            whileHover={{ scale: 1.05 }}
            className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-6 bg-white rounded-full border-2 border-brand-gold/30 flex items-center justify-center p-3.5 shadow-md group cursor-pointer transition-all duration-300 hover:border-emerald-800"
          >
            <img src={home} alt="IISPPR Logo" className="w-full h-full object-contain filter drop-shadow-sm" />
          </motion.div>

          {/* INSTITUTION NAME BRANDING */}
          <motion.div variants={itemReveal} className="mb-6 cursor-pointer group mx-auto">
            <h2 className="font-serif font-black text-3xl md:text-4xl text-brand-dark tracking-widest uppercase group-hover:text-emerald-950 transition-colors">IISPPR</h2>
            <p className="text-[11px] md:text-xs tracking-widest text-brand-dark/60 font-bold mt-1.5 uppercase max-w-xl mx-auto">International Institute of SDGs & Public Policy Research</p>
          </motion.div>

          {/* METRIC BADGE */}
          <motion.div 
            variants={itemReveal}
            className="inline-flex items-center gap-2 border-2 border-brand-gold bg-white px-5 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest mb-10 text-brand-dark shadow-xs cursor-pointer hover:bg-brand-cream/60 hover:scale-102 transition-all"
          >
            <Sparkles size={12} className="text-brand-gold animate-spin" /> Public Policy Foundations Course
          </motion.div>
          
          {/* HERO MAIN TITLE */}
          <motion.h1 
            variants={itemReveal}
            className="text-4xl md:text-7xl font-serif font-black text-brand-dark tracking-tight leading-[1.12] mb-8 max-w-4xl cursor-pointer select-text mx-auto"
          >
            Quantitative Research & <br />
            <span className="text-emerald-800 italic block mt-3">Data Science Program</span>
          </motion.h1>

          {/* CONTENT BRIEF */}
          <motion.p 
            variants={itemReveal}
            className="text-brand-dark/70 max-w-2xl text-sm md:text-base mb-12 leading-relaxed font-semibold select-text mx-auto"
          >
            In a world flooded with technical policy jargon and one-size-fits-all theories, most public policy courses stay trapped in outdated models, ignoring the real forces of power, exclusion, and lived experiences.
          </motion.p>

          {/* HERO CTA BUTTON */}
          <motion.div variants={itemReveal} className="relative group cursor-pointer mx-auto">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-gold to-emerald-800 rounded-lg blur-md opacity-20 group-hover:opacity-45 transition duration-400" />
            <motion.button 
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="relative bg-brand-gold hover:bg-brand-dark-gold text-brand-dark font-black px-12 py-5 rounded-lg text-xs uppercase tracking-widest shadow-xl flex items-center gap-2.5 cursor-pointer border border-brand-dark/5"
            >
              Get Course Now <ArrowUpRight size={15} />
            </motion.button>
          </motion.div>
        </motion.div>
      </header>

      {/* 4. ABOUT THE COURSE SECTION (INCREASED TEXT SIZES) */}
      <section className="py-24 bg-white border-t border-b border-brand-dark/5 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollReveal}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-dark cursor-pointer">About the Course</h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          </motion.div>

          <motion.div 
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Clock, title: "Program Duration", desc: "36 - 50 Hours Over 60 Days" },
              { icon: Calendar, title: "Class Dates", desc: "Starting on 2nd week of March — completely online class" },
              { icon: Users, title: "Class Timings", desc: "Evening Class and Maximum 3 Classes a week" }
            ].map((card, i) => (
              <motion.div 
                key={i}
                variants={itemReveal}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-brand-cream/40 p-10 rounded-2xl border border-brand-dark/5 text-center transition-all duration-300 group hover:border-brand-gold hover:bg-white hover:shadow-xl cursor-pointer"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-brand-dark/5 group-hover:bg-emerald-950 group-hover:text-white transition-all duration-300">
                  <card.icon className="text-brand-gold group-hover:scale-110 transition-transform" size={24} />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-black text-brand-dark mb-3.5 group-hover:text-emerald-900 transition-colors">{card.title}</h3>
                <p className="text-sm text-brand-dark/70 leading-relaxed font-semibold">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. WHAT YOU WILL LEARN GRID */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-dark cursor-pointer">What You'll Learn</h2>
          <p className="text-xs text-brand-dark/50 mt-2 font-bold uppercase tracking-widest">By the end of the course, participants will be able to:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            "Understand key concepts in data science, statistics, and visualization.",
            "Analyze and interpret public datasets and policy indicators.",
            "Apply machine learning and AI-based tools to social problems responsibly.",
            "Identify biases, gaps, and ethical challenges in data-driven governance.",
            "Communicate findings effectively through data storytelling and visualization.",
            "Build a policy data dashboard or applied capstone project relevant to your domain. Network with like-minded professionals in the analytics and data science domain."
          ].map((text, i) => (
            <motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              key={i} 
              className="bg-white p-6 rounded-xl border border-brand-dark/5 flex gap-4 items-start shadow-2xs hover:border-emerald-800 hover:shadow-md transition-all cursor-pointer"
            >
              <span className="w-6 h-6 rounded bg-emerald-50 text-emerald-800 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
              <p className="text-sm text-brand-dark/80 font-semibold leading-relaxed select-text">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. WHAT MAKES THIS COURSE DIFFERENT (SCALED 3D HOVER CARDS) */}
      <section className="bg-brand-dark text-brand-cream py-24 px-6 [perspective:1500px]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-cream cursor-pointer">What Makes This Course Different?</h2>
            <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: "01", title: "Critical, Not Just Technical", text: "We go beyond definitions — unpacking power, participation, and systemic failures." },
              { id: "02", title: "Global and Local Lens", text: "From AI governance to grassroots movements — understand how global trends impact your everyday life." },
              { id: "03", title: "Practical Skills You Can Use", text: "Master tools like data interpretation, ethnography, and policy brief writing to influence real change." },
              { id: "04", title: "Learn to Communicate With Impact", text: "From crafting persuasive briefs to writing academic research — develop skills that resonate with both policymakers and the public." }
            ].map((item, i) => (
              <div key={i} className="group h-72 w-full [perspective:1200px] cursor-pointer">
                <div className="relative h-full w-full rounded-xl transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-lg">
                  
                  {/* FRONT ELEMENT PANEL */}
                  <div className="absolute inset-0 bg-brand-charcoal p-6.5 rounded-xl border border-white/5 flex flex-col justify-between [backface-visibility:hidden] z-20">
                    <div>
                      <span className="font-serif text-3xl font-black text-brand-gold/20 block mb-1.5">{item.id}</span>
                      <h4 className="font-serif font-extrabold text-brand-gold text-lg tracking-wide">{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-brand-cream/40 uppercase tracking-widest font-bold">
                      View Core Focus <ArrowUpRight size={11} />
                    </div>
                  </div>

                  {/* REVERSE FLIP PANEL */}
                  <div className="absolute inset-0 h-full w-full rounded-xl bg-emerald-950 text-brand-cream p-6.5 border-2 border-brand-gold/50 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-center z-10">
                    <h4 className="font-serif font-bold text-brand-gold text-xs uppercase tracking-widest mb-3">Pillar {item.id} Framework</h4>
                    <p className="text-sm font-medium text-brand-cream/90 leading-relaxed select-text">{item.text}</p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHO SHOULD ENROLL & MENTORSHIP */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-dark cursor-pointer">Who Should <span className="underline decoration-brand-gold decoration-2">Enroll</span>?</h2>
          <p className="text-xs text-brand-dark/50 mt-2 font-bold uppercase tracking-widest">Why Get Public Policy & Data Science Certification From IISPPR?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-xl border border-brand-dark/5 shadow-2xs cursor-pointer group hover:border-emerald-800 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center mb-5 text-emerald-800 group-hover:bg-emerald-950 group-hover:text-brand-cream transition-colors">
              <GraduationCap size={22} />
            </div>
            <h4 className="font-serif font-extrabold text-xl text-brand-dark mb-3">Faculty & Mentorship</h4>
            <p className="text-sm text-brand-dark/70 leading-relaxed font-semibold">
              Learn from experienced faculty and practitioners in public policy, data science, and governance innovation. You’ll engage with mentors who bring decades of field experience from academia, government, and international development agencies.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-xl border border-brand-dark/5 shadow-2xs cursor-pointer group hover:border-emerald-800 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center mb-5 text-emerald-800 group-hover:bg-emerald-950 group-hover:text-brand-cream transition-colors">
              <Globe size={22} />
            </div>
            <h4 className="font-serif font-extrabold text-xl text-brand-dark mb-3">About the Fieldwork</h4>
            <p className="text-sm text-brand-dark/70 leading-relaxed font-semibold">
              For the fieldwork, you won't need to travel far. You can conduct it right in your own neighborhood. We'll provide you with detailed instructions on how to carry out the fieldwork in your local area.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 8. GOLD MEDAL RECOGNITION PANEL */}
      <section className="py-14 px-6 max-w-4xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          className="bg-amber-50/50 border-2 border-brand-gold rounded-2xl p-10 md:p-14 shadow-2xs relative overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-md"
        >
          <Award size={42} className="text-brand-gold mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl md:text-3xl font-serif font-black mb-4 text-brand-dark">Gold Medal Recognition for Outstanding Contributors</h3>
          <p className="text-sm md:text-base text-brand-dark/80 leading-relaxed max-w-2xl mx-auto font-semibold mb-6 select-text">
            We believe in celebrating excellence. As part of this course, participants who demonstrate exceptional critical thinking, research skills, and policy analysis will be recognized at the highest level. The authors of the Top 2 Best Papers will be awarded the prestigious Gold Medal, honoring their contribution to advancing meaningful, evidence-based public policy discussions.
          </p>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-950 mb-8 italic">Think critically. Write boldly. Compete for the Gold.</p>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-bold tracking-wide text-emerald-950">
            <span className="bg-white px-4 py-2 rounded-lg border border-brand-gold/20 shadow-3xs">✔ Showcase your work to experts</span>
            <span className="bg-white px-4 py-2 rounded-lg border border-brand-gold/20 shadow-3xs">✔ Gain recognition for your ideas</span>
            <span className="bg-white px-4 py-2 rounded-lg border border-brand-gold/20 shadow-3xs">✔ Set yourself apart with a distinguished achievement on your CV</span>
          </div>
        </motion.div>
      </section>

      {/* 9. PUBLICATION OPPORTUNITY */}
      <section className="bg-emerald-950 text-brand-cream py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <BookOpen size={36} className="text-brand-gold mx-auto mb-4 cursor-pointer" />
          <h3 className="text-3xl font-serif font-black mb-4 cursor-pointer">Publication Opportunity with IISPPR</h3>
          <p className="text-xs text-brand-gold font-bold uppercase tracking-widest mb-4">Only the best articles make it — challenge yourself to be among them. Your research. Your voice. Published.</p>
          <p className="text-sm md:text-base text-brand-cream/80 max-w-2xl mx-auto font-semibold leading-relaxed mb-10 select-text">
            At the International Institute of SDGs and Public Policy Research (IISPPR), we believe learning should lead to real-world recognition. That’s why we’re offering a unique platform for outstanding contributors: The Top Selected Papers from this course will be published as official Book Chapters under IISPPR’s own publication, complete with an ISBN-registered book launch.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            {[
              "Your work will be part of a globally accessible, citable book",
              "Gain academic credibility and showcase your expertise",
              "Strengthen your research profile with a recognized publication",
              "Contribute to a curated volume featuring top ideas in public policy"
            ].map((text, i) => (
              <div key={i} className="flex gap-3.5 items-start bg-white/5 p-4.5 rounded-xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                <CheckCircle size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-brand-cream/90 select-text">✔ {text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CURRICULUM ARCHITECTURE ARCH */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-dark cursor-pointer">Course Structure</h2>
          <p className="text-xs text-brand-dark/50 mt-1.5 font-bold uppercase tracking-widest">18 Power-Packed Lectures, moving from foundations to advanced applications</p>
        </div>

        <div className="space-y-3">
          {[
            { id: "01", title: "Public Policy Concepts, Power & Participation" },
            { id: "02", title: "Policy Processes, Institutions & Global Governance" },
            { id: "03", title: "Tools, Trade-offs, and Health Policy Challenges" },
            { id: "04", title: "Data, Evidence, and Exclusion in Policymaking" },
            { id: "05", title: "AI, Digital Governance, and Crisis Response" },
            { id: "06", title: "Citizen Engagement, Advocacy, and Communication Skills" },
            { id: "07", title: "Ground-Level Research: Ethnography & Community Realities" },
            { id: "08", title: "Writing for Influence: Policy Briefs & Scholarly Publishing" },
            { id: "09", title: "Reflective, Critical Approaches to Future Policy Pathways" }
          ].map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              key={i} 
              className="bg-white p-5 rounded-xl border border-brand-dark/10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-3xs hover:border-brand-gold transition-colors cursor-pointer"
            >
              <div className="flex gap-4 items-center">
                <span className="bg-brand-dark text-brand-gold text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg shrink-0">MODULE {item.id}</span>
                <div>
                  <h4 className="font-serif font-black text-base text-brand-dark">{item.title}</h4>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-lg border border-emerald-100 shrink-0">✔ Included</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 11. FEE & OPERATIONS POLICY PANELS */}
      <section className="bg-brand-cream border-t border-brand-dark/5 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-serif font-black text-brand-dark mb-4">Ready to Understand Policy — And Be Part of Changing It?</h3>
          <p className="text-sm text-brand-dark/70 font-semibold max-w-3xl mx-auto leading-relaxed">
            Public policy isn’t just for politicians, bureaucrats, or global elites. It shapes your life — your rights, your opportunities, your community. This course gives you the tools to decode the system, question power, and contribute to real change — without the barriers of high fees or complicated jargon.
          </p>
          <p className="text-base font-black text-emerald-850 mt-4">Join the Public Policy Foundations Course today — because real understanding should be accessible to everyone.</p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl border border-brand-gold flex flex-col justify-between shadow-3xs cursor-pointer hover:shadow-md transition-all duration-300">
            <div>
              <div className="inline-block bg-brand-gold text-brand-dark text-[10px] font-extrabold uppercase px-2.5 py-1 rounded mb-4">Prelaunch Offer</div>
              <h3 className="text-xl font-serif font-black text-brand-dark mb-3">Fee Structure</h3>
              <p className="text-sm text-brand-dark/70 font-semibold leading-relaxed mb-6 select-text">
                We believe high-quality public policy education shouldn’t be reserved for elites or expensive global programs. It should be accessible to students, young professionals, and change-makers who need it most, especially across the Global South. Get the same critical thinking, data literacy, health policy, and real-world writing skills taught in top international universities for just <strong className="text-emerald-800 font-extrabold">₹2,999</strong>.
              </p>
            </div>
            <button className="w-full py-4 bg-brand-dark text-brand-cream rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 shadow-2xs cursor-pointer">
              Get Course Now
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl border border-brand-dark/5 flex flex-col justify-between shadow-3xs cursor-pointer hover:border-red-950 hover:shadow-md transition-all duration-300">
            <div>
              <h3 className="text-xl font-serif font-black text-red-950 mb-3">Refund Policy</h3>
              <p className="text-sm text-brand-dark/70 font-semibold leading-relaxed mb-6 select-text">
                This course is designed to be affordable and accessible — providing global-quality public policy education at a fraction of typical costs. To maintain this pricing and ensure access for as many learners as possible, <strong className="text-red-950 font-extrabold">all course fees are non-refundable</strong>.
              </p>
            </div>
            <p className="text-[11px] font-bold italic text-brand-dark/40 select-text">* We encourage you to review the course details thoroughly and ensure it aligns with your learning goals before enrolling.</p>
          </div>
        </div>
      </section>

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-brand-dark cursor-pointer">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {[
            { q: "1️⃣ Who is this course for?", a: "Designed for students, young professionals, and everyday change-makers — especially from the Global South — who want to decode systems of governance and create a tangible real-world impact." },
            { q: "2️⃣ Do I need prior knowledge of public policy?", a: "No prior technical or operational policy backgrounds are required. We explore frameworks directly from fundamental principles upwards without complex structural jargon barriers." },
            { q: "3️⃣ What is the duration and format of the course?", a: "36 to 50 comprehensive content layout hours delivered completely online as live streaming classes structured smoothly across a 60-day window layout." },
            { q: "4️⃣ Will I get a certificate?", a: "Yes, fully validated institutional credential certifications are officially issued and registered by IISPPR upon successful completion." },
            { q: "5️⃣ What’s the course fee?", a: "The exclusive prelaunch registration tier is locked at a highly accessible investment rate of just ₹2,999. Click 'Get Course Now' to claim your allocation." }
          ].map((faq, idx) => (
            <div key={idx} className="bg-brand-dark text-brand-cream rounded-xl overflow-hidden shadow-3xs border border-white/5">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left px-6 py-4.5 font-bold text-[11px] uppercase tracking-wider hover:text-brand-gold transition-colors duration-200 cursor-pointer"
              >
                <span>{faq.q}</span>
                <motion.div 
                  animate={{ rotate: activeFaq === idx ? 180 : 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <ChevronDown size={14} className="text-brand-cream/60" />
                </motion.div>
              </button>
              
              <AnimatePresence initial={false}>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="bg-brand-charcoal text-brand-cream/80 text-xs md:text-sm font-semibold leading-relaxed border-t border-white/5"
                  >
                    <p className="p-6 whitespace-pre-line select-text">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 13. STICKY MOBILE POSITION FOOTER */}
      <div className="fixed bottom-0 left-0 right-0 bg-brand-gold text-brand-dark py-4 px-6 z-40 shadow-2xl flex justify-between items-center md:hidden border-t border-brand-dark-gold/20">
        <span className="text-[10px] font-black uppercase tracking-widest cursor-pointer">Limited Slots Open</span>
        <button className="bg-brand-dark text-brand-cream font-bold text-[10px] uppercase tracking-widest px-5 py-2.5 rounded dynamic-shadow-xs cursor-pointer">
          Claim Offer Now
        </button>
      </div>

      {/* 14. FIXED DESKTOP FLOATING CTA BAR */}
      <div className="hidden md:flex fixed bottom-8 right-8 z-40">
        <motion.button 
          whileHover={{ y: -4, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="bg-brand-gold hover:bg-brand-dark text-brand-dark hover:text-brand-cream font-black text-xs uppercase tracking-widest px-7 py-4.5 rounded-xl shadow-xl border border-brand-dark/5 flex items-center gap-2.5 transition-colors duration-300 cursor-pointer"
        >
          Claim Offer Now <ArrowUpRight size={14} />
        </motion.button>
      </div>

      {/* 15. INSTITUTIONAL SYSTEM FOOTER */}
      <footer className="bg-brand-dark text-brand-cream/40 text-[10px] py-16 px-6 border-t border-white/5 text-center pb-28 md:pb-16">
        <p className="font-serif text-brand-cream text-xs font-bold tracking-widest mb-2.5 uppercase cursor-pointer">IISPPR Academy Systems</p>
        <p className="max-w-md mx-auto mb-1 opacity-70 select-text">Advancing systemic governance benchmarks through structural public policy workflows.</p>
        <p className="select-text">© 2026 International Institute of SDGs and Public Policy Research. All rights reserved.</p>
      </footer>

    </div>
  );
}
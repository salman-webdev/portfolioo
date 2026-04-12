import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Smartphone, 
  Globe, 
  Terminal, 
  Cpu, 
  Send, 
  ChevronDown, 
  Menu, 
  X,
  FileText
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import profileImage from './images/salman.jpg';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6",
      isScrolled ? "bg-white/80 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] py-4" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-extrabold tracking-tighter text-slate-900"
        >
          SALMAN<span className="text-indigo-600">.</span>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-indigo-600 transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all duration-300 shadow-lg shadow-slate-200"
          >
            Start a Project
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-widest text-slate-600"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-violet-500/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.02) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Available for Strategic Partnerships</span>
          </div>

          <h1 className="text-7xl md:text-8xl font-display font-extrabold text-slate-900 leading-[0.9] tracking-tighter mb-8">
            Engineering <br /> 
            <span className="text-indigo-600">Excellence.</span>
          </h1>

          <p className="text-xl text-slate-500 max-w-lg mb-12 leading-relaxed font-medium">
            Architecting high-performance digital ecosystems with a focus on 
            scalability, precision, and sophisticated user experiences.
          </p>

          <div className="flex flex-wrap gap-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-indigo-600 transition-all duration-300 shadow-xl shadow-slate-200"
            >
              View Case Studies
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold uppercase tracking-widest text-xs hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300"
            >
              Connect Now
            </motion.a>
          </div>

          <div className="mt-16 flex items-center gap-12 border-t border-slate-100 pt-12">
            <div>
              <p className="text-3xl font-display font-bold text-slate-900">05+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Years in Engineering</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-slate-900">40+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Systems Deployed</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-slate-900">100%</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Client Satisfaction</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 bg-white p-8 rounded-[48px] shadow-2xl shadow-slate-200 border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="font-mono text-sm text-slate-600 leading-relaxed">
              <p className="text-indigo-600">const</p> <p className="inline">engineer = &#123;</p>
              <div className="pl-6">
                <p>name: <span className="text-emerald-600">"Salman Babangida"</span>,</p>
                <p>focus: <span className="text-emerald-600">"System Architecture"</span>,</p>
                <p>stack: [<span className="text-emerald-600">"React"</span>, <span className="text-emerald-600">"Node"</span>, <span className="text-emerald-600">"Cloud"</span>],</p>
                <p>philosophy: <span className="text-emerald-600">"Clean Code, Scalable Design"</span></p>
              </div>
              <p>&#125;;</p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-violet-600/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div>
                {/* <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                /> */}
            </div>
            {/* <div className="aspect-square rounded-[60px] bg-slate-100 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10" />
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-[40px] flex items-center justify-center">
                  <Cpu className="w-24 h-24 text-slate-300" />
                </div>
              </div>
            </div> */}
            <div>
              <></>
            </div>

        
            {/* <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[32px] shadow-2xl shadow-slate-200 border border-slate-100 max-w-[240px]">
              <p className="text-4xl font-display font-bold text-slate-900 mb-2">05+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 leading-relaxed">
                Years of Engineering Excellence
              </p>
            </div> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8">
              The Architect
            </div>
            <h2 className="text-5xl font-display font-extrabold text-slate-900 leading-tight mb-8">
              Bridging Vision <br /> with Technical <br /> <span className="text-indigo-600">Precision.</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed font-medium">
              I specialize in building robust, scalable web applications that solve 
              complex business challenges. My approach combines architectural 
              thinking with a deep passion for clean, maintainable code.
            </p>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed font-medium">
              From conceptualizing system designs to implementing pixel-perfect 
              interfaces, I ensure every line of code serves a strategic purpose 
              in the overall product ecosystem.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-900">Strategy</p>
                <p className="text-sm text-slate-500">System Design & Planning</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-900">Execution</p>
                <p className="text-sm text-slate-500">High-Performance Dev</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "System Architecture",
      description: "Designing scalable, resilient backends and cloud infrastructures that power modern digital products.",
      icon: <Terminal className="w-8 h-8" />,
      color: "bg-indigo-50"
    },
    {
      title: "Interface Engineering",
      description: "Crafting sophisticated, high-fidelity user interfaces with a focus on performance and accessibility.",
      icon: <Palette className="w-8 h-8" />,
      color: "bg-violet-50"
    },
    {
      title: "Performance Strategy",
      description: "Optimizing digital ecosystems for maximum speed, security, and conversion-driven user flows.",
      icon: <Cpu className="w-8 h-8" />,
      color: "bg-emerald-50"
    }
  ];

  return (
    <section id="services" className="py-32 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-block px-4 py-1.5 bg-white text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8 shadow-sm border border-slate-100">
            Capabilities
          </div>
          <h2 className="text-5xl font-display font-extrabold text-slate-900 leading-tight mb-8">
            Strategic Solutions for <br /> Modern Enterprises.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[48px] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-indigo-600/20 transition-all duration-500 group"
            >
              <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:scale-110", service.color)}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-6">{service.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: "Engineering",
      skills: ["React", "TypeScript", "Node.js", "Express", "Next.js", "GraphQL"]
    },
    {
      title: "Architecture",
      skills: ["AWS", "Docker", "PostgreSQL", "MongoDB", "Redis", "CI/CD"]
    },
    {
      title: "Design",
      skills: ["Tailwind CSS", "Framer Motion", "Figma", "UI/UX", "Design Systems"]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-10">{group.title}</h3>
              <div className="flex flex-wrap gap-4">
                {group.skills.map(skill => (
                  <span 
                    key={skill}
                    className="px-6 py-3 bg-slate-50 text-slate-900 rounded-2xl text-sm font-bold border border-slate-100 hover:border-indigo-600/30 hover:bg-white transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Projects = () => {
  const projects = [
    {
      title: "TINGDOG",
      category: "E-Commerce Architecture",
      description: "A high-conversion landing system for a premium pet services brand, focusing on performance and user flow.",
      tags: ["React", "Tailwind", "Performance"],
      image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800",
      link: "https://salman-webdev.github.io/tingdog/"
    },
    {
      title: "SALS BAKERY",
      category: "Brand Identity",
      description: "A visual-first digital experience for a luxury bakery, emphasizing high-fidelity imagery and smooth interactions.",
      tags: ["UI/UX", "Responsive", "Animation"],
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
      link: "https://salman-webdev.github.io/salman-bakery/"
    },
    {
      title: "DICE GAME",
      category: "Interactive Logic",
      description: "A complex logic-based interactive application demonstrating state management and vanilla JavaScript proficiency.",
      tags: ["JavaScript", "Logic", "UX"],
      image: "https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&q=80&w=800",
      link: "https://salman-webdev.github.io/dicee-game/"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
              Portfolio
            </div>
            <h2 className="text-5xl font-display font-extrabold text-slate-900 leading-tight">
              Selected Digital <br /> Case Studies.
            </h2>
          </div>
          <a href="#" className="text-indigo-600 font-bold text-sm uppercase tracking-widest flex items-center gap-3 hover:gap-4 transition-all duration-300">
            View Archive <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-8 shadow-2xl shadow-slate-200">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-10 text-center">
                  <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-4">{project.category}</p>
                  <h4 className="text-2xl font-display font-bold text-white mb-6">{project.title}</h4>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-white text-slate-900 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all duration-300"
                  >
                    View Project
                  </a>
                </div>
              </div>
              <div className="flex gap-3 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{project.title}</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-slate-900 text-white overflow-hidden relative">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 -z-0 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-0 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-white/5 text-indigo-400 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8 border border-white/10">
              Get in Touch
            </div>
            <h3 className="text-6xl font-display font-extrabold mb-10 leading-[0.95] tracking-tighter">
              Let's Architect <br /> Your Next <br /> <span className="text-indigo-400">Success.</span>
            </h3>
            <p className="text-xl text-slate-400 mb-16 max-w-md leading-relaxed font-medium">
              Currently accepting new projects and consulting engagements. 
              Let's discuss how we can elevate your digital presence.
            </p>

            <div className="space-y-10">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 border border-white/10">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Direct Email</p>
                  <a href="mailto:alli.salman16@gmail.com" className="text-xl font-bold hover:text-indigo-400 transition-colors">
                    alli.salman16@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 border border-white/10">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Location</p>
                  <p className="text-xl font-bold">Nigeria, Remote Worldwide</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-12 rounded-[48px] backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 transition-all duration-300 placeholder:text-slate-700"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 transition-all duration-300 placeholder:text-slate-700"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 transition-all duration-300 placeholder:text-slate-700"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Project Details</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 transition-all duration-300 resize-none placeholder:text-slate-700"
                  placeholder="Tell me about your vision..."
                />
              </div>
              <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-indigo-700 transition-all duration-300 shadow-2xl shadow-indigo-900/40 flex items-center justify-center gap-3">
                Send Inquiry
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const Footer = () => {
  return (
    <footer className="py-12 bg-slate-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} ALLI SALMAN BABANGIDA. All rights reserved.
        </p>
        <div className="flex items-center gap-8">
          <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
          <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

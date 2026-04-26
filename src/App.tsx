import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  User, 
  Send,
  Download,
  Terminal,
  Cpu,
  Database,
  Globe,
  Plus,
  X,
  Upload,
  CheckCircle2,
  Loader2,
  Code
} from 'lucide-react';
import { ResumeData } from './types';
import { DEFAULT_RESUME_DATA } from './constants';
import { cn } from './lib/utils';
import { parseResumeWithAI } from './services/geminiService';
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export default function App() {
  const [data, setData] = React.useState<ResumeData>(DEFAULT_RESUME_DATA);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [showUploader, setShowUploader] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'services', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsGenerating(true);
    setShowUploader(false);

    try {
      let text = '';
      if (file.type === 'application/pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map((item: any) => item.str);
          fullText += strings.join(' ') + '\n';
        }
        text = fullText;
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else {
        text = await file.text();
      }

      const parsedData = await parseResumeWithAI(text);
      setData(parsedData);
    } catch (error) {
      console.error("Error parsing resume:", error);
      alert("Failed to parse resume. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Terminal className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight uppercase">DevPort</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['home', 'about', 'skills', 'experience', 'projects', 'services', 'contact'].map((section) => (
            <a 
              key={section}
              href={`#${section}`}
              className={cn(
                "text-sm font-medium transition-colors hover:text-indigo-600 capitalize",
                activeSection === section ? "text-indigo-600" : "text-slate-500"
              )}
            >
              {section}
            </a>
          ))}
        </div>

        <button 
          onClick={() => setShowUploader(true)}
          className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Profile</span>
        </button>
      </nav>

      {/* Main Content */}
      <main>
        {isGenerating ? (
          <div className="h-screen flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
            <div className="text-center">
              <h2 className="text-2xl font-display font-bold">Generating Portfolio...</h2>
              <p className="text-slate-500">Extracting details and crafting your premium UI.</p>
            </div>
          </div>
        ) : (
          <>
            <Hero data={data} />
            <About data={data} />
            <Skills data={data} />
            <ExperienceSection data={data} />
            <ProjectsSection data={data} />
            <ServicesSection services={data.services} />
            <ContactSection data={data} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Terminal className="text-indigo-600 w-6 h-6" />
            <span className="font-display font-bold text-lg tracking-tight uppercase">DevPort</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {data.fullName}. Built with Gemini AI & DevPort.
          </p>
          <div className="flex gap-4">
            {data.socialLinks.github && (
              <a href={data.socialLinks.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            {data.socialLinks.linkedin && (
              <a href={data.socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </footer>

      {/* Uploader Modal */}
      <AnimatePresence>
        {showUploader && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative"
            >
              <button 
                onClick={() => setShowUploader(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold mb-2">Upload Resume</h2>
                <p className="text-slate-500 text-sm">Upload your PDF or DOCX resume to auto-generate your portfolio.</p>
              </div>

              <label className="group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-10 h-10 text-slate-300 group-hover:text-indigo-500 mb-4 transition-colors" />
                  <p className="mb-2 text-sm text-slate-500 font-semibold group-hover:text-indigo-600">Click to upload</p>
                  <p className="text-xs text-slate-400">PDF or DOCX (Max 10MB)</p>
                </div>
                <input type="file" className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileUpload} />
              </label>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Hero({ data }: { data: ResumeData }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden bg-white pt-32">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
            Software Engineer Portfolio
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tight">
            I'm <span className="gradient-text">{data.fullName}</span>, <br />
            a <span className="text-slate-900">{data.role}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            {data.about.split('.')[0]}. specialized in {data.techStack.slice(0, 3).join(', ')} and complex system design.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2">
              Get In Touch
              <Send className="w-4 h-4" />
            </a>
            <a href="#projects" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all flex items-center gap-2">
              View My Work
              <Github className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 flex flex-wrap justify-center items-center gap-10 opacity-60 grayscale hover:grayscale-0 transition-all cursor-default"
        >
          {data.techStack.map((tech) => (
            <span key={tech} className="font-display font-bold text-xl text-slate-400 hover:text-indigo-600 transition-colors uppercase">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function About({ data }: { data: ResumeData }) {
  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           viewport={{ once: true }}
           initial={{ x: -40, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-display font-bold mb-6">About Me</h2>
          <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
            <p>{data.about}</p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h4 className="text-3xl font-display font-bold text-indigo-600">1+</h4>
                <p className="text-sm text-slate-500 font-medium">Years Experience</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h4 className="text-3xl font-display font-bold text-indigo-600">{data.projects.length}+</h4>
                <p className="text-sm text-slate-500 font-medium">Projects Built</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           viewport={{ once: true }}
           initial={{ x: 40, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           transition={{ duration: 0.6 }}
           className="relative"
        >
          <div className="aspect-square bg-indigo-600 rounded-[3rem] overflow-hidden rotate-3 relative z-10">
            <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 to-violet-500/20 mix-blend-overlay" />
            <div className="w-full h-full flex items-center justify-center p-12 text-white/10">
              <Code2 className="w-full h-full" />
            </div>
          </div>
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-[3rem] -rotate-3 z-0" />
        </motion.div>
      </div>
    </section>
  );
}

function Skills({ data }: { data: ResumeData }) {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Tech Stack & Skills</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Modern tools and technologies I use to build high-performance software solutions.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.skills.map((category, index) => (
            <motion.div 
              key={category.category}
              viewport={{ once: true }}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-50 transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                {index === 0 && <Code className="w-6 h-6" />}
                {index === 1 && <Globe className="w-6 h-6" />}
                {index === 2 && <Database className="w-6 h-6" />}
                {index === 3 && <Cpu className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-display font-bold mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold">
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
}

function ExperienceSection({ data }: { data: ResumeData }) {
  return (
    <section id="experience" className="section-padding bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Experience Timeline</h2>
          <p className="text-slate-500">My professional journey in the software industry.</p>
        </div>

        <div className="relative space-y-12">
          <div className="absolute top-0 left-0 md:left-1/2 bottom-0 w-px bg-slate-200 -translate-x-1/2 hidden md:block" />
          
          {data.experience.map((exp, index) => (
            <motion.div 
              key={exp.company + index}
              viewport={{ once: true }}
              initial={{ x: index % 2 === 0 ? -40 : 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className={cn(
                "relative flex flex-col md:flex-row items-center gap-12",
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              )}
            >
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold z-10 shrink-0 shadow-lg shadow-indigo-100">
                {index + 1}
              </div>

              <div className={cn(
                "bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex-1 w-full",
                index % 2 === 0 ? "md:text-right" : "md:text-left"
              )}>
                <span className="text-indigo-600 font-bold text-sm tracking-widest uppercase mb-2 block">{exp.duration}</span>
                <h3 className="text-2xl font-display font-bold mb-1">{exp.role}</h3>
                <h4 className="text-lg text-slate-500 font-medium mb-4">{exp.company}</h4>
                <ul className={cn(
                  "space-y-3 text-slate-600",
                  index % 2 === 0 ? "md:items-end flex flex-col" : "md:items-start flex flex-col"
                )}>
                  {exp.responsibilities.map((req, i) => (
                    <li key={i} className="flex items-center gap-2">
                       <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                       <span className="text-sm">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ data }: { data: ResumeData }) {
  return (
    <section id="projects" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Featured Projects</h2>
            <p className="text-slate-500 max-w-xl">A selection of my best work, ranging from complex backends to interactive frontends.</p>
          </div>
          <a href={data.socialLinks.github} target="_blank" rel="noreferrer" className="px-6 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
            View Github
            <Github className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, index) => (
            <motion.div 
              key={project.title}
              viewport={{ once: true }}
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all group"
            >
              <div className="aspect-video bg-indigo-100 flex items-center justify-center p-8 group-hover:bg-indigo-600 transition-colors">
                 <Terminal className="w-16 h-16 text-indigo-300 group-hover:text-indigo-200" />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold mb-3">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
                  {project.links?.github && (
                    <a href={project.links.github} className="text-slate-400 hover:text-indigo-600 transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.links?.live && (
                    <a href={project.links.live} className="text-slate-400 hover:text-indigo-600 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ services }: { services: string[] }) {
  return (
    <section id="services" className="section-padding bg-indigo-900 text-white rounded-[4rem] mx-6 md:mx-12 lg:mx-24 mb-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-3xl -mr-48 -mt-48 rounded-full" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Expertise & Services</h2>
          <p className="text-indigo-200 max-w-xl mx-auto">Professional solutions tailored to modern business needs.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={service}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/20 transition-all flex items-center gap-4"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">{service}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({ data }: { data: ResumeData }) {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-display font-bold mb-8">Let's build something <span className="gradient-text">extraordinary</span>.</h2>
            <p className="text-lg text-slate-500 mb-12">
              Interested in working together? Drop me a message or find me on social media. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email</h4>
                  <a href={`mailto:${data.email}`} className="text-lg font-bold hover:text-indigo-600 transition-colors">{data.email}</a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Phone</h4>
                  <p className="text-lg font-bold">{data.phone}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              {[
                { icon: Github, link: data.socialLinks.github },
                { icon: Linkedin, link: data.socialLinks.linkedin },
                { icon: Code2, link: data.socialLinks.leetcode }
              ].filter(s => s.link).map((social, i) => (
                <a key={i} href={social.link} target="_blank" rel="noreferrer" className="w-12 h-12 border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"></textarea>
              </div>
              <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-3 group">
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-24 pt-12 border-t border-slate-100 text-center">
           <button className="bg-white px-8 py-4 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all flex items-center gap-2 mx-auto">
              <Download className="w-5 h-5 text-indigo-600" />
              Download Full Resume
           </button>
        </div>
      </div>
    </section>
  );
}

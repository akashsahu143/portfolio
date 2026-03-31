import { useState } from 'react'

function App() {
  // ===== EDIT YOUR DETAILS HERE =====
  const name = "Your Name";
  const tagline = "Full-Stack Developer | React Enthusiast | Building the Future";
  const about = `Paste your LinkedIn "About" section here.

Your professional summary: highlight your experience, skills, achievements, and what makes you unique. 

Example: 
"Passionate full-stack developer with 5+ years experience in React, Node.js, and cloud technologies. Love creating scalable apps and solving complex problems. Open to collaborations!"`;
  
  const projects = [
    {
      name: "Project 1 Name",
      desc: "Brief description of the project, technologies used, and key features. GitHub stars/forks if applicable.",
      url: "https://github.com/yourusername/project1"
    },
    {
      name: "Project 2 Name", 
      desc: "Brief description...",
      url: "https://github.com/yourusername/project2"
    },
    // Add more projects here - up to 6 for best look
    {
      name: "Project 3 Name",
      desc: "Brief description...",
      url: "https://github.com/yourusername/project3"
    }
  ];

  const skills = [
    "React", "Tailwind CSS", "Node.js", "Python", "MongoDB", "Docker",
    "JavaScript", "TypeScript", "Next.js", "Prisma"
    // Edit and add your skills
  ];

  const linkedinUrl = "https://linkedin.com/in/yourusername";
  const githubUrl = "https://github.com/yourusername";

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo - replace with email API like EmailJS
    alert(`Thank you, ${formData.name}! Your message has been sent. (Demo)`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="glass fixed w-full z-50 px-6 py-4 top-6 left-1/2 -translate-x-1/2 max-w-6xl rounded-2xl mx-auto">
        <div className="flex justify-between items-center">
          <a href="#hero" className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 bg-clip-text text-transparent">
            {name.split(' ')[0]}
          </a>
          <ul className="hidden md:flex space-x-8">
            <li><a href="#about" className="hover:text-emerald-400 transition-all duration-300">About</a></li>
            <li><a href="#projects" className="hover:text-emerald-400 transition-all duration-300">Projects</a></li>
            <li><a href="#skills" className="hover:text-emerald-400 transition-all duration-300">Skills</a></li>
            <li><a href="#contact" className="hover:text-emerald-400 transition-all duration-300">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center pt-28 px-6 overflow-hidden">
        <div className="text-center max-w-4xl mx-auto glass p-16 rounded-[4rem] glass-hover mb-24 animate-float">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 bg-gradient-to-r from-emerald-400 via-white to-emerald-200 bg-clip-text text-transparent leading-tight">
            {name}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 font-light mb-16 max-w-3xl mx-auto leading-relaxed">
            {tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            <a href="#projects" className="btn btn-primary text-lg py-6 px-10 text-xl">Explore Projects</a>
            <a href="#contact" className="btn text-lg py-6 px-10 text-xl">Let's Connect</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-40 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass p-16 rounded-[3rem] glass-hover max-w-4xl mx-auto">
            <h2 className="text-6xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-slate-100 bg-clip-text text-transparent">About Me</h2>
            <div className="prose prose-xl max-w-none text-slate-300 leading-relaxed text-lg">
              <p>{about}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-40 px-6 bg-gradient-to-b from-slate-900/30 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl font-bold text-center mb-24 bg-gradient-to-r from-emerald-400 to-slate-100 bg-clip-text text-transparent">Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <div 
                key={skill} 
                className="badge text-center py-12 px-8 glass-hover hover:scale-105 transition-all duration-300 animate-float"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-2xl font-bold text-emerald-400 mb-2">{skill}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl font-bold text-center mb-24 bg-gradient-to-r from-emerald-400 to-slate-100 bg-clip-text text-transparent">Featured Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group glass p-10 rounded-[2.5rem] glass-hover h-full hover:-translate-y-4 transition-all duration-500">
                <div className="h-48 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-2xl mb-8 group-hover:scale-105 transition-transform duration-500"></div>
                <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-emerald-400 transition-colors">{project.name}</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">{project.desc}</p>
                <a 
                  href={project.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn w-full justify-center font-semibold"
                >
                  View on GitHub →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-40 px-6 bg-gradient-to-t from-slate-900/80 to-transparent">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl font-bold text-center mb-24 bg-gradient-to-r from-emerald-400 to-slate-100 bg-clip-text text-transparent">Get In Touch</h2>
          <form onSubmit={handleSubmit} className="glass p-16 rounded-[3rem] max-w-2xl mx-auto space-y-8">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-6 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 text-white placeholder-slate-500 text-xl transition-all"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-6 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 text-white placeholder-slate-500 text-xl transition-all"
                required
              />
            </div>
            <div>
              <textarea
                rows="6"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-6 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 text-white placeholder-slate-500 text-xl resize-vertical transition-all"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full text-xl py-8 font-semibold shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xl text-slate-500 mb-8">© 2024 {name}. Made with ❤️ using React & Tailwind CSS.</p>
          <div className="flex justify-center items-center gap-8 text-2xl">
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-all duration-300 hover:scale-110" aria-label="LinkedIn">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-all duration-300 hover:scale-110" aria-label="GitHub">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App


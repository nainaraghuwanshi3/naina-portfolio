import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              NSR
            </h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition">Home</a>
              <a href="#about" className="hover:text-purple-400 transition">About</a>
              <a href="#experience" className="hover:text-purple-400 transition">Experience</a>
              <a href="#assignments" className="hover:text-purple-400 transition">Assignments</a>
              <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-4 pb-4">
              <a href="#home" className="block hover:text-purple-400 transition">Home</a>
              <a href="#about" className="block hover:text-purple-400 transition">About</a>
              <a href="#experience" className="block hover:text-purple-400 transition">Experience</a>
              <a href="#assignments" className="block hover:text-purple-400 transition">Assignments</a>
              <a href="#contact" className="block hover:text-purple-400 transition">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
            Naina Singh Raghuwanshi
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Computer Science Student | Event Organizer | Creative Enthusiast
          </p>
          <div className="flex justify-center space-x-4">
            <a href="#contact" className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold transition transform hover:scale-105">
              Get In Touch
            </a>
            <a href="#about" className="border border-purple-400 hover:bg-purple-400/10 px-8 py-3 rounded-full font-semibold transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">About Me</h3>
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-8 border border-purple-500/20">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I'm currently in my 5th semester of the 5-year Integrated Masters in Computer Application program at 
              <span className="text-purple-400 font-semibold"> International Institute of Professional Studies, Devi Ahilya Vishwavidyalaya, Indore</span>.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond academics, I'm passionate about organizing events and fostering creative communities. I've had the privilege 
              of hosting major events like TEDx and being an active member of the Port Club, where I've honed my leadership, 
              communication, and organizational skills.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">Experience & Activities</h3>
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition">
              <h4 className="text-2xl font-semibold text-purple-400 mb-2">TEDx Event Host</h4>
              <p className="text-gray-400 mb-3">International Institute of Professional Studies</p>
              <p className="text-gray-300">
                Hosted and organized TEDx events, coordinating with speakers, managing logistics, and ensuring 
                seamless execution of thought-provoking sessions that inspired the college community.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition">
              <h4 className="text-2xl font-semibold text-purple-400 mb-2">Port Club Member</h4>
              <p className="text-gray-400 mb-3">International Institute of Professional Studies</p>
              <p className="text-gray-300">
                Active member of the Port Club, participating in various cultural and creative activities, 
                contributing to event planning, and fostering a vibrant campus culture.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition">
              <h4 className="text-2xl font-semibold text-purple-400 mb-2">Integrated Masters - MCA</h4>
              <p className="text-gray-400 mb-3">5th Semester | DAVV Indore</p>
              <p className="text-gray-300">
                Pursuing a comprehensive program combining undergraduate and postgraduate studies in Computer Applications, 
                developing strong technical skills in programming, software development, and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Assignments Section */}
      <section id="assignments" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">My Assignments</h3>
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur rounded-2xl p-8 border border-purple-500/30 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink size={40} />
              </div>
              <h4 className="text-2xl font-semibold mb-4">YouTube Playlist</h4>
              <p className="text-gray-300 mb-6">
                Check out my collection of assignments and projects showcasing my work throughout the semester.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
              <input 
                type="text" 
                placeholder="https://youtube.com/playlist?list=PLtkI5zw21C7hz676SRD4poLql3Wwc1Jdh&si=CvxbX_OYEhFbvmis"
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <a 
              href="#" 
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
            >
              View Playlist
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-12">Get In Touch</h3>
          <p className="text-xl text-gray-300 mb-8">
            I'm always excited to connect with fellow students, professionals, and collaborators. Feel free to reach out!
          </p>
          <div className="flex justify-center space-x-6">
            <a href="mailto:naina@example.com" className="bg-purple-600 hover:bg-purple-700 p-4 rounded-full transition transform hover:scale-110">
              <Mail size={24} />
            </a>
            <a href="#" className="bg-purple-600 hover:bg-purple-700 p-4 rounded-full transition transform hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="#" className="bg-purple-600 hover:bg-purple-700 p-4 rounded-full transition transform hover:scale-110">
              <Github size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto text-center text-gray-400">
          <p>© 2024 Naina Singh Raghuwanshi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
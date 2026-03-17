import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'experience', 'tech', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Tech Stack', href: '#tech' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full bg-primary-dark/70 ${isScrolled ? 'backdrop-blur-xl shadow-lg shadow-accent-blue/10' : 'backdrop-blur-md shadow-sm'} z-50 transition-all duration-300 border-b border-accent-blue/10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            SK
          </div>

          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`text-gray-300 hover:text-accent-blue transition-colors duration-300 font-medium ${activeSection === item.href.slice(1) ? 'text-accent-blue' : ''}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/resume.pdf"
              download="Saurabh_Kumar_Resume.pdf"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-button text-white rounded-lg font-medium hover:shadow-lg hover:shadow-accent-blue/50 transform hover:scale-105 transition-all duration-300"
            >
              <Download size={18} />
              Download CV
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-accent-blue/10 hover:bg-accent-blue/20 transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon size={20} className="text-gray-700" />
              ) : (
                <Sun size={20} className="text-yellow-400" />
              )}
            </button>

            <button
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-primary-dark/80 backdrop-blur-md border-t border-accent-blue/10 transition-colors duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors duration-300"
              >
                {item.name}
              </button>
            ))}
            <a
              href="/resume.pdf"
              download="Saurabh_Kumar_Resume.pdf"
              className="block w-full text-left px-3 py-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-md font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              <Download size={18} className="inline mr-2" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

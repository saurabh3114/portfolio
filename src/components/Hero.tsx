import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-dark relative overflow-hidden"
    >
      {/* Decorative glow elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-blue/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple/15 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-accent-blue font-medium text-lg">Hello, I'm</p>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-purple bg-clip-text text-transparent">
                Saurabh Kumar
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-300 font-medium">
                Data Science Student & Developer
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                Passionate about building intelligent applications and solving real-world problems with data and technology.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-gradient-button text-white rounded-lg font-medium hover:shadow-2xl hover:shadow-accent-blue/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                View Projects
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border-2 border-accent-indigo text-accent-indigo rounded-lg font-medium hover:bg-accent-indigo/10 hover:shadow-lg transition-all duration-300"
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/30 to-accent-purple/20 rounded-full blur-2xl"></div>
              <img
                src="/profile.jpg"
                alt="Saurabh Kumar"
                className="w-80 h-80 md:w-96 md:h-96 rounded-full object-cover shadow-2xl relative z-10 border-2 border-accent-blue/30"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

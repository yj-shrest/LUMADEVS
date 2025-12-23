import React, { useState, useEffect } from 'react';
import { Code, Zap, Shield, Users, ArrowRight, Star, Menu, X, ChevronLeft, ChevronRight, Smartphone, Globe, Database, Cloud } from 'lucide-react';

export default function LumaDevsWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentCase, setCurrentCase] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const services = [
    { icon: <Globe className="w-8 h-8" />, title: 'Web Development', desc: 'Custom web applications built with modern frameworks' },
    { icon: <Smartphone className="w-8 h-8" />, title: 'Mobile Apps', desc: 'Native and cross-platform mobile solutions' },
    { icon: <Database className="w-8 h-8" />, title: 'Backend Systems', desc: 'Scalable APIs and database architecture' },
    { icon: <Cloud className="w-8 h-8" />, title: 'Cloud Solutions', desc: 'DevOps, hosting, and infrastructure management' },
    { icon: <Code className="w-8 h-8" />, title: 'Custom Software', desc: 'Tailored solutions for unique business needs' },
    { icon: <Shield className="w-8 h-8" />, title: 'Security & Testing', desc: 'Comprehensive QA and security audits' },
  ];

  const caseStudies = [
    { client: 'TechCorp', metric: '300% ROI', logo: 'TC', result: 'Reduced deployment time by 75%' },
    { client: 'StartupXYZ', metric: '50K Users', logo: 'SX', result: 'Launched MVP in 8 weeks' },
    { client: 'Enterprise Co', metric: '99.9% Uptime', logo: 'EC', result: 'Migrated legacy system seamlessly' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'CTO, TechCorp', text: 'LUMA DEVS transformed our vision into reality. Their attention to detail and technical expertise is unmatched.', rating: 5 },
    { name: 'Michael Chen', role: 'Founder, StartupXYZ', text: 'Working with LUMA was seamless. They delivered ahead of schedule and the quality exceeded our expectations.', rating: 5 },
    { name: 'Emily Rodriguez', role: 'Product Manager, Enterprise Co', text: 'The team at LUMA DEVS brought innovative solutions to complex problems. Highly recommended!', rating: 5 },
  ];

  const reasons = [
    { icon: <Zap className="w-12 h-12" />, title: 'Lightning Fast', desc: 'Agile development process with rapid iterations' },
    { icon: <Shield className="w-12 h-12" />, title: 'Enterprise Quality', desc: 'Production-ready code with comprehensive testing' },
    { icon: <Users className="w-12 h-12" />, title: 'Full Transparency', desc: 'Regular updates and open communication channels' },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white shadow-md' : 'bg-white'}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              LUMA DEVS
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
              <a href="#demos" className="hover:text-cyan-400 transition-colors">Demo Projects</a>
            
              <a href="#blog" className="hover:text-cyan-400 transition-colors">Blog</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>

          <div></div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <a href="#services" className="block hover:text-cyan-400">Services</a>
              <a href="#demos" className="block hover:text-cyan-400">Demo Projects</a>
              <a href="#blog" className="block hover:text-cyan-400">Blog</a>
              <a href="#contact" className="block hover:text-cyan-400">Contact</a>
              <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2 rounded-full mt-2">
                Book a Demo
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-10 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Build Software That
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Scales With Your Vision
            </span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            We craft high-performance web and mobile applications that drive real business results. 
            From MVP to enterprise, we're your technical partner for growth.
          </p>
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2">
              Book a Demo <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-cyan-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-cyan-500/10 transition-all">
              View Projects
            </button>
          </div> */}
        </div>

        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.5 + 0.3,
              }}
            />
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-10 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className=" backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-500 transition-all hover:shadow-lg hover:shadow-cyan-500/20 group">
                <div className="text-cyan-600 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-slate-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Demo */}
      <section id="demos" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Featured Project</h2>
              <h3 className="text-2xl text-blue-600 mb-4">E-Commerce Platform</h3>
              <p className="text-gray-600 mb-6">
                A fully-featured e-commerce solution with real-time inventory management, 
                payment processing, and advanced analytics. Built with React, Node.js, and PostgreSQL.
              </p>
              <ul className="space-y-2 mb-8 text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  Real-time order tracking
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  Advanced search & filtering
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  Multi-vendor support
                </li>
              </ul>
              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all">
                  Open Demo
                </button>
            
              </div>
            </div>
            <div className="relative">
              <div className="bg-gray-100 p-8 rounded-lg border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-lg">
                  <div className="flex gap-2 mb-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  <div className="bg-gray-100 h-48 rounded flex items-center justify-center text-gray-400">
                    <Globe className="w-16 h-16" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

            {/* Why Choose LUMA DEVS */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose LUMA DEVS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-block p-6 bg-white border border-gray-300 rounded-lg mb-4 text-gray-900">
                  {reason.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-6 border-t border-slate-800">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
                LUMA DEVS
              </div>
              <p className="text-slate-400">Building tomorrow's software, today.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Mobile Apps</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Cloud Solutions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>hello@lumadevs.com</li>
                <li>+977 (980) 877-9843</li>
                <li className="flex gap-3 pt-2">
                  <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
                  <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
                  <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 LUMA DEVS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
"use client";

import React from 'react';
import Link from 'next/link';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { FadeIn, ScaleIn } from '@/components/animations/AnimationWrappers';
import {
  ArrowRight
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: '/images/3d-icons/staff.jpg',
      title: 'Cleaning Workers',
      description: 'Skilled and professional cleaning staff ready to serve your business needs.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '/images/3d-icons/supplies.jpg',
      title: 'Cleaning Items',
      description: 'Premium quality cleaning supplies and materials for all your requirements.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '/images/3d-icons/machine.jpg',
      title: 'Cleaning Machines',
      description: 'State-of-the-art cleaning equipment and machinery for efficient operations.',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  const features = [
    { icon: '/images/3d-icons/shield.jpg', text: '100% Trusted & Verified' },
    { icon: '/images/3d-icons/clock.jpg', text: '24/7 Availability' },
    { icon: '/images/3d-icons/award.jpg', text: 'Certified Professionals' },
    { icon: 'https://img.icons8.com/fluency/512/star.png', text: 'Premium Quality Service' },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '50+', label: 'Skilled Workers' },
    { number: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <Layout>
      {/* Hero Section with Booking Widget */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=2000"
            alt="Cleaning Professionals"
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <FadeIn>
              <div className="text-white">
                <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/30 hover:bg-white/30 transition-all cursor-default">
                  <img src="/images/3d-icons/supplies.jpg" className="w-8 h-8 animate-bounce-slow" alt="Clean icon" />
                  <span className="text-sm font-semibold tracking-wider uppercase">ISO Certified Cleaning Services</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Deep Cleaning <br />
                  <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                    Services Bangalore <br /> & Mangalore
                  </span>
                </h1>
                <p className="text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
                  Join 500+ premium clients who trust NAKU for professional hygiene,
                  state-of-the-art equipment, and expert cleaning solutions.
                </p>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center space-x-3 text-indigo-100 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                    <img src="https://img.icons8.com/fluency/512/checked-checkbox.png" className="w-6 h-6" alt="Check" />
                    <span className="font-semibold text-sm">Verified Professionals</span>
                  </div>
                  <div className="flex items-center space-x-3 text-indigo-100 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                    <img src="https://img.icons8.com/fluency/512/leaf.png" className="w-6 h-6" alt="Eco" />
                    <span className="font-semibold text-sm">Eco-Friendly Process</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right Form Widget */}
            <FadeIn delay={0.3}>
              <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-1 rounded-[2.5rem] shadow-2xl">
                <div className="bg-white/10 backdrop-blur-xl p-8 md:p-10 rounded-[2.4rem] border border-white/20">
                  <h2 className="text-3xl font-black text-white mb-8 tracking-tight uppercase">
                    Book Your <br /> Cleaning
                  </h2>

                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label className="block text-white/80 text-sm font-bold mb-2 ml-1">Name <span className="text-pink-400">*</span></label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-white/40 focus:bg-white/20 focus:ring-2 focus:ring-pink-400 outline-none transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-bold mb-2 ml-1">Phone Number <span className="text-pink-400">*</span></label>
                      <input
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-white/40 focus:bg-white/20 focus:ring-2 focus:ring-pink-400 outline-none transition-all"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-bold mb-2 ml-1">City <span className="text-pink-400">*</span></label>
                        <select className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:bg-white/20 focus:ring-2 focus:ring-pink-400 outline-none transition-all appearance-none cursor-pointer">
                          <option className="bg-indigo-900">Bangalore</option>
                          <option className="bg-indigo-900">Mangalore</option>
                          <option className="bg-indigo-900">Nashik</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-bold mb-2 ml-1">Services <span className="text-pink-400">*</span></label>
                        <select className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:bg-white/20 focus:ring-2 focus:ring-pink-400 outline-none transition-all appearance-none cursor-pointer">
                          <option className="bg-indigo-900">House Cleaning</option>
                          <option className="bg-indigo-900">Office Deep Clean</option>
                          <option className="bg-indigo-900">Post-Construction</option>
                          <option className="bg-indigo-900">Machine Rental</option>
                        </select>
                      </div>
                    </div>

                    <Button variant="secondary" size="lg" className="w-full mt-4 h-16 text-lg font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98]">
                      Request A Quote Now
                    </Button>

                    <p className="text-center text-white/60 text-xs mt-4">
                      By clicking, you agree to our terms & privacy policy.
                    </p>
                  </form>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-200 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* About Section (Why Choose Us) moved up */}
      <section className="py-24 bg-gradient-to-tr from-white via-indigo-50/30 to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Why Choose NAKU?
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  We are committed to delivering exceptional cleaning solutions that exceed expectations.
                  Our team of professionals ensures quality, reliability, and excellence in every project.
                </p>
                <div className="space-y-4">
                  {[
                    'Experienced and trained cleaning professionals',
                    'Latest cleaning technology and equipment',
                    'Eco-friendly cleaning solutions',
                    'Flexible scheduling and customized plans',
                    'Competitive pricing with no hidden costs',
                    'Dedicated customer support team'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <img src="https://img.icons8.com/isometric/512/checkmark.png" className="w-6 h-6 flex-shrink-0 mt-0.5" alt="Check" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <ScaleIn delay={0.3}>
              <div className="relative">
                <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 transform hover:scale-105 transition-transform duration-300 shadow-2xl border border-white/20">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                    <h3 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h3>
                    <p className="text-slate-200 mb-6">
                      Join hundreds of satisfied clients who trust us for their cleaning needs.
                    </p>
                    <Link href="/contact">
                      <Button variant="secondary" size="lg" className="w-full">
                        Request a Quote
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-indigo-50/50 via-white to-purple-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Services
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive cleaning solutions tailored for your business needs
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScaleIn key={index} delay={index * 0.2}>
                <Card className="h-full">
                  <CardHeader>
                    <div className={`w-24 h-24 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center mb-6 transform transition-all duration-500 hover:scale-110 hover:shadow-2xl relative group-hover:rotate-3`}>
                      <img src={service.icon} alt={service.title} className="w-20 h-20 object-contain drop-shadow-2xl animate-float" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                  </CardHeader>
                  <CardBody>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardBody>
                </Card>
              </ScaleIn>
            ))}
          </div>

          <FadeIn delay={0.6}>
            <div className="text-center mt-12">
              <Link href="/services">
                <Button size="lg" variant="primary">
                  View All Services
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Getting a professional clean is easier than ever with our 4-step process
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', icon: '/images/3d-icons/clock.jpg', title: 'Schedule', description: 'Book your clean online or via phone in minutes.' },
              { step: '02', icon: '/images/3d-icons/staff.jpg', title: 'Arrival', description: 'Our expert team arrives on time with premium equipment.' },
              { step: '03', icon: '/images/3d-icons/supplies.jpg', title: 'Deep Clean', description: 'We perform a thorough, checklist-based cleaning service.' },
              { step: '04', icon: '/images/3d-icons/award.jpg', title: 'Approval', description: 'Inspect the work and enjoy your sparkling clean space.' },
            ].map((item, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className="relative group p-8 rounded-[2.5rem] glass hover:glow transition-all duration-500 hover:-translate-y-2 border border-white/40">
                  <span className="text-7xl font-black text-indigo-100/50 group-hover:text-indigo-200 transition-colors absolute top-4 right-6 -z-10">
                    {item.step}
                  </span>
                  <div className="mb-6 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <img src={item.icon} alt={item.title} className="w-12 h-12 object-contain drop-shadow-lg" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Highlights Section */}
      <section className="py-24 bg-gradient-to-tr from-white via-indigo-50/30 to-pink-50/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <FadeIn>
              <div className="text-left">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Our Work in Action
                </h2>
                <p className="text-xl text-gray-600 max-w-xl">
                  Take a look at some of our recent professional cleaning transformations.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Link href="/contact">
                <Button variant="primary" size="lg">Get Your Quote</Button>
              </Link>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Corporate Office Revitalize',
                location: 'Downtown Business Hub',
                img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
                tag: 'Commercial'
              },
              {
                title: 'Post-Construction Cleanup',
                location: 'Skyline Residences',
                img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800',
                tag: 'Industrial'
              },
              {
                title: 'Luxury Estate Deep Clean',
                location: 'Green Valley Estates',
                img: 'https://images.unsplash.com/photo-1527352733447-adc47343e606?auto=format&fit=crop&q=80&w=800',
                tag: 'Residential'
              }
            ].map((project, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className="group relative rounded-3xl overflow-hidden glass shadow-2xl">
                  <img src={project.img} alt={project.title} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                  <div className="absolute bottom-0 p-8">
                    <span className="inline-block bg-indigo-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                      {project.tag}
                    </span>
                    <h4 className="text-2xl font-bold text-white mb-1">{project.title}</h4>
                    <p className="text-indigo-200 text-sm">{project.location}</p>
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="py-24 bg-gradient-to-b from-white to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <FadeIn>
              <div className="text-left">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Cleaning Insights
                </h2>
                <p className="text-xl text-gray-600 max-w-xl">
                  Professional tips and tricks for maintaining a spotless environment.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Link href="/blogs">
                <Button variant="outline" size="lg">View All Blogs</Button>
              </Link>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '10 Tips for Office Hygiene',
                date: 'Dec 24, 2025',
                img: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=800',
                excerpt: 'Maintaining a clean office is crucial for productivity and employee health...'
              },
              {
                title: 'Deep Cleaning vs. Regular Cleaning',
                date: 'Dec 22, 2025',
                img: 'https://images.unsplash.com/photo-1528740561666-dc2479da08ad?auto=format&fit=crop&q=80&w=800',
                excerpt: 'Understand the fundamental differences between daily maintenance and deep sanitation...'
              },
              {
                title: 'The Future of Industrial Cleaning',
                date: 'Dec 20, 2025',
                img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
                excerpt: 'Explore how AI and robotics are transforming the commercial cleaning landscape...'
              }
            ].map((blog, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className="glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all group">
                  <img src={blog.img} alt={blog.title} className="w-full h-52 object-cover" />
                  <div className="p-8">
                    <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">{blog.date}</span>
                    <h4 className="text-2xl font-bold text-gray-900 mt-2 mb-4 group-hover:text-indigo-600 transition-colors">
                      {blog.title}
                    </h4>
                    <p className="text-gray-600 mb-6">{blog.excerpt}</p>
                    <Link href="/blogs" className="text-indigo-600 font-bold inline-flex items-center hover:translate-x-2 transition-transform">
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
}


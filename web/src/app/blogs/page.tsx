"use client";

import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { FadeIn, ScaleIn } from '@/components/animations/AnimationWrappers';
import { Sparkles, ArrowRight, Search, Tag } from 'lucide-react';
import Link from 'next/link';

export default function BlogsPage() {
    const blogs = [
        {
            title: '10 Tips for Office Hygiene',
            date: 'Dec 24, 2025',
            category: 'Commercial',
            img: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=800',
            excerpt: 'Maintaining a clean office is crucial for productivity and employee health. Discover our top strategies for a germ-free workplace.'
        },
        {
            title: 'Deep Cleaning vs. Regular Cleaning',
            date: 'Dec 22, 2025',
            category: 'Pro Tips',
            img: 'https://images.unsplash.com/photo-1528740561666-dc2479da08ad?auto=format&fit=crop&q=80&w=800',
            excerpt: 'Understand the fundamental differences between daily maintenance and deep sanitation. Learn when your space needs extra attention.'
        },
        {
            title: 'The Future of Industrial Cleaning',
            date: 'Dec 20, 2025',
            category: 'Innovation',
            img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
            excerpt: 'Explore how AI and robotics are transforming the commercial cleaning landscape. The next era of efficiency is here.'
        },
        {
            title: 'Sustainable Cleaning: Eco-Friendly Materials',
            date: 'Dec 18, 2025',
            category: 'Eco-Friendly',
            img: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800',
            excerpt: 'Why switching to non-toxic cleaning agents is better for your employees and the planet. Join the green revolution.'
        },
        {
            title: 'Maintaining Your Interior Design with Proper Cleaning',
            date: 'Dec 15, 2025',
            category: 'Residential',
            img: 'https://images.unsplash.com/photo-1616489953149-80497556018d?auto=format&fit=crop&q=80&w=800',
            excerpt: 'High-end furniture and fabrics require specialized care. Learn how to preserve the beauty of your premium interiors.'
        },
        {
            title: 'Post-Renovation Cleaning Checklist',
            date: 'Dec 12, 2025',
            category: 'Construction',
            img: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800',
            excerpt: 'Just finished a big project? Don\'t move back in until you\'ve followed our comprehensive deep-cleaning guide.'
        }
    ];

    const categories = ['All', 'Commercial', 'Residential', 'Pro Tips', 'Innovation', 'Eco-Friendly', 'Construction'];

    return (
        <Layout>
            {/* Blog Hero Section */}
            <section className="relative py-20 md:py-32 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 overflow-hidden text-center text-white">
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full filter blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div>
                            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                                <Sparkles className="w-4 h-4 text-white" />
                                <span className="text-sm font-semibold text-white uppercase tracking-widest">Cleaning Insights</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6"> Our Latest Blogs </h1>
                            <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto">
                                Expert advice, news, and innovation in the world of professional cleaning.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Blog Listing Section */}
            <section className="py-24 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Filters & Search */}
                    <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                            {categories.map((cat) => (
                                <button key={cat} className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${cat === 'All' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-indigo-50'}`}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="relative w-full md:w-80">
                            <input type="text" placeholder="Search articles..." className="w-full pl-12 pr-4 py-3 rounded-full border border-indigo-100 focus:ring-2 focus:ring-indigo-500 outline-none glass" />
                            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        </div>
                    </div>

                    {/* Blog Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {blogs.map((blog, index) => (
                            <ScaleIn key={index} delay={index * 0.1}>
                                <div className="glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all group flex flex-col h-full">
                                    <div className="relative">
                                        <img src={blog.img} alt={blog.title} className="w-full h-64 object-cover" />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-md">
                                            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest flex items-center">
                                                <Tag className="w-3 h-3 mr-1" /> {blog.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-8 flex flex-col flex-grow">
                                        <span className="text-gray-400 text-sm mb-2">{blog.date}</span>
                                        <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                                            {blog.title}
                                        </h2>
                                        <p className="text-gray-600 mb-8 line-clamp-3">
                                            {blog.excerpt}
                                        </p>
                                        <div className="mt-auto">
                                            <Link href="/blogs" className="text-indigo-600 font-bold inline-flex items-center hover:translate-x-2 transition-transform">
                                                Read Full Story <ArrowRight className="w-4 h-4 ml-2" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </ScaleIn>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-20 flex justify-center items-center space-x-4">
                        <Button variant="outline" size="sm" className="w-12 h-12 p-0 rounded-full" disabled>1</Button>
                        <Button variant="outline" size="sm" className="w-12 h-12 p-0 rounded-full">2</Button>
                        <Button variant="outline" size="sm" className="w-12 h-12 p-0 rounded-full border-none">...</Button>
                        <Button variant="outline" size="sm" className="px-6 rounded-full">Next <ArrowRight className="w-4 h-4 ml-2" /></Button>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

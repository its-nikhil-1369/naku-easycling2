"use client";

import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardBody } from '@/components/ui/Card';
import { FadeIn, ScaleIn } from '@/components/animations/AnimationWrappers';
import {
    Target,
    Eye,
    Award,
    Users,
    Sparkles,
    CheckCircle
} from 'lucide-react';

export default function AboutPage() {
    const values = [
        {
            icon: Target,
            title: 'Our Mission',
            description: 'To provide exceptional cleaning solutions that create healthier, more productive work environments for businesses of all sizes.',
            color: 'from-blue-500 to-blue-700',
        },
        {
            icon: Eye,
            title: 'Our Vision',
            description: 'To be the most trusted and innovative cleaning services provider, setting new standards in quality and customer satisfaction.',
            color: 'from-purple-500 to-purple-700',
        },
        {
            icon: Award,
            title: 'Our Values',
            description: 'Excellence, integrity, innovation, and customer-first approach guide everything we do in serving our clients.',
            color: 'from-amber-500 to-amber-700',
        },
    ];

    const stats = [
        { number: '10+', label: 'Years Experience' },
        { number: '500+', label: 'Happy Clients' },
        { number: '50+', label: 'Expert Staff' },
        { number: '99%', label: 'Satisfaction' },
    ];

    const features = [
        'Certified and trained professionals',
        'Eco-friendly cleaning solutions',
        'State-of-the-art equipment',
        '24/7 customer support',
        'Customized service packages',
        'Competitive pricing',
        'Quality assurance',
        'Flexible scheduling',
    ];

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full filter blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                                <Sparkles className="w-4 h-4 text-white" />
                                <span className="text-sm font-semibold text-white">About Us</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                                We Make Spaces Shine
                            </h1>
                            <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto">
                                Professional cleaning solutions trusted by the biggest companies
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <FadeIn>
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        Founded with a vision to revolutionize the cleaning industry, NAKU Easy Cleaning Solution Services has grown from a small local business to a trusted partner for major corporations across the region.
                                    </p>
                                    <p>
                                        Our journey began with a simple belief: every business deserves a clean, healthy, and inspiring workspace. With this principle at our core, we&apos;ve built a team of dedicated professionals and invested in the best equipment and training.
                                    </p>
                                    <p>
                                        Today, we proudly serve over 500 clients, providing comprehensive cleaning solutions that include skilled workers, premium supplies, and state-of-the-art machines. Our commitment to excellence has made us the go-to choice for businesses that demand the best.
                                    </p>
                                </div>
                            </div>
                        </FadeIn>

                        <ScaleIn delay={0.3}>
                            <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-3xl p-12 text-white shadow-2xl border border-white/20">
                                <h3 className="text-3xl font-bold mb-8">Our Achievements</h3>
                                <div className="grid grid-cols-2 gap-6">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="text-center">
                                            <div className="text-4xl font-bold mb-2">{stat.number}</div>
                                            <div className="text-white/80 text-sm">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScaleIn>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-gradient-to-tr from-indigo-50/50 via-white to-purple-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                What Drives Us
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Our core principles that guide every decision we make
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <ScaleIn key={index} delay={index * 0.2}>
                                <Card className="h-full">
                                    <CardBody className="text-center">
                                        <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 mx-auto transform transition-transform hover:scale-110`}>
                                            <value.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                    </CardBody>
                                </Card>
                            </ScaleIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-gradient-to-b from-white to-indigo-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <ScaleIn delay={0.2}>
                            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-12 transform hover:scale-105 transition-transform shadow-2xl border border-white/20">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                                    <Users className="w-16 h-16 text-white mb-6" />
                                    <h3 className="text-3xl font-bold text-white mb-4">Our Team</h3>
                                    <p className="text-white/90 leading-relaxed">
                                        Our success is built on the dedication of our exceptional team. Each member is carefully selected, thoroughly trained, and committed to delivering outstanding service that exceeds expectations.
                                    </p>
                                </div>
                            </div>
                        </ScaleIn>

                        <FadeIn delay={0.4}>
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Clients Choose Us</h2>
                                <div className="grid grid-cols-1 gap-3">
                                    {features.map((feature, index) => (
                                        <div key={index} className="flex items-center space-x-3 glass p-4 rounded-lg hover:bg-white/60 transition-colors border border-white/40">
                                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                            <span className="text-gray-700 font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

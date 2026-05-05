"use client";

import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FadeIn, ScaleIn } from '@/components/animations/AnimationWrappers';
import {
    Users,
    Package,
    Cpu,
    Sparkles,
    CheckCircle,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
    const services = [
        {
            icon: Users,
            title: 'Professional Cleaning Workers',
            description: 'Our team of experienced and certified cleaning professionals are trained to handle any cleaning challenge.',
            gradient: 'from-blue-500 to-blue-700',
            features: [
                'Extensively trained and certified staff',
                'Background-checked and verified',
                'Available for short-term and long-term contracts',
                'Flexible scheduling options',
                'Supervisory staff included',
                'Regular performance evaluations'
            ]
        },
        {
            icon: Package,
            title: 'Premium Cleaning Items & Supplies',
            description: 'We provide high-quality, eco-friendly cleaning supplies and materials for all your business needs.',
            gradient: 'from-purple-500 to-purple-700',
            features: [
                'Eco-friendly and non-toxic products',
                'Industrial-grade cleaning solutions',
                'Complete supply packages available',
                'Customized product selection',
                'Bulk ordering discounts',
                'Automated supply replenishment'
            ]
        },
        {
            icon: Cpu,
            title: 'Advanced Cleaning Machines',
            description: 'State-of-the-art cleaning equipment and machinery to ensure efficient and thorough cleaning operations.',
            gradient: 'from-amber-500 to-amber-700',
            features: [
                'Latest technology equipment',
                'Regular maintenance included',
                'Operator training provided',
                'Rental and purchase options',
                'On-site technical support',
                'Energy-efficient models'
            ]
        }
    ];

    const industries = [
        'Corporate Offices',
        'Healthcare Facilities',
        'Educational Institutions',
        'Retail Spaces',
        'Manufacturing Plants',
        'Hotels & Hospitality',
        'Government Buildings',
        'Sports Facilities'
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
                                <span className="text-sm font-semibold text-white">Our Services</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                                Comprehensive Cleaning Solutions
                            </h1>
                            <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto">
                                Everything you need for a spotless workplace - from skilled workers to cutting-edge equipment
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Services Details Section */}
            <section className="py-24 bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-20">
                        {services.map((service, index) => (
                            <div key={index} className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                <ScaleIn delay={0.2}>
                                    <div className={`bg-gradient-to-br ${service.gradient} rounded-3xl p-12 transform hover:scale-105 transition-transform duration-300`}>
                                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                                            <service.icon className="w-20 h-20 text-white mb-6" />
                                            <h2 className="text-3xl font-bold text-white mb-4">{service.title}</h2>
                                            <p className="text-white/90 text-lg">{service.description}</p>
                                        </div>
                                    </div>
                                </ScaleIn>

                                <FadeIn delay={0.4}>
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Offer:</h3>
                                        {service.features.map((feature, fIndex) => (
                                            <div key={fIndex} className="flex items-start space-x-3 glass p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                                                <span className="text-gray-700 font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </FadeIn>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries We Serve */}
            <section className="py-24 bg-gradient-to-tr from-pink-50 via-white to-purple-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Industries We Serve
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Trusted by businesses across various sectors
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {industries.map((industry, index) => (
                            <ScaleIn key={index} delay={index * 0.1}>
                                <div className="glass rounded-xl p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1 hover:glow border border-white/40">
                                    <p className="font-semibold text-gray-900">{industry}</p>
                                </div>
                            </ScaleIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Ready to Transform Your Workspace?
                        </h2>
                        <p className="text-xl text-white/90 mb-8">
                            Get a customized quote for your business needs today
                        </p>
                        <Link href="/contact">
                            <Button variant="secondary" size="lg" className="group">
                                Request a Quote
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </FadeIn>
                </div>
            </section>
        </Layout>
    );
}

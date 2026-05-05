"use client";

import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { FadeIn, ScaleIn } from '@/components/animations/AnimationWrappers';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus('idle');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setLoading(false);
            setFormData({
                name: '',
                email: '',
                company: '',
                phone: '',
                message: '',
            });
        }, 1500);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'info@nakucleaning.com',
            subContent: 'support@nakucleaning.com',
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+1 (555) 123-4567',
            subContent: '+1 (555) 987-6543',
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: '123 Business District',
            subContent: 'City, State 12345',
        },
        {
            icon: Clock,
            title: 'Business Hours',
            content: 'Mon - Fri: 8:00 AM - 6:00 PM',
            subContent: 'Sat: 9:00 AM - 4:00 PM',
        },
    ];

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center text-white">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h1>
                            <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto">
                                We&apos;re here to help. Reach out to discuss your cleaning needs.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-24 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {contactInfo.map((info, index) => (
                            <ScaleIn key={index} delay={index * 0.1}>
                                <Card className="text-center h-full">
                                    <CardBody className="flex flex-col items-center">
                                        <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-4 rounded-2xl mb-4 shadow-lg group-hover:glow transition-all">
                                            <info.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                                        <p className="text-gray-700 text-sm">{info.content}</p>
                                        <p className="text-gray-600 text-sm">{info.subContent}</p>
                                    </CardBody>
                                </Card>
                            </ScaleIn>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="grid md:grid-cols-2 gap-12">
                        <FadeIn delay={0.4}>
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                                <p className="text-gray-600 mb-8">
                                    Fill out the form and our team will get back to you within 24 hours.
                                </p>

                                {status === 'success' && (
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3 mb-6">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-green-900">Message sent successfully!</p>
                                            <p className="text-sm text-green-700">We&apos;ll get back to you soon.</p>
                                        </div>
                                    </div>
                                )}

                                {status === 'error' && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3 mb-6">
                                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-red-700">Something went wrong. Please try again.</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent glass"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent glass"
                                            placeholder="john@company.com"
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                                            <input
                                                type="text"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent glass"
                                                placeholder="Company Inc."
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent glass"
                                                placeholder="+1 (555) 123-4567"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                                        <textarea
                                            name="message"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={5}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none glass"
                                            placeholder="Tell us about your cleaning needs..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        className="w-full group"
                                        disabled={loading}
                                    >
                                        {loading ? 'Sending...' : (
                                            <>
                                                Send Message
                                                <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </div>
                        </FadeIn>

                        <ScaleIn delay={0.6}>
                            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white h-full flex flex-col justify-between shadow-2xl border border-white/20">
                                <div>
                                    <h3 className="text-2xl font-bold mb-6">Why Choose NAKU?</h3>
                                    <ul className="space-y-4">
                                        {[
                                            '24/7 Customer Support',
                                            'Quick Response Time',
                                            'Experienced Professionals',
                                            'Custom Solutions',
                                            'Competitive Pricing',
                                            'Satisfaction Guaranteed',
                                        ].map((item, index) => (
                                            <li key={index} className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-8 pt-8 border-t border-white/20">
                                    <p className="text-white/80 text-sm">
                                        Join over 500+ satisfied clients who trust NAKU for their cleaning needs.
                                    </p>
                                </div>
                            </div>
                        </ScaleIn>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

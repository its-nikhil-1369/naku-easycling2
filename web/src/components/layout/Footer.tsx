import React from 'react';
import Link from 'next/link';
import { Droplet, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Droplet className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold">NAKU Cleaning</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Professional cleaning solutions for businesses. We provide skilled workers, quality equipment, and reliable service.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'About', 'Services', 'Blogs', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Our Services</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li>Cleaning Workers</li>
                            <li>Cleaning Equipment</li>
                            <li>Cleaning Machines</li>
                            <li>Maintenance Solutions</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3 text-sm text-gray-300">
                                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>info@nakucleaning.com</span>
                            </li>
                            <li className="flex items-start space-x-3 text-sm text-gray-300">
                                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-start space-x-3 text-sm text-gray-300">
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>123 Business District, City</span>
                            </li>
                        </ul>

                        {/* Social Media */}
                        <div className="flex space-x-4 mt-6">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="bg-white/10 p-2 rounded-lg hover:bg-white/20 transition-colors duration-300"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-8 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} NAKU Easy Cleaning Solution Services. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm bg-cyan-900/20 px-4 py-2 rounded-full border border-cyan-800/30">Get in Touch</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-white mt-6 mb-8 leading-tight">
                            Let&apos;s Build <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">It Together</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-12 max-w-lg leading-relaxed">
                            Have a project in mind or need a quote for hydraulic components? Reach out to our team of experts for a tailored solution.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                    <Phone className="text-cyan-400 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-xl">Call Us</p>
                                    <p className="text-gray-400 group-hover:text-cyan-300 transition-colors">+91 98765 43210</p>
                                    <p className="text-gray-500 text-sm mt-1">Mon-Sat, 9am - 7pm</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                    <Mail className="text-cyan-400 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-xl">Email Us</p>
                                    <a href="mailto:info@jaideepenterprises.com" className="text-gray-400 group-hover:text-cyan-300 transition-colors">info@jaideepenterprises.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group p-4 rounded-2xl hover:bg-white/5 transition-all">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                    <MapPin className="text-cyan-400 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-xl">Visit Us</p>
                                    <p className="text-gray-400">123 Industrial Area, Phase II,<br />Mumbai, Maharashtra 400001</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-black/40 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl shadow-2xl relative"
                    >
                        <form className="space-y-6 relative z-10">
                            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">First Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 ml-1">Last Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
                                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all resize-none" placeholder="Tell us about your requirements..." />
                            </div>

                            <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-5 rounded-xl hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 text-lg mt-4">
                                Send Message
                                <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

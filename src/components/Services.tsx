'use client';

import { motion } from 'framer-motion';
import { Settings, Droplets, Wind, Zap } from 'lucide-react';

const services = [
    {
        title: 'Hydraulic Piping',
        description: 'Expert piping services for MS, SS, and Copper tubing tailored for hydraulic systems.',
        icon: Droplets,
        color: 'from-blue-500 to-cyan-500',
    },
    {
        title: 'Pneumatic Piping',
        description: 'Precision pneumatic piping solutions ensuring leak-free and efficient air flow.',
        icon: Wind,
        color: 'from-cyan-500 to-teal-500',
    },
    {
        title: 'Lubrication Systems',
        description: 'Centralized lubrication piping installation for industrial machinery maintenance.',
        icon: Settings,
        color: 'from-teal-500 to-emerald-500',
    },
    {
        title: 'Power Pack Assembly',
        description: 'Custom design and assembly of hydraulic power packs for specific operational needs.',
        icon: Zap,
        color: 'from-blue-600 to-indigo-600',
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-[#050505] relative">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-cyan-400 font-bold tracking-widest uppercase text-xs md:text-sm bg-cyan-900/20 px-4 py-2 rounded-full border border-cyan-800/30"
                    >
                        Our Expertise
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold text-white mt-6"
                    >
                        Industrial <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Services</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group p-8 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-cyan-500/30 hover:bg-neutral-800/50 transition-all duration-500 relative overflow-hidden backdrop-blur-sm shadow-2xl hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                            {/* Animated line at bottom */}
                            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-inner border border-white/5">
                                    <service.icon className="w-8 h-8 text-gray-300 group-hover:text-white transition-colors" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

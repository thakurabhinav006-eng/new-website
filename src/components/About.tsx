'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Users, Trophy, Wrench } from 'lucide-react';

export function About() {
    const stats = [
        { icon: ShieldCheck, label: 'Quality Assured', value: '100%' },
        { icon: Users, label: 'Happy Clients', value: '500+' },
        { icon: Trophy, label: 'Years Experience', value: '20+' },
        { icon: Wrench, label: 'Technical Experts', value: '50+' },
    ];

    return (
        <section id="about" className="py-24 bg-black relative overflow-hidden">
            {/* Background texture - simplistic grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold text-white mb-6">
                            About <span className="text-cyan-400">Jaideep Enterprises</span>
                        </h2>
                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                            <p>
                                Established in 2002, Jaideep Enterprises has grown to become a premier Manufacturer, Supplier, and Stockist of high-quality Hydraulic Components.
                            </p>
                            <p>
                                We specialize in Hydraulic Cylinders, Pumps, Pipes, Valves, and Fittings. Our products are engineered for excellence, serving reciprocating engines and complex industrial pipeline networks with unmatched reliability.
                            </p>
                            <p>
                                As a trusted service provider, we also offer expert Piping Work in MS, SS, and Copper Tubing for Hydraulic, Pneumatic, and Lubrication systems.
                            </p>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <p className="text-2xl font-bold text-white">2002</p>
                                <p className="text-sm text-gray-400">Founded</p>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <p className="text-2xl font-bold text-white">ISO</p>
                                <p className="text-sm text-gray-400">Certified</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 group backdrop-blur-sm"
                            >
                                <stat.icon className="w-8 h-8 text-cyan-500 mb-4 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-300" />
                                <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                                    {stat.value}
                                </h3>
                                <p className="text-sm text-gray-400 uppercase tracking-wider font-medium group-hover:text-gray-300">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

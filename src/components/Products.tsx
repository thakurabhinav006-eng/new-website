'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const products = [
    { name: 'Hydraulic Cylinders', category: 'Actuators' },
    { name: 'Hydraulic Pumps', category: 'Power Units' },
    { name: 'Valve Systems', category: 'Control' },
    { name: 'Hose Pipes', category: 'Connectivity' },
    { name: 'Pressure Gauges', category: 'Monitoring' },
    { name: 'Pipe Fittings', category: 'Accessories' },
];

export function Products() {
    return (
        <section id="products" className="py-24 bg-black relative">
            {/* Decorative gradient blob */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="text-cyan-500 font-bold tracking-widest uppercase text-xs md:text-sm bg-cyan-950/30 px-4 py-2 rounded-full border border-cyan-800/50">Our Catalog</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
                            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Products</span>
                        </h2>
                    </div>
                    <button className="flex items-center gap-2 text-white border-b border-cyan-400 pb-1 hover:text-cyan-400 transition-colors group text-lg">
                        View Full Catalog
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="group h-72 rounded-3xl bg-neutral-900 border border-white/5 p-8 flex flex-col justify-between hover:border-cyan-500/50 hover:bg-neutral-800 transition-all duration-300 shadow-xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-full h-32 bg-gradient-to-b from-white/10 to-transparent opacity-50 transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-bl-full transition-all duration-500 group-hover:scale-150 group-hover:bg-cyan-500/30" />

                            <div className="flex justify-between items-start relative z-10">
                                <span className="text-xs font-mono text-cyan-300 bg-cyan-900/20 border border-cyan-800/50 px-3 py-1.5 rounded-full">
                                    {product.category}
                                </span>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-colors duration-300 border border-white/10 group-hover:border-cyan-400">
                                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight mb-2">
                                    {product.name}
                                </h3>
                                <p className="text-gray-500 text-sm group-hover:text-gray-400 transition-colors">
                                    Precision engineered for high performance
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

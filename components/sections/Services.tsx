import React from 'react';
import { SERVICES } from '@/lib/data';

export function Services() {
    return (
        <section id="servicios" className="py-24 bg-slate-950 clip-diagonal pb-48">
            {/* Added pb-48 for slight overlap or spacing compensation due to clip-path if needed, or stick to original py-24 */}
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Todo lo que necesitas</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Hemos equipado OneLife con instalaciones de primer nivel para que tu única preocupación sea levantar el peso.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SERVICES.map((feature, idx) => {
                        const Icon = feature.icon;
                        return (
                            <div key={idx} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[#169FD3] transition-all duration-300 group hover:-translate-y-2 hover:shadow-xl hover:shadow-[#169FD3]/10">
                                <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-[#169FD3] mb-6 group-hover:bg-[#169FD3] group-hover:text-white transition-colors duration-300">
                                    <Icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

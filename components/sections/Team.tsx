import React from 'react';
import Image from 'next/image';
import { Instagram, Linkedin } from 'lucide-react';
import { TEAM } from '@/lib/data';

export function Team() {
    return (
        <section id="equipo" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#169FD3]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Nuestro <span className="text-[#169FD3]">Equipo</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Profesionales certificados dedicados a tu progreso.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {TEAM.map((member, idx) => (
                        <div key={idx} className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer">
                            {/* Image */}
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                                <p className="text-[#169FD3] font-medium mb-4">{member.role}</p>

                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    <a href="#" className="p-2 bg-slate-800/50 rounded-full hover:bg-[#169FD3] hover:text-white text-slate-300 transition-colors backdrop-blur-sm">
                                        <Instagram size={20} />
                                    </a>
                                    <a href="#" className="p-2 bg-slate-800/50 rounded-full hover:bg-[#169FD3] hover:text-white text-slate-300 transition-colors backdrop-blur-sm">
                                        <Linkedin size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

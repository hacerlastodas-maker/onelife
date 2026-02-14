import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';

export function Testimonials() {
    return (
        <section id="testimonios" className="py-24 bg-slate-900 relative z-10 mt-0 pt-24 md:-mt-20 md:pt-32">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Historias de <span className="text-[#169FD3]">OneLife</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Gente real de Coronel que decidió dejar las excusas.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial, idx) => (
                        <div key={idx} className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 relative hover:border-[#169FD3] transition-colors">
                            <Quote className="absolute top-6 right-6 text-[#169FD3] opacity-20" size={48} />

                            {/* Placeholder de Foto */}
                            <div className="w-20 h-20 mb-6 rounded-full border-2 border-dashed border-[#169FD3]/50 bg-slate-900 flex flex-col items-center justify-center p-2 text-center">
                                <span className="text-[8px] text-slate-400 leading-tight uppercase font-bold">{testimonial.imageAlt}</span>
                                <span className="text-[8px] text-[#169FD3] mt-1">{testimonial.imageDesc}</span>
                            </div>

                            <p className="text-slate-300 italic mb-6">
                                &quot;{testimonial.quote}&quot;
                            </p>
                            <div>
                                <h4 className="font-bold text-white">{testimonial.name}</h4>
                                <p className="text-xs text-[#169FD3]">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

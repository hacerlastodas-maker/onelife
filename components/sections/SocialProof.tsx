'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useModal } from '@/components/providers/ModalProvider';
import { STATS } from '@/lib/data';

export function SocialProof() {
    const { openModal } = useModal();

    return (
        <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="container mx-auto px-6 text-center">

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-y border-slate-800 py-10">
                    {STATS.map((stat, idx) => (
                        <div key={idx}>
                            <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                            <div className="text-[#169FD3] font-medium text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto bg-[#169FD3] rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-[0_20px_50px_rgba(22,159,211,0.3)]">
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-black opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

                    <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10 text-white leading-tight">
                        PRUEBA UN DÍA GRATIS
                    </h2>
                    <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">
                        Ven a conocer nuestras instalaciones, prueba las máquinas y vive el ambiente OneLife sin pagar un peso.
                    </p>
                    <Button
                        onClick={openModal}
                        size="hero"
                        className="bg-white text-[#169FD3] hover:bg-white hover:text-[#169FD3] shadow-lg hover:shadow-2xl hover:scale-105 transition-all relative z-10 flex items-center justify-center gap-2 mx-auto"
                    >
                        RECLAMAR MI PASE
                        <ChevronRight />
                    </Button>
                    <p className="relative z-10 text-white/80 text-xs mt-4 font-medium">* Válido solo para nuevos alumnos de Coronel.</p>
                </div>
            </div>
        </section>
    );
}

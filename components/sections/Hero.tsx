'use client';

import React from 'react';
import Image from 'next/image';
import { Ticket, CheckCircle, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useModal } from '@/components/providers/ModalProvider';

export function Hero() {
    const { openModal } = useModal();

    const handleScrollToServices = () => {
        document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                    alt="Gym Background"
                    fill
                    priority
                    className="object-cover opacity-40"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-slate-900/30"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl pt-20">
                <div className="inline-block px-4 py-1 rounded-full bg-[#169FD3]/20 border border-[#169FD3]/50 text-[#169FD3] text-sm font-bold tracking-widest mb-6 animate-fade-in-up">
                    UBICADO EN CORONEL
                </div>
                <h1 className="text-4xl md:text-7xl font-black leading-tight mb-6 tracking-tight text-white animate-fade-in-up px-2 md:px-0" style={{ animationDelay: '0.1s' }}>
                    NO ES SOLO ENTRENAR,<br />
                    ES <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#169FD3] to-cyan-200">TRANSFORMARTE</span>.
                </h1>
                <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up px-4 md:px-0" style={{ animationDelay: '0.2s' }}>
                    La motivación va y viene, pero la disciplina se queda.
                    Prueba hoy mismo el gimnasio donde se forjan los resultados reales.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    {/* Botón Principal: Abre el Modal ahora */}
                    <Button
                        variant="hero"
                        size="hero"
                        onClick={openModal}
                        className="w-full md:w-auto gap-2"
                    >
                        <Ticket size={20} />
                        OBTENER PASE GRATIS
                    </Button>

                    {/* Botón Secundario */}
                    <Button
                        variant="ghost-hero"
                        size="hero"
                        onClick={handleScrollToServices}
                        className="w-full md:w-auto"
                    >
                        VER INSTALACIONES
                    </Button>
                </div>

                <p className="mt-4 text-slate-400 text-sm flex items-center justify-center gap-1 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                    <CheckCircle size={14} className="text-[#169FD3]" /> Sin contratos de permanencia obligatoria
                </p>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 hidden md:flex">
                <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center pt-2">
                    <div className="w-1 h-2 bg-slate-500 rounded-full"></div>
                </div>
            </div>
        </section>
    );
}

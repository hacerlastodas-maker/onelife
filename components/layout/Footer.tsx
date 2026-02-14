import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import { NAV_LINKS, PHILOSOPHY_POINTS } from '@/lib/data'; // Importing types/data if needed, but NAV_LINKS is suitable

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer id="ubicacion" className="bg-slate-950 pt-20 pb-10 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-[#169FD3] rounded-lg flex items-center justify-center font-bold text-white">O</div>
                            <span className="text-xl font-bold text-white">ONELIFE<span className="text-[#169FD3]">GYM</span></span>
                        </div>
                        <p className="text-slate-400 mb-6">
                            El gimnasio donde la disciplina supera a la excusa. Ubicados en el corazón de Coronel.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Placeholders */}
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#169FD3] hover:text-white transition-colors cursor-pointer">IG</div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#169FD3] hover:text-white transition-colors cursor-pointer">FB</div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#169FD3] hover:text-white transition-colors cursor-pointer">WS</div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Enlaces Rápidos</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li className="hover:text-[#169FD3] cursor-pointer transition-colors">Planes y Precios</li>
                            <li className="hover:text-[#169FD3] cursor-pointer transition-colors">Horarios de Clases</li>
                            <li className="hover:text-[#169FD3] cursor-pointer transition-colors">Conoce al Staff</li>
                            <li className="hover:text-[#169FD3] cursor-pointer transition-colors">Contacto</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contacto & Ubicación</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-[#169FD3] mt-1 shrink-0" size={18} />
                                <span>Calle Principal 123, Coronel, Región del Biobío, Chile.</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Clock className="text-[#169FD3] shrink-0" size={18} />
                                <span>Lun - Vie: 06:00 - 23:00 <br /> Sáb: 09:00 - 18:00</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                    &copy; {currentYear} OneLife Gym Coronel. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}

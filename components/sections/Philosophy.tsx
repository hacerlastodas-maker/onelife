import React from 'react';
import { Dumbbell, CheckCircle } from 'lucide-react';
import { PHILOSOPHY_POINTS } from '@/lib/data';

export function Philosophy() {
    return (
        <section id="filosofia" className="py-24 bg-slate-900 relative">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    <div className="absolute -inset-4 bg-[#169FD3] rounded-2xl opacity-20 blur-2xl"></div>

                    {/* Placeholder de Foto Filosofía */}
                    <div className="relative w-full aspect-[4/5] bg-slate-800 rounded-2xl border-2 border-dashed border-[#169FD3]/40 flex flex-col items-center justify-center text-center p-8 shadow-2xl group hover:border-[#169FD3] transition-colors">
                        <Dumbbell className="text-[#169FD3] mb-4 opacity-50 group-hover:opacity-100 transition-opacity" size={64} />
                        <span className="text-xl font-bold text-white mb-2 uppercase tracking-wider">Foto de Alto Impacto</span>
                        <p className="text-slate-400 text-sm max-w-xs mx-auto">
                            <strong className="text-[#169FD3]">Contexto:</strong> Primer plano o plano medio de alguien levantando peso pesado o en medio de una serie difícil.
                        </p>
                        <p className="text-slate-500 text-xs mt-4 italic">
                            &quot;Debe verse el sudor y la concentración. <br />Sugerencia: Usar filtro Blanco y Negro.&quot;
                        </p>
                    </div>

                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                        ¿Motivación o Disciplina? <br />
                        <span className="text-[#169FD3]">Tú Eliges.</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                        Sabemos que hay días donde levantarse cuesta. Días donde el sofá parece la mejor opción.
                        En esos días es donde se construye el verdadero cambio.
                    </p>
                    <p className="text-slate-300 text-lg mb-8 border-l-4 border-[#169FD3] pl-4 italic">
                        &quot;No siempre vamos a estar motivados, pero siempre podemos ser disciplinados.
                        Tu mejor versión no aparece de la noche a la mañana.&quot;
                    </p>
                    <ul className="space-y-4">
                        {PHILOSOPHY_POINTS.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-300">
                                <CheckCircle className="text-[#169FD3]" size={20} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

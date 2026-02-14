'use client';

import React, { useState } from 'react';
import { X, Ticket, CheckCircle } from 'lucide-react';
import { useModal } from '@/components/providers/ModalProvider';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

export function Modal() {
    const { isOpen, closeModal } = useModal();
    const [formStep, setFormStep] = useState(1);

    if (!isOpen) return null;

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logic for backend submission would go here
        setFormStep(2);
        setTimeout(() => {
            // Optional redirect logic
        }, 2000);
    };

    const handleClose = () => {
        setFormStep(1); // Reset form on close
        closeModal();
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={handleClose}></div>
            <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md relative overflow-hidden animate-slide-up shadow-2xl">
                {/* Close Button */}
                <button onClick={handleClose} className="absolute top-4 right-4 text-slate-400 hover:text-white z-10 transition-colors">
                    <X size={24} />
                </button>

                {formStep === 1 ? (
                    <div className="p-8">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-[#169FD3]/20 rounded-full flex items-center justify-center mx-auto mb-4 text-[#169FD3]">
                                <Ticket size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">ACTIVAR PASE GRATIS</h3>
                            <p className="text-slate-400 text-sm">
                                Déjanos tus datos para agendar tu día de prueba. <br />
                                <span className="text-[#169FD3] font-bold">¡Solo 5 cupos disponibles hoy!</span>
                            </p>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Nombre Completo</label>
                                <Input required type="text" placeholder="Ej: Juan Pérez" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">WhatsApp</label>
                                <Input required type="tel" placeholder="+56 9 1234 5678" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Objetivo Principal</label>
                                <Select>
                                    <option>Ganar Masa Muscular</option>
                                    <option>Perder Peso</option>
                                    <option>Mejorar Salud / Resistencia</option>
                                    <option>Solo curiosidad</option>
                                </Select>
                            </div>
                            <Button type="submit" className="w-full h-14 text-white font-bold rounded-xl shadow-lg shadow-[#169FD3]/20 transition-all transform hover:scale-[1.02] mt-2 bg-[#169FD3] hover:bg-[#1282ad]">
                                QUIERO MI DÍA DE PRUEBA
                            </Button>
                        </form>
                        <p className="text-center text-xs text-slate-500 mt-4">Tus datos están seguros. Te contactaremos en breve.</p>
                    </div>
                ) : (
                    <div className="p-10 text-center bg-slate-900">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                            <CheckCircle size={40} />
                        </div>
                        <h3 className="text-3xl font-black text-white mb-4">¡SOLICITUD ENVIADA!</h3>
                        <p className="text-slate-300 mb-8">
                            Uno de nuestros coaches te contactará por WhatsApp para confirmar tu asistencia.
                        </p>
                        <Button onClick={handleClose} className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-colors">
                            Volver a la web
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

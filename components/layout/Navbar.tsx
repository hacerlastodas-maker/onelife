'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Ticket } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useModal } from '@/components/providers/ModalProvider';
import { Button } from '@/components/ui/Button';
import { NAV_LINKS } from '@/lib/data';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { openModal } = useModal();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed w-full z-50 transition-all duration-300",
            isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
        )}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#169FD3] rounded-lg flex items-center justify-center font-bold text-white text-xl">O</div>
                    <span className="text-2xl font-bold tracking-tighter text-white">ONELIFE<span className="text-[#169FD3]">GYM</span></span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-300">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="hover:text-[#169FD3] transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {/* CTA en Navbar */}
                    <Button
                        onClick={openModal}
                        className="px-5 py-2 bg-[#169FD3] text-white font-bold rounded-full hover:bg-[#128bbb] transition-all shadow-lg shadow-[#169FD3]/20 flex items-center gap-2 h-auto"
                    >
                        <Ticket size={16} />
                        Pase Gratis
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-slate-100" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 p-6 flex flex-col gap-4 shadow-2xl animate-fade-in">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-lg py-2 border-b border-slate-800 text-slate-300 hover:text-[#169FD3]"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Button
                        onClick={() => {
                            setMobileMenuOpen(false);
                            openModal();
                        }}
                        className="w-full py-3 bg-[#169FD3] rounded text-white font-bold mt-2 flex items-center justify-center gap-2 h-auto"
                    >
                        <Ticket size={18} /> OBTENER PASE GRATIS
                    </Button>
                </div>
            )}
        </nav>
    );
}

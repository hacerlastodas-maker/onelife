import { Dumbbell, Users, Car, Wind, Lock, Clock, CheckCircle, Star } from 'lucide-react';

export const PHILOSOPHY_POINTS = [
    "Entorno diseñado para el enfoque mental.",
    "Comunidad que te empuja, no que te juzga.",
    "Resultados reales, sin atajos mágicos."
];

export const SERVICES = [
    { icon: Dumbbell, title: "Equipamiento Pro", desc: "Máquinas de alta gama, peso libre y zona funcional." },
    { icon: Car, title: "Estacionamiento", desc: "Aparcamiento seguro para que entrenes tranquilo." },
    { icon: CheckCircle, title: "Comodidades", desc: "Duchas calientes, casilleros y vestidores impecables." },
    { icon: Clock, title: "Horario Extendido", desc: "Entrena a tu ritmo, antes o después del trabajo." },
    { icon: Star, title: "Sin Permanencia", desc: "Te quedas por los resultados, no por contrato." },
];

export const TEAM = [
    {
        name: "Alex 'El Titan'",
        role: "Head Coach & Bodybuilding",
        image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop",
        social: "@alex_titan"
    },
    {
        name: "Sarah Fit",
        role: "CrossFit & Funcional",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1887&auto=format&fit=crop",
        social: "@sarah_fit_onelife"
    },
    {
        name: "Mateo Power",
        role: "Powerlifting & Fuerza",
        image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1887&auto=format&fit=crop",
        social: "@mateo_lifts"
    }
];

export const TESTIMONIALS = [
    {
        name: "Camila A.",
        role: "Socia hace 6 meses",
        quote: "Llevaba años pagando gimnasios a los que nunca iba. En OneLife, el ambiente es diferente. No te sientes juzgado si eres principiante, y los profes siempre están atentos.",
        imageAlt: "Foto Cliente Post-Entreno",
        imageDesc: "Sonriendo y sudado"
    },
    {
        name: "Felipe R.",
        role: "Socio hace 1 año",
        quote: "El tema de la disciplina sobre la motivación me cambió el chip. Vengo a las 6 AM antes de trabajar y las duchas calientes son lo mejor para empezar el día.",
        imageAlt: "Foto Cliente con Coach",
        imageDesc: "Saludo o corrección"
    },
    {
        name: "Andrea M.",
        role: "Socia hace 3 meses",
        quote: "Las máquinas son increíbles, nunca tengo que esperar turno. Pero lo mejor es la comunidad, aquí todos vienen a entrenar en serio, se siente la energía.",
        imageAlt: "Foto Selfie Espejo",
        imageDesc: "Mostrando progreso"
    }
];

export const STATS = [
    { value: "500+", label: "SOCIOS ACTIVOS" },
    { value: "30+", label: "MÁQUINAS PRO" },
    { value: "100%", label: "COMPROMISO" },
    { value: "4.9", label: "CALIFICACIÓN" },
];

export const NAV_LINKS = [
    { href: "#filosofia", label: "FILOSOFÍA" },
    { href: "#servicios", label: "SERVICIOS" },
    { href: "#testimonios", label: "TESTIMONIOS" },
    { href: "#ubicacion", label: "UBICACIÓN" },
];

import React from 'react';
import { YouTubeEmbed } from '@next/third-parties/google';

export function VideoSection() {
    return (
        <section className="py-24 bg-slate-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">Vive la Experiencia <span className="text-[#169FD3]">OneLife</span></h2>

                <div className="w-full mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-[#169FD3]/20 border border-slate-800 aspect-video relative">
                    <YouTubeEmbed
                        videoid="RNkpzDaqOpM"
                        style="width: 100%; height: 100%; max-width: 100%; position: absolute; top: 0; left: 0;"
                        params="rel=0&controls=1"
                        playlabel="Ver Video Institucional"
                    />
                </div>
                <p className="mt-6 text-slate-400 text-sm">
                    * Carga optimizada: El reproductor solo se activa al hacer clic.
                </p>
            </div>
        </section>
    );
}

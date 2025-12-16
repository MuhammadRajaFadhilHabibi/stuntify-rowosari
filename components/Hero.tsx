import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative text-white py-24 px-4 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-orange-400 z-0"></div>

            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-orange-300 opacity-20 blur-3xl"></div>

            <div className="relative z-10 container mx-auto text-center max-w-4xl">
                <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-medium animate-fade-in-up">
                    WebGIS Kelurahan Rowosari
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight drop-shadow-sm">
                    Map It. Fix It. <br />
                    <span className="text-orange-100">Grow Strong.</span>
                </h1>

                <p className="text-xl md:text-2xl mb-10 text-orange-50 font-light max-w-2xl mx-auto">
                    “Lihat. Pahami. Bertindak — Pemetaan Stunting dan Infrastruktur untuk masa depan sehat di Rowosari.”
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="#about"
                        className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
                    >
                        Pelajari Lebih Lanjut
                    </Link>
                </div>
            </div>
        </section>
    );
}

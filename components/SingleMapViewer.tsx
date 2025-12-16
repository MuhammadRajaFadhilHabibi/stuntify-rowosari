import React from "react";
import Image from "next/image";

interface SingleMapViewerProps {
    title: string;
    description?: string;
    imageSrc: string;
}

export default function SingleMapViewer({ title, description, imageSrc }: SingleMapViewerProps) {
    return (
        <div className="min-h-screen bg-orange-50 pt-24 pb-12">
            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            {description}
                        </p>
                    )}
                    <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mt-6"></div>
                </div>

                {/* Map Container */}
                <div className="relative w-full bg-white p-4 md:p-6 rounded-[2rem] shadow-2xl border border-orange-100 animate-zoom-in">
                    <div className="relative w-full overflow-hidden rounded-xl bg-gray-100 aspect-[16/9] md:aspect-[21/9]">
                        {/* Using standard img tag for external/public folder flexibility if needed, 
                           but standard Next.js Image is better for optimization if size is known. 
                           Given user mentioned files in public, proper Next.js Image usage: */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <img
                                src={imageSrc}
                                alt={title}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>

                    {/* Floating Info Badge (Optional Aesthetic Touch) */}
                    <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-orange-100 hidden md:block">
                        <span className="text-orange-600 font-bold text-sm tracking-wide uppercase">Peta Persebaran</span>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="text-center mt-12 text-gray-500 text-sm">
                    © 2025 Stuntify. Kelompok 1 - Kelurahan Rowosari - Kecamatan Tembalang
                </div>
            </div>
        </div>
    );
}

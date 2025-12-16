"use client";

import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

interface MapItem {
    id: number;
    title: string;
    category: string;
    image: string;
}

const maps: MapItem[] = [
    { id: 1, title: "Akses Air Minum", category: "Infrastruktur", image: "/akses-air-minum.jpg" },
    { id: 2, title: "Peta Kawasan Kumuh Jabungan", category: "Kawasan", image: "/peta-kawasan-kumuh-jabungan.jpg" },
    { id: 3, title: "Drainase", category: "Infrastruktur", image: "/drainase.jpg" },
    { id: 4, title: "Sanitasi", category: "Kesehatan", image: "/sanitasi.jpg" },
    { id: 5, title: "Layout Keteraturan Bangunan", category: "Tata Ruang", image: "/layout-keteraturan-bangunan.jpg" },
    { id: 6, title: "Jalan Lingkungan", category: "Infrastruktur", image: "/jalan-lingkungan.jpg" },
    { id: 7, title: "Proteksi Kebakaran", category: "Keamanan", image: "/proteksi-kebakaran.jpg" },
    { id: 8, title: "Persampahan", category: "Lingkungan", image: "/persampahan.jpg" },
];

export default function MapGallery() {
    const [selectedMap, setSelectedMap] = useState<MapItem | null>(null);

    return (
        <section id="maps" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Galeri Peta</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Visualisasi data spasial untuk mendukung pengambilan keputusan dan pemahaman wilayah Kelurahan Rowosari.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {maps.map((map) => (
                        <div
                            key={map.id}
                            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
                            onClick={() => setSelectedMap(map)}
                        >
                            <div className="relative h-48 overflow-hidden bg-gray-200">
                                <Image
                                    src={map.image}
                                    alt={map.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <Maximize2 className="text-white drop-shadow-md" size={32} />
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-gray-800 text-lg group-hover:text-orange-600 transition-colors">
                                    {map.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {/* Lightbox Modal - Portal to Body to override Navbar z-index */}
            {selectedMap && typeof document !== "undefined" && createPortal(
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in">
                    <div className="relative w-full max-w-7xl max-h-[95vh] bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col animate-zoom-in">
                        <div className="flex justify-between items-center p-4 border-b bg-white z-10">
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{selectedMap.title}</h3>
                            <button
                                onClick={() => setSelectedMap(null)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={28} />
                            </button>
                        </div>
                        <div className="relative w-full h-[80vh] bg-gray-50">
                            <Image
                                src={selectedMap.image}
                                alt={selectedMap.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}

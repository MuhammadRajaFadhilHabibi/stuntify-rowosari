"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface StuntingData {
    wilayah: string;
    kasus: number;
    status: string;
}

const dataStunting: StuntingData[] = [
    { wilayah: "Rowosari RW 01", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 02", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 03", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 04", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 05", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 06", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 07", kasus: 12, status: "tinggi" },
    { wilayah: "Rowosari RW 08", kasus: 5, status: "rendah" },
    { wilayah: "Rowosari RW 09", kasus: 5, status: "rendah" },
    { wilayah: "Rowosari RW 10", kasus: 20, status: "sangat tinggi" },
];

export default function DataStuntingSection() {
    const [query, setQuery] = useState("");

    const filteredData = dataStunting.filter(item =>
        item.wilayah.toLowerCase().includes(query.toLowerCase()) ||
        item.status.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Cari Data Stunting Wilayah</h2>
                    <p className="text-gray-600">
                        Pantau sebaran kasus stunting di setiap RW Kelurahan Rowosari.
                    </p>
                </div>

                <div className="relative mb-8">
                    <input
                        type="text"
                        placeholder="Cari wilayah (misal: RW 01) atau status..."
                        className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {filteredData.length > 0 ? (
                        filteredData.map((item, index) => (
                            <div key={index} className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex justify-between items-center group">
                                <div>
                                    <h3 className="font-semibold text-gray-800 text-lg group-hover:text-orange-600 transition-colors">{item.wilayah}</h3>
                                    <p className="text-gray-500 text-sm">Kasus: {item.kasus}</p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-semibold capitalize
                  ${item.status === 'sangat tinggi' ? 'bg-red-100 text-red-700' :
                                        item.status === 'tinggi' ? 'bg-orange-100 text-orange-700' :
                                            'bg-green-100 text-green-700'}`}>
                                    {item.status}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-2 text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            Tidak ada data ditemukan untuk "{query}"
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

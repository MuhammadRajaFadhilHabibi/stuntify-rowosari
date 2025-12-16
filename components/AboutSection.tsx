export default function AboutSection() {
    return (
        <>
            {/* Section 1: Intro & Stunting Info (Clean White) */}
            <section id="about" className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div className="space-y-8 animate-fade-in-up">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 relative inline-block tracking-tight">
                                Tentang <span className="text-orange-600">Rowosari</span>
                                <span className="absolute -bottom-2 left-0 w-16 h-1.5 bg-orange-500 rounded-full"></span>
                            </h2>

                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
                                <p>
                                    Kelurahan Rowosari, Kecamatan Tembalang, Kota Semarang merupakan wilayah perkotaan yang mengalami perkembangan permukiman cukup pesat, namun masih dihadapkan pada permasalahan kesehatan masyarakat, khususnya stunting pada balita. Permasalahan ini tidak berdiri sendiri, melainkan berkaitan erat dengan kondisi kesehatan ibu dan anak, akses terhadap pelayanan kesehatan, kualitas lingkungan permukiman, serta ketersediaan layanan dasar warga. Faktor-faktor tersebut saling berinteraksi dan membentuk tingkat risiko stunting yang berbeda antarwilayah, sehingga memerlukan pemahaman yang komprehensif dan berbasis kondisi lokal.
                                </p>
                                <p>
                                    Berdasarkan kajian dan pemetaan spasial yang dilakukan, stunting di Rowosari menunjukkan pola distribusi yang dipengaruhi oleh status gizi ibu hamil, kondisi pertumbuhan balita, serta kualitas lingkungan dan sanitasi permukiman. Analisis ini menegaskan pentingnya pendekatan berbasis wilayah dalam upaya penanganan stunting, agar intervensi dapat lebih tepat sasaran dan berkelanjutan. Oleh karena itu, pemetaan risiko stunting di Kelurahan Rowosari menjadi dasar penting dalam mendukung perencanaan program kesehatan ibu dan anak, perbaikan lingkungan, serta pencapaian tujuan pembangunan berkelanjutan, khususnya pada aspek kehidupan sehat dan sejahtera.
                                </p>
                            </div>
                        </div>

                        {/* Stunting Card */}
                        <div className="bg-white p-10 rounded-[2.5rem] border border-orange-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-full text-xl font-bold">?</span>
                                Fokus Utama: Stunting
                            </h3>
                            <p className="text-gray-600 mb-8 text-justify leading-relaxed">
                                Stunting bukan sekadar masalah tinggi badan, melainkan ancaman bagi masa depan generasi penerus.
                                Ini adalah kondisi gagal tumbuh pada balita akibat kekurangan gizi kronis dan infeksi berulang.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-2xl">
                                    <div className="w-2 h-2 mt-2 bg-orange-500 rounded-full shrink-0"></div>
                                    <div>
                                        <p className="text-gray-900 font-bold mb-1">Dampak Jangka Panjang</p>
                                        <p className="text-sm text-gray-700">Mempengaruhi perkembangan otak, kecerdasan, dan produktivitas di masa depan.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-2xl">
                                    <div className="w-2 h-2 mt-2 bg-orange-500 rounded-full shrink-0"></div>
                                    <div>
                                        <p className="text-gray-900 font-bold mb-1">Faktor Penyebab</p>
                                        <p className="text-sm text-gray-700">Kekurangan asupan gizi, infeksi berulang, dan sanitasi yang buruk.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-2xl">
                                    <div className="w-2 h-2 mt-2 bg-orange-500 rounded-full shrink-0"></div>
                                    <div>
                                        <p className="text-gray-900 font-bold mb-1">Target Penanganan</p>
                                        <p className="text-sm text-gray-700">Pemantauan 1000 Hari Pertama Kehidupan (HPK) untuk mencegah stunting sejak dini.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Profil Wilayah (Premium Card Layout - Contrast Fixed) */}
            <section id="profil" className="py-24 bg-gradient-to-br from-orange-600 to-orange-500 text-gray-800">
                <div className="container mx-auto px-4">

                    {/* Main White Card Container */}
                    <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden">
                        <div className="grid lg:grid-cols-12 min-h-[800px]">

                            {/* COL 1: Visual Hero (Left Side) - 5 Columns */}
                            <div className="lg:col-span-5 relative h-96 lg:h-auto">
                                <img
                                    src="/browncanyon.jpg"
                                    alt="Kantor Kelurahan Rowosari"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </div>

                            {/* COL 2: Content Details (Right Side) - 7 Columns */}
                            <div className="lg:col-span-7 p-10 md:p-16 flex flex-col justify-center">
                                <div className="mb-12">
                                    <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">
                                        Profil <span className="text-orange-600">Wilayah</span>
                                    </h2>
                                    <div className="space-y-6 text-lg text-gray-600 leading-relaxed text-justify">
                                        <p>
                                            Kelurahan Rowosari memiliki luas wilayah administratif sebesar <span className="font-bold text-gray-800">± 438 Hektar</span>.
                                            Secara geografis, wilayah ini berbatasan langsung dengan Kabupaten Demak di sisi timur,
                                            menjadikannya gerbang strategis yang menghubungkan dinamika perkotaan Semarang dengan wilayah penyangga.
                                        </p>
                                        <p>
                                            Karakteristik masyarakat Rowosari dikenal sangat <span className="italic font-medium text-orange-700">guyub</span> dan agraris,
                                            namun kini mulai bertransformasi menuju masyarakat semi-urban yang modern.
                                            Potensi lokal meliputi sektor pertanian (padi & palawija), UMKM kuliner, serta kawasan wisata alam
                                            berbasis sungai dan perbukitan yang sedang dikembangkan oleh Pokdarwis setempat.
                                        </p>
                                        <p>
                                            Visi kami adalah mewujudkan Rowosari yang <span className="font-bold text-gray-800">MAJU (Mandiri, Aman, Jujur, Unggul)</span> dengan pelayanan publik berbasis digital untuk mempermudah administrasi warga.
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom Section: Lokasi (Full Width Map) */}
                                <div className="space-y-6">
                                    <h4 className="font-bold text-gray-900 flex items-center gap-3 text-xl">
                                        <span className="w-10 h-1.5 bg-orange-500 rounded-full"></span>
                                        Lokasi Kami
                                    </h4>
                                    <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden shadow-xl border border-gray-100 group">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.096704944673!2d110.4675683!3d-7.0601445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708ebb71168939%3A0xe213606f8c4710!2sRowosari%2C%20Tembalang%2C%20Semarang%20City%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1709825478954!5m2!1sen!2sid"
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title="Peta Lokasi"
                                            className="filter grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                                        ></iframe>
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-md text-xs font-semibold text-gray-700 pointer-events-none">
                                            Kec. Tembalang, Kota Semarang
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

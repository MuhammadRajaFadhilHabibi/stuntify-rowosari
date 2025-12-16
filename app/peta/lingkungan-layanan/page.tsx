import MapGallery from "@/components/MapGallery";

export default function LingkunganLayananPage() {
    return (
        <main className="min-h-screen pt-16">
            <div className="container mx-auto px-4 mt-8 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Peta Kondisi Lingkungan & Layanan Dasar</h1>
                <p className="text-gray-600 text-lg mb-8">Informasi spasial mengenai infrastruktur dan kondisi lingkungan di Kelurahan Rowosari.</p>
            </div>
            <MapGallery />
        </main>
    );
}

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, ChevronDown } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();

    // Logic: Only 'Home' is transparent initially. Other pages are always solid.
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            // On home: change style after scroll. 
            // On others: always scrolled style (handled by render logic), but we keep listener for consistency if needed.
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Simplified condition for "Solid White Header" style
    // It is active if: We requested it (scrolled) OR We are NOT on the home page.
    const isSolid = isScrolled || !isHome;

    const parameterLinks = [
        { title: "Kondisi Lingkungan", href: "/peta/kondisi-lingkungan" },
        { title: "Layanan Dasar Beresiko", href: "/peta/layanan-dasar-beresiko" },
        { title: "Ibu Hamil Beresiko", href: "/peta/ibu-hamil-beresiko" },
        { title: "Balita Beresiko", href: "/peta/balita-beresiko" },
        { title: "Hasil", href: "/peta/hasil" },
    ];

    return (
        <header
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${isSolid
                ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-orange-100 py-2"
                : "bg-transparent py-4"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-12">
                    <Link href="/" className="flex items-center gap-2">
                        <div
                            className={`p-1 rounded-md transition-colors ${isSolid ? "bg-orange-600 text-white" : "bg-white text-orange-600"
                                }`}
                        >
                            <MapPin size={20} />
                        </div>
                        <span
                            className={`text-lg font-bold transition-colors ${isSolid
                                ? "bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent"
                                : "text-white"
                                }`}
                        >
                            Stuntify
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {/* Dropdown Parameter */}
                        <div
                            className="relative group block h-full flex items-center"
                            onMouseEnter={() => setActiveDropdown("parameter")}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button
                                className={`flex items-center gap-1 font-medium transition-colors ${isSolid
                                    ? "text-gray-600 hover:text-orange-600"
                                    : "text-orange-100 hover:text-white"
                                    }`}
                            >
                                Parameter <ChevronDown size={16} />
                            </button>

                            {/* Dropdown Content */}
                            <div
                                className={`absolute top-full left-0 pt-4 w-64 transition-all duration-200 transform origin-top-left ${activeDropdown === "parameter"
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 -translate-y-2 pointer-events-none"
                                    }`}
                            >
                                <div className="bg-white rounded-xl shadow-xl border border-orange-100 overflow-hidden">
                                    {parameterLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="block px-4 py-3 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors border-b border-gray-50 last:border-0"
                                        >
                                            {link.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/#profil"
                            className={`font-medium transition-colors ${isSolid
                                ? "text-gray-600 hover:text-orange-600"
                                : "text-orange-100 hover:text-white"
                                }`}
                        >
                            Tentang
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className={`md:hidden p-2 transition-colors ${isSolid
                            ? "text-gray-600 hover:text-orange-600"
                            : "text-white hover:text-orange-100"
                            }`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg max-h-[80vh] overflow-y-auto">
                    <div className="p-4 space-y-4 flex flex-col">
                        <div className="space-y-2">
                            <p className="font-medium text-orange-600">Parameter</p>
                            <div className="pl-4 space-y-2 border-l-2 border-orange-100">
                                {parameterLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="block text-sm text-gray-500 hover:text-orange-600"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.title}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link href="/#profil" className="text-gray-600 hover:text-orange-600 font-medium">
                            Tentang
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

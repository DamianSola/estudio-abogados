'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Scale, X, Menu } from 'lucide-react';
import ThemeToggle from './Themetoggle';
import logoGrandeDark from '../../public/logoDark.png';
import logoGrandeLigth from '../../public/logoLigth.png';
import logoviejoDark from '../../public/logoViejoDark.png';
import logoviejoLigth from '../../public/logoViejoLigth.png';
import Image from 'next/image';
export default function NavBar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();


    const handleNavigation = (path: string) => {
        router.push(path);
        setIsMenuOpen(false);
    }

    return (
        <div className="container mx-auto px-4 bg-white dark:bg-[#2a2a2a] sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-3">

                        {/* <Image src={logoGrandeLigth} width={100} height={100} alt="Logo" className="w-60 h-auto block dark:hidden" />
                        <Image src={logoGrandeDark} width={100} height={100} alt="Logo" className="w-60 h-auto hidden dark:block" /> */}
                        <Image src={logoviejoLigth} width={100} height={100} alt="Logo" className="w-16 md:w-24 h-auto block dark:hidden" />
                        <Image src={logoviejoDark} width={100} height={100} alt="Logo" className="w-16 md:w-28 h-auto hidden dark:block" />
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-8">
                    {['Inicio', 'Nosotros', 'Asociados'].map((item) => (
                        <a
                            key={item}
                            href={`${item === 'Inicio' ? '/' : item}`}
                            className="text-sm font-medium tracking-wider hover:text-[#2a2a2a] dark:hover:text-white transition-colors duration-200"
                        >
                            {item}
                        </a>
                    ))}
                    <ThemeToggle />
                    <button 
                        onClick={() => handleNavigation('/Consulta')}
                        className="px-6 py-2 bg-[#434343] dark:bg-[#e0e0e0] text-white dark:text-[#2a2a2a] text-sm font-medium hover:opacity-90 transition-opacity">
                        Consulta
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <div className="flex items-center space-x-4 lg:hidden">
                    <ThemeToggle />
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden mt-4 pb-4 border-t border-[#e8e8e8] dark:border-[#404040] pt-4">
                    <div className="flex flex-col space-y-4">
                        {['Inicio', 'Nosotros', 'Asociados'].map((item) => (
                            <a
                                key={item}
                                href={`${item === 'Inicio' ? '/' : item}`}
                                className="py-2 hover:text-[#2a2a2a] dark:hover:text-white transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <button
                            onClick={() => handleNavigation('/Consulta')}
                            className="py-3 bg-[#434343] dark:bg-[#e0e0e0] text-white dark:text-[#2a2a2a] font-medium rounded">
                            Solicitar Consulta
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
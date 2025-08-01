
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleMenuToggle = () => {
    if (isClient) {
      setIsMenuOpen(!isMenuOpen);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('header') && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    if (isClient && isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isMenuOpen, isClient]);

  if (!isClient) {
    return (
      <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-dashboard-3-line text-2xl text-blue-600"></i>
              </div>
              <span className="font-['Pacifico'] text-xl text-gray-900">Digital Bienestar Pro</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
                Inicio
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
                Blog
              </Link>
            </nav>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-dashboard-3-line text-2xl text-blue-600"></i>
            </div>
            <span className="font-['Pacifico'] text-xl text-gray-900">Digital Bienestar Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              Inicio
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              Blog
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center whitespace-nowrap cursor-pointer">
                Categorías
                <i className="ri-arrow-down-s-line ml-1"></i>
              </button>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <Link href="/categoria/tecnologia" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer">
                  Tecnología
                </Link>
                <Link href="/categoria/productividad" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer">
                  Productividad
                </Link>
                <Link href="/categoria/bienestar-digital" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer">
                  Bienestar Digital
                </Link>
                <Link href="/categoria/finanzas-cripto" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer">
                  Finanzas y Cripto
                </Link>
              </div>
            </div>
            <Link href="/recursos" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              Recursos
            </Link>
            <Link href="/acerca-de" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              Acerca de
            </Link>
            <Link href="/contacto" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              Contacto
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
            onClick={handleMenuToggle}
          >
            <i className={`text-xl ${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-2">
              <Link href="/" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
              <Link href="/blog" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Blog</Link>
              <Link href="/categoria/tecnologia" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Tecnología</Link>
              <Link href="/categoria/productividad" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Productividad</Link>
              <Link href="/categoria/bienestar-digital" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Bienestar Digital</Link>
              <Link href="/categoria/finanzas-cripto" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Finanzas y Cripto</Link>
              <Link href="/recursos" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Recursos</Link>
              <Link href="/acerca-de" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Acerca de</Link>
              <Link href="/contacto" className="py-2 text-gray-700 hover:text-blue-600 cursor-pointer" onClick={() => setIsMenuOpen(false)}>Contacto</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

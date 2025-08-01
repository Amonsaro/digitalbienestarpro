
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-dashboard-3-line text-2xl text-blue-400"></i>
                </div>
                <span className="font-[\'Pacifico\'] text-xl">Digital Bienestar Pro</span>
              </div>
              <p className="text-gray-400 max-w-md leading-relaxed">
                Tu guía definitiva hacia el éxito en la era digital. Contenido especializado en tecnología, 
                productividad, bienestar digital y finanzas personales.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <i className="ri-twitter-x-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <i className="ri-instagram-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <i className="ri-linkedin-fill"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Enlaces Rápidos</h3>
              <ul className="space-y-3">
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Blog</Link></li>
                <li><Link href="/categoria/tecnologia" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Tecnología</Link></li>
                <li><Link href="/categoria/productividad" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Productividad</Link></li>
                <li><Link href="/categoria/bienestar-digital" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Bienestar Digital</Link></li>
                <li><Link href="/categoria/finanzas-cripto" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Finanzas y Cripto</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Recursos</h3>
              <ul className="space-y-3">
                <li><Link href="/recursos" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Herramientas</Link></li>
                <li><Link href="/acerca-de" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Acerca de</Link></li>
                <li><Link href="/contacto" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contacto</Link></li>
                <li><Link href="/politica-privacidad" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Política de Privacidad</Link></li>
                <li><Link href="/terminos" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Términos de Uso</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 py-12">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h3 className="text-2xl font-bold">Mantente Actualizado</h3>
            <p className="text-gray-400">
              Recibe nuestros mejores artículos y recursos directamente en tu correo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Tu email aquí..." 
                className="flex-1 px-4 py-3 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold transition-colors whitespace-nowrap cursor-pointer">
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              2024 Digital Bienestar Pro. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/politica-privacidad" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                Privacidad
              </Link>
              <Link href="/terminos" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                Términos
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

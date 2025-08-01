
'use client';

import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              ¿Listo para
              <span className="bg-gradient-to-r from-blue-300 to-green-300 bg-clip-text text-transparent"> Transformar </span>
              tu Futuro Digital?
            </h2>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Únete a miles de personas que ya están aprovechando el poder de la tecnología, 
              la productividad y las finanzas digitales
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/blog">
              <button className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer">
                Comenzar Ahora
              </button>
            </Link>
            <Link href="/recursos">
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 whitespace-nowrap cursor-pointer">
                Ver Recursos Gratuitos
              </button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 pt-12">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-blue-500/30 rounded-full flex items-center justify-center mx-auto">
                <i className="ri-article-line text-2xl text-blue-200"></i>
              </div>
              <h3 className="text-lg font-semibold text-white">Contenido Evergreen</h3>
              <p className="text-blue-200 text-sm">Artículos que mantienen su valor a lo largo del tiempo</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-green-500/30 rounded-full flex items-center justify-center mx-auto">
                <i className="ri-trophy-line text-2xl text-green-200"></i>
              </div>
              <h3 className="text-lg font-semibold text-white">Expertos en SEO</h3>
              <p className="text-blue-200 text-sm">Optimizado para competir con la IA de Google</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-yellow-500/30 rounded-full flex items-center justify-center mx-auto">
                <i className="ri-rocket-line text-2xl text-yellow-200"></i>
              </div>
              <h3 className="text-lg font-semibold text-white">Actualizado Diariamente</h3>
              <p className="text-blue-200 text-sm">Nuevos artículos y recursos cada día</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

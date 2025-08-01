
'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      className="bg-white py-20 lg:py-32 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20digital%20workspace%20with%20floating%20holographic%20screens%20showing%20graphs%20charts%20and%20data%20analytics%20in%20clean%20white%20environment%20with%20subtle%20blue%20and%20orange%20accents%20professional%20futuristic%20office%20setup&width=1920&height=1080&seq=hero-bg-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-white/85"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Domina el 
                <span className="text-blue-600"> Futuro Digital</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Tu guía completa hacia la tecnología, productividad y bienestar financiero en la era digital
              </p>
              <p className="text-gray-500 max-w-2xl">
                Descubre contenido evergreen que te ayudará a prosperar en el mundo digital: desde las últimas tendencias tecnológicas hasta estrategias de inversión en criptomonedas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/blog">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg whitespace-nowrap cursor-pointer">
                  Explorar Artículos
                </button>
              </Link>
              <Link href="/recursos">
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all whitespace-nowrap cursor-pointer">
                  Ver Recursos
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-500">Artículos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50K+</div>
                <div className="text-sm text-gray-500">Lectores</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">4.9</div>
                <div className="text-sm text-gray-500">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Elements */}
          <div className="relative">
            {/* Floating Cards with Data Visualization Theme */}
            <div className="relative space-y-6">
              
              {/* Main Feature Card */}
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <i className="ri-line-chart-line text-white text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Análisis Avanzado</h3>
                    <p className="text-gray-600">Datos en tiempo real</p>
                  </div>
                </div>
                
                {/* Mini Chart Visualization */}
                <div className="flex items-end gap-2 h-16 mb-4">
                  <div className="bg-blue-500 rounded-t w-4 h-8"></div>
                  <div className="bg-indigo-500 rounded-t w-4 h-12"></div>
                  <div className="bg-blue-400 rounded-t w-4 h-6"></div>
                  <div className="bg-indigo-600 rounded-t w-4 h-14"></div>
                  <div className="bg-blue-600 rounded-t w-4 h-10"></div>
                  <div className="bg-indigo-400 rounded-t w-4 h-16"></div>
                  <div className="bg-blue-500 rounded-t w-4 h-9"></div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 font-semibold">↑ +23.4%</span>
                  <span className="text-gray-500">Este mes</span>
                </div>
              </div>

              {/* Secondary Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <i className="ri-rocket-2-line text-white text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold">15M+</div>
                  <div className="text-sm opacity-90">Proyecciones</div>
                </div>
                
                <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <i className="ri-trophy-line text-white text-xl"></i>
                  </div>
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-sm opacity-90">Precisión</div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-60 blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full opacity-40 blur-lg animate-pulse delay-1000"></div>
              
              {/* Tech Icons Floating */}
              <div className="absolute top-1/2 -left-8 transform -translate-y-1/2">
                <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce delay-500">
                  <i className="ri-cpu-line text-blue-600 text-lg"></i>
                </div>
              </div>
              
              <div className="absolute top-1/4 -right-12">
                <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce delay-700">
                  <i className="ri-database-2-line text-green-600 text-sm"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

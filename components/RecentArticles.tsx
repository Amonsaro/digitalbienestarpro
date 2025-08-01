
'use client';

import Link from 'next/link';

export default function RecentArticles() {
  const articles = [
    {
      title: 'Las 10 Mejores Apps de Productividad para 2024',
      excerpt: 'Descubre las herramientas que están revolucionando la forma en que trabajamos y organizamos nuestro tiempo.',
      category: 'Productividad',
      readTime: '8 min',
      date: '15 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Modern%20smartphone%20displaying%20productivity%20apps%20with%20colorful%20interface%20icons%2C%20surrounded%20by%20organized%20workspace%20elements%20like%20notebooks%2C%20pens%2C%20and%20a%20clean%20white%20desk%20setup%20with%20natural%20lighting&width=600&height=400&seq=article-light-1&orientation=landscape',
      href: '/blog/mejores-apps-productividad-2024'
    },
    {
      title: 'Criptomonedas: Guía Completa para Principiantes',
      excerpt: 'Todo lo que necesitas saber para comenzar tu viaje en el mundo de las criptomonedas de forma segura.',
      category: 'Finanzas y Cripto',
      readTime: '12 min',
      date: '12 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Golden%20Bitcoin%20and%20Ethereum%20coins%20on%20a%20clean%20white%20desk%20with%20trading%20charts%20displayed%20on%20bright%20modern%20monitors%2C%20professional%20cryptocurrency%20trading%20setup%20with%20clean%20aesthetic&width=600&height=400&seq=article-light-2&orientation=landscape',
      href: '/blog/criptomonedas-guia-principiantes'
    },
    {
      title: 'Inteligencia Artificial: Transformando el Futuro',
      excerpt: 'Cómo la IA está cambiando industrias enteras y qué significa para el futuro del trabajo.',
      category: 'Tecnología',
      readTime: '10 min',
      date: '10 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Clean%20futuristic%20AI%20brain%20visualization%20with%20glowing%20neural%20networks%2C%20holographic%20displays%20showing%20data%20processing%2C%20bright%20modern%20technology%20lab%20environment%20with%20white%20and%20blue%20color%20scheme&width=600&height=400&seq=article-light-3&orientation=landscape',
      href: '/blog/inteligencia-artificial-futuro'
    },
    {
      title: 'Bienestar Digital: Desconecta para Reconectar',
      excerpt: 'Estrategias probadas para mantener un equilibrio saludable entre la tecnología y tu bienestar mental.',
      category: 'Bienestar Digital',
      readTime: '6 min',
      date: '8 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Person%20doing%20yoga%20meditation%20in%20bright%20natural%20environment%20with%20smartphone%20placed%20aside%2C%20representing%20digital%20detox%20and%20wellness%20balance%2C%20peaceful%20outdoor%20setting%20with%20green%20trees%20and%20soft%20natural%20lighting&width=600&height=400&seq=article-light-4&orientation=landscape',
      href: '/blog/bienestar-digital-desconectar'
    },
    {
      title: 'Automatización: Herramientas que Ahorran Tiempo',
      excerpt: 'Las mejores herramientas de automatización que pueden liberarte de tareas repetitivas.',
      category: 'Productividad',
      readTime: '9 min',
      date: '5 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Clean%20robotic%20automation%20concept%20with%20gears%2C%20workflow%20diagrams%2C%20and%20digital%20interfaces%20showing%20automated%20processes%2C%20bright%20modern%20office%20environment%20with%20technological%20elements%20and%20minimalist%20design&width=600&height=400&seq=article-light-5&orientation=landscape',
      href: '/blog/automatizacion-herramientas-tiempo'
    },
    {
      title: 'Blockchain Más Allá de las Criptomonedas',
      excerpt: 'Exploramos las aplicaciones revolucionarias de blockchain en diferentes industrias.',
      category: 'Tecnología',
      readTime: '11 min',
      date: '3 Ene 2024',
      image: 'https://readdy.ai/api/search-image?query=Clean%20abstract%20blockchain%20network%20visualization%20with%20interconnected%20nodes%20and%20data%20blocks%2C%20bright%20futuristic%20digital%20infrastructure%20with%20glowing%20connections%2C%20technology%20background%20in%20light%20blue%20and%20white%20tones&width=600&height=400&seq=article-light-6&orientation=landscape',
      href: '/blog/blockchain-mas-alla-criptomonedas'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Artículos Recientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mantente al día con nuestras últimas publicaciones y análisis
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {articles.slice(0, 3).map((article, index) => (
            <Link key={index} href={article.href}>
              <article className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <i className="ri-time-line mr-1"></i>
                      {article.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.date}</span>
                    <div className="flex items-center text-blue-600 text-sm font-medium group-hover:text-blue-700">
                      Leer más
                      <i className="ri-arrow-right-line ml-1 transform group-hover:translate-x-1 transition-transform"></i>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.slice(3, 6).map((article, index) => (
            <Link key={index + 3} href={article.href}>
              <article className="group bg-gray-50 hover:bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{article.date}</span>
                  <i className="ri-arrow-right-line text-blue-600 transform group-hover:translate-x-1 transition-transform"></i>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer">
              Ver Todos los Artículos
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

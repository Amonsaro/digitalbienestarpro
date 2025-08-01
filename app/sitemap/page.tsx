'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function SitemapPage() {
  const siteStructure = [
    {
      section: 'Páginas Principales',
      links: [
        { title: 'Inicio', href: '/', description: 'Página principal con contenido destacado' },
        { title: 'Blog', href: '/blog', description: 'Todos nuestros artículos y publicaciones' },
        { title: 'Acerca de', href: '/acerca-de', description: 'Conoce nuestra misión y equipo' },
        { title: 'Contacto', href: '/contacto', description: 'Ponte en contacto con nosotros' },
        { title: 'Recursos', href: '/recursos', description: 'Herramientas y recursos recomendados' }
      ]
    },
    {
      section: 'Categorías',
      links: [
        { title: 'Tecnología', href: '/categoria/tecnologia', description: 'Últimas tendencias y análisis tecnológicos' },
        { title: 'Productividad', href: '/categoria/productividad', description: 'Herramientas y técnicas de productividad' },
        { title: 'Bienestar Digital', href: '/categoria/bienestar-digital', description: 'Equilibrio saludable en la vida digital' },
        { title: 'Finanzas y Cripto', href: '/categoria/finanzas-cripto', description: 'Inversiones y criptomonedas' }
      ]
    },
    {
      section: 'Artículos Destacados',
      links: [
        { title: 'Las 10 Mejores Apps de Productividad para 2024', href: '/blog/mejores-apps-productividad-2024', description: 'Herramientas revolucionarias para el trabajo' },
        { title: 'Criptomonedas: Guía Completa para Principiantes', href: '/blog/criptomonedas-guia-principiantes', description: 'Todo sobre el mundo cripto' },
        { title: 'Inteligencia Artificial: Transformando el Futuro', href: '/blog/inteligencia-artificial-futuro', description: 'El impacto de la IA en nuestras vidas' },
        { title: 'Bienestar Digital: Desconecta para Reconectar', href: '/blog/bienestar-digital-desconectar', description: 'Estrategias para un equilibrio saludable' },
        { title: 'Automatización: Herramientas que Ahorran Tiempo', href: '/blog/automatizacion-herramientas-tiempo', description: 'Libérate de tareas repetitivas' },
        { title: 'Blockchain Más Allá de las Criptomonedas', href: '/blog/blockchain-mas-alla-criptomonedas', description: 'Aplicaciones revolucionarias del blockchain' }
      ]
    },
    {
      section: 'Páginas Legales',
      links: [
        { title: 'Política de Privacidad', href: '/politica-privacidad', description: 'Cómo protegemos tu información personal' },
        { title: 'Términos de Uso', href: '/terminos', description: 'Condiciones de uso del sitio web' }
      ]
    }
  ];

  return (
    <div className=\"min-h-screen bg-white\">
      <Header />
      
      {/* Hero Section */}
      <section className=\"bg-gradient-to-br from-blue-50 to-indigo-100 py-20\">
        <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center\">
          <h1 className=\"text-5xl lg:text-6xl font-bold text-gray-900 mb-6\">
            Mapa del Sitio
          </h1>
          <p className=\"text-xl text-gray-600 max-w-3xl mx-auto\">
            Encuentra fácilmente todo el contenido disponible en Digital Bienestar Pro
          </p>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className=\"py-20\">
        <div className=\"max-w-6xl mx-auto px-4 sm:px-6 lg:px-8\">
          <div className=\"grid lg:grid-cols-2 gap-12\">
            {siteStructure.map((section, index) => (
              <div key={index} className=\"bg-white border border-gray-100 rounded-2xl p-8 shadow-sm\">
                <h2 className=\"text-2xl font-bold text-gray-900 mb-6 flex items-center\">
                  <div className=\"w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3\">
                    <i className=\"ri-folder-line text-white\"></i>
                  </div>
                  {section.section}
                </h2>
                
                <div className=\"space-y-4\">
                  {section.links.map((link, linkIndex) => (
                    <Link key={linkIndex} href={link.href}>
                      <div className=\"group p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 transition-all cursor-pointer\">
                        <h3 className=\"font-semibold text-gray-900 group-hover:text-blue-600 mb-1\">
                          {link.title}
                        </h3>
                        <p className=\"text-gray-600 text-sm\">
                          {link.description}
                        </p>
                        <div className=\"flex items-center justify-between mt-2\">
                          <span className=\"text-blue-600 text-sm font-medium\">
                            {link.href}
                          </span>
                          <i className=\"ri-arrow-right-line text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity\"></i>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Statistics */}
          <div className=\"mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center\">
            <h2 className=\"text-2xl font-bold text-gray-900 mb-6\">
              Estadísticas del Sitio
            </h2>
            <div className=\"grid md:grid-cols-4 gap-8\">
              <div>
                <div className=\"text-3xl font-bold text-blue-600 mb-2\">4</div>
                <div className=\"text-gray-600\">Categorías Principales</div>
              </div>
              <div>
                <div className=\"text-3xl font-bold text-blue-600 mb-2\">15+</div>
                <div className=\"text-gray-600\">Páginas Disponibles</div>
              </div>
              <div>
                <div className=\"text-3xl font-bold text-blue-600 mb-2\">500+</div>
                <div className=\"text-gray-600\">Artículos Publicados</div>
              </div>
              <div>
                <div className=\"text-3xl font-bold text-blue-600 mb-2\">50K+</div>
                <div className=\"text-gray-600\">Lectores Mensuales</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
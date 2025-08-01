
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RecursosPage() {
  const resources = [
    {
      category: 'Productividad',
      tools: [
        {
          name: 'Notion',
          description: 'Espacio de trabajo todo en uno para notas, tareas y proyectos',
          price: 'Gratis / $8/mes',
          link: 'https://notion.so',
          image: 'https://readdy.ai/api/search-image?query=Notion%20productivity%20app%20interface%20displayed%20on%20modern%20laptop%20screen%2C%20clean%20organized%20workspace%20with%20notes%20and%20databases%2C%20professional%20office%20setup&width=300&height=200&seq=resource-1&orientation=landscape'
        },
        {
          name: 'Todoist',
          description: 'Gestión inteligente de tareas con IA incorporada',
          price: 'Gratis / $4/mes',
          link: 'https://todoist.com',
          image: 'https://readdy.ai/api/search-image?query=Todoist%20task%20management%20app%20showing%20organized%20to-do%20lists%20on%20smartphone%20and%20desktop%2C%20minimalist%20design%20with%20colorful%20project%20organization&width=300&height=200&seq=resource-2&orientation=landscape'
        },
        {
          name: 'Forest',
          description: 'Mantén el foco plantando árboles virtuales',
          price: '$1.99',
          link: 'https://forestapp.cc',
          image: 'https://readdy.ai/api/search-image?query=Forest%20focus%20app%20showing%20virtual%20tree%20growing%20on%20smartphone%20screen%2C%20meditation%20and%20productivity%20concept%20with%20natural%20green%20environment&width=300&height=200&seq=resource-3&orientation=landscape'
        }
      ]
    },
    {
      category: 'Finanzas y Cripto',
      tools: [
        {
          name: 'Coinbase',
          description: 'Plataforma segura para comprar y vender criptomonedas',
          price: 'Gratis (comisiones)',
          link: 'https://coinbase.com',
          image: 'https://readdy.ai/api/search-image?query=Coinbase%20cryptocurrency%20exchange%20interface%20on%20laptop%20showing%20Bitcoin%20trading%20charts%2C%20professional%20fintech%20platform%20with%20clean%20design&width=300&height=200&seq=resource-4&orientation=landscape'
        },
        {
          name: 'Ledger Nano X',
          description: 'Wallet hardware para almacenar criptomonedas de forma segura',
          price: '$149',
          link: 'https://ledger.com',
          image: 'https://readdy.ai/api/search-image?query=Ledger%20Nano%20X%20hardware%20wallet%20device%20on%20clean%20white%20desk%20next%20to%20cryptocurrency%20coins%2C%20security%20and%20digital%20asset%20protection%20concept&width=300&height=200&seq=resource-5&orientation=landscape'
        },
        {
          name: 'YNAB',
          description: 'You Need A Budget - Control total de tus finanzas personales',
          price: '$14.99/mes',
          link: 'https://youneedabudget.com',
          image: 'https://readdy.ai/api/search-image?query=YNAB%20budgeting%20app%20interface%20showing%20personal%20finance%20dashboard%20with%20expense%20tracking%20and%20budget%20planning%20on%20modern%20device&width=300&height=200&seq=resource-6&orientation=landscape'
        }
      ]
    },
    {
      category: 'Tecnología',
      tools: [
        {
          name: 'MacBook Air M3',
          description: 'La laptop perfecta para profesionales creativos',
          price: 'Desde $1,199',
          link: 'https://apple.com',
          image: 'https://readdy.ai/api/search-image?query=MacBook%20Air%20M3%20laptop%20open%20on%20modern%20white%20desk%20showing%20creative%20workspace%20with%20design%20tools%2C%20professional%20technology%20setup&width=300&height=200&seq=resource-7&orientation=landscape'
        },
        {
          name: 'iPhone 15 Pro',
          description: 'Smartphone con cámara profesional y chip A17 Pro',
          price: 'Desde $999',
          link: 'https://apple.com',
          image: 'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20smartphone%20displaying%20professional%20photography%20apps%20and%20camera%20interface%2C%20premium%20mobile%20technology%20on%20clean%20background&width=300&height=200&seq=resource-8&orientation=landscape'
        },
        {
          name: 'GitHub Copilot',
          description: 'Asistente de IA para programadores',
          price: '$10/mes',
          link: 'https://github.com/features/copilot',
          image: 'https://readdy.ai/api/search-image?query=GitHub%20Copilot%20AI%20coding%20assistant%20interface%20on%20developer%20screen%20showing%20code%20suggestions%20and%20programming%20workspace%2C%20modern%20software%20development&width=300&height=200&seq=resource-9&orientation=landscape'
        }
      ]
    },
    {
      category: 'Bienestar Digital',
      tools: [
        {
          name: 'Headspace',
          description: 'Meditación y mindfulness para el bienestar mental',
          price: 'Gratis / $12.99/mes',
          link: 'https://headspace.com',
          image: 'https://readdy.ai/api/search-image?query=Headspace%20meditation%20app%20interface%20on%20tablet%20in%20peaceful%20natural%20setting%20with%20person%20meditating%2C%20digital%20wellness%20and%20mindfulness%20concept&width=300&height=200&seq=resource-10&orientation=landscape'
        },
        {
          name: 'RescueTime',
          description: 'Analiza cómo pasas tu tiempo en dispositivos digitales',
          price: 'Gratis / $12/mes',
          link: 'https://rescuetime.com',
          image: 'https://readdy.ai/api/search-image?query=RescueTime%20productivity%20tracking%20app%20showing%20time%20usage%20analytics%20and%20digital%20wellness%20reports%20on%20computer%20screen%2C%20modern%20productivity%20monitoring&width=300&height=200&seq=resource-11&orientation=landscape'
        },
        {
          name: 'Cold Turkey',
          description: 'Bloquea distracciones y sitios web durante trabajo',
          price: 'Gratis / $39',
          link: 'https://getcoldturkey.com',
          image: 'https://readdy.ai/api/search-image?query=Digital%20focus%20and%20website%20blocking%20interface%20on%20computer%20screen%2C%20productivity%20and%20digital%20detox%20concept%20with%20clean%20modern%20design&width=300&height=200&seq=resource-12&orientation=landscape'
        }
      ]
    }
  ];

  const books = [
    {
      title: 'Hábitos Atómicos',
      author: 'James Clear',
      description: 'Cómo crear buenos hábitos y eliminar los malos',
      link: 'https://amazon.com/affiliate'
    },
    {
      title: 'Trabajo Profundo',
      author: 'Cal Newport',
      description: 'Reglas para el éxito enfocado en un mundo distraído',
      link: 'https://amazon.com/affiliate'
    },
    {
      title: 'La Semana Laboral de 4 Horas',
      author: 'Tim Ferriss',
      description: 'Automatiza, delega y libera tu tiempo',
      link: 'https://amazon.com/affiliate'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Recursos Recomendados
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Herramientas, apps y recursos que realmente funcionan para mejorar tu productividad y bienestar digital
          </p>
        </div>
      </section>

      {/* Resources by Category */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {resources.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {category.category}
                </h2>
                <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.tools.map((tool, toolIndex) => (
                  <div key={toolIndex} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={tool.image}
                        alt={tool.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {tool.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {tool.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-bold text-blue-600">
                          {tool.price}
                        </span>
                      </div>
                      
                      <a 
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 text-center block cursor-pointer whitespace-nowrap"
                      >
                        Ver Herramienta
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Books Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Libros Recomendados
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Lecturas esenciales para tu desarrollo personal y profesional
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {books.map((book, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-book-open-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {book.title}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {book.author}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {book.description}
                </p>
                <a 
                  href={book.link}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center cursor-pointer"
                >
                  Ver en Amazon
                  <i className="ri-external-link-line ml-1"></i>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Recibe Nuevos Recursos Semanalmente
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Suscríbete para recibir nuestras últimas recomendaciones de herramientas y recursos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Tu email aquí..." 
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

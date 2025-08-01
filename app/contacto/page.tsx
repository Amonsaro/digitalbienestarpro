
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Contacto
          </h1>
          <p className="text-xl text-gray-600">
            ¿Tienes alguna pregunta o sugerencia? Nos encantaría escucharte
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Envíanos un Mensaje</h2>
              
              <form id="contact-form" className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Asunto
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-8"
                  >
                    <option value="">Selecciona un tema</option>
                    <option value="consulta-general">Consulta General</option>
                    <option value="colaboracion">Colaboración</option>
                    <option value="publicidad">Publicidad/Patrocinio</option>
                    <option value="error-sitio">Error en el Sitio</option>
                    <option value="sugerencia">Sugerencia de Contenido</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Escribe tu mensaje aquí... (máximo 500 caracteres)"
                  ></textarea>
                  <p className="text-sm text-gray-500 mt-1">
                    <span id="char-count">0</span>/500 caracteres
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 cursor-pointer whitespace-nowrap"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-blue-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-mail-line text-white"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600">contacto@digitalbienestarpro.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-time-line text-white"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Tiempo de Respuesta</h4>
                      <p className="text-gray-600">24-48 horas en días laborables</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-customer-service-line text-white"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Soporte</h4>
                      <p className="text-gray-600">Lunes a Viernes, 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Síguenos en Redes</h3>
                <p className="text-gray-600 mb-6">
                  Mantente conectado con nosotros para recibir las últimas actualizaciones
                </p>
                
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                    <i className="ri-facebook-fill"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                    <i className="ri-twitter-x-fill"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer">
                    <i className="ri-instagram-fill"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors cursor-pointer">
                    <i className="ri-linkedin-fill"></i>
                  </a>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Preguntas Frecuentes</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">¿Publican contenido nuevo regularmente?</h4>
                    <p className="text-gray-600 text-sm">Sí, publicamos entre 10-30 artículos diarios sobre nuestras temáticas principales.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">¿Aceptan colaboraciones?</h4>
                    <p className="text-gray-600 text-sm">Evaluamos propuestas de colaboración relevantes para nuestra audiencia.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">¿Ofrecen consultoría personalizada?</h4>
                    <p className="text-gray-600 text-sm">Contáctanos para discutir necesidades específicas de consultoría.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

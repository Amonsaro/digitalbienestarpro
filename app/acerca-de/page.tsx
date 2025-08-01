
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AcercaDePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Acerca de Digital Bienestar Pro
          </h1>
          <p className="text-xl text-gray-600">
            Tu guía confiable hacia el éxito en la era digital
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Misión</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                En <strong>Digital Bienestar Pro</strong>, creemos que la tecnología debe mejorar tu vida, no complicarla. 
                Nuestra misión es proporcionarte contenido de alta calidad, estrategias probadas y herramientas prácticas 
                para que puedas prosperar en el mundo digital actual.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Nos especializamos en cuatro áreas clave: <strong>Tecnología</strong>, <strong>Productividad</strong>, 
                <strong>Bienestar Digital</strong> y <strong>Finanzas Personales</strong>, incluyendo el fascinante mundo 
                de las criptomonedas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-lightbulb-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Contenido Evergreen</h3>
                <p className="text-gray-700">
                  Creamos contenido que permanece relevante a lo largo del tiempo, 
                  ofreciendo valor duradero a nuestros lectores.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-search-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Optimizado para SEO</h3>
                <p className="text-gray-700">
                  Nuestro contenido está estratégicamente optimizado para ayudarte 
                  a encontrar exactamente lo que necesitas.
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-team-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Comunidad</h3>
                <p className="text-gray-700">
                  Construimos una comunidad de personas comprometidas con su 
                  crecimiento personal y profesional en el mundo digital.
                </p>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-trophy-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Resultados Probados</h3>
                <p className="text-gray-700">
                  Compartimos estrategias y herramientas que hemos probado 
                  personalmente y que sabemos que funcionan.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestros Pilares de Contenido</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-smartphone-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Tecnología</h3>
                    <p className="text-gray-700">
                      Exploramos las últimas tendencias tecnológicas, desde inteligencia artificial 
                      hasta blockchain, siempre con un enfoque práctico y accesible.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-rocket-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Productividad</h3>
                    <p className="text-gray-700">
                      Técnicas, herramientas y sistemas para maximizar tu eficiencia y lograr 
                      más en menos tiempo, sin sacrificar tu bienestar.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-heart-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Bienestar Digital</h3>
                    <p className="text-gray-700">
                      Estrategias para mantener un equilibrio saludable con la tecnología, 
                      evitando la sobrecarga digital y promoviendo el bienestar mental.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="ri-coins-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Finanzas y Cripto</h3>
                    <p className="text-gray-700">
                      Guías completas sobre finanzas personales, inversiones y el mundo de las 
                      criptomonedas, siempre con un enfoque educativo y responsable.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-600 text-white rounded-2xl p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Únete a Nuestra Comunidad</h2>
              <p className="text-lg mb-6 opacity-90">
                Más de 50,000 personas ya confían en nosotros para mantenerse actualizados 
                en el mundo digital. ¡Únete a la comunidad!
              </p>
              <div className="flex justify-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm opacity-80">Artículos Publicados</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm opacity-80">Lectores Mensuales</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">4.9</div>
                  <div className="text-sm opacity-80">Rating Promedio</div>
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

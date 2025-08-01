'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Términos de Uso
          </h1>
          <p className="text-xl text-gray-600">
            Última actualización: Enero 2024
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <p className="text-gray-700 mb-0">
                Al acceder y utilizar Digital Bienestar Pro, aceptas cumplir con estos términos de uso. Si no estás de acuerdo, te pedimos que no utilices nuestro sitio web.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Aceptación de los Términos</h2>
            
            <p className="text-gray-700 mb-8">
              Al acceder, navegar o utilizar este sitio web, reconoces que has leído, entendido y aceptas estar sujeto a estos Términos de Uso y a nuestra Política de Privacidad. Si no aceptas estos términos, no deberás usar este sitio.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Descripción del Servicio</h2>
            
            <p className="text-gray-700 mb-4">
              Digital Bienestar Pro es una plataforma de contenido digital que ofrece:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Artículos y contenido educativo sobre tecnología, productividad, bienestar digital y finanzas</li>
              <li>Recursos y herramientas recomendadas</li>
              <li>Newsletter con contenido seleccionado</li>
              <li>Recomendaciones de productos y servicios</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Uso Aceptable</h2>
            
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Puedes utilizar nuestro sitio para:</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Leer y compartir nuestro contenido para uso personal y no comercial</li>
              <li>Suscribirte a nuestro newsletter</li>
              <li>Contactarnos a través de los formularios oficiales</li>
              <li>Navegar y explorar nuestros recursos</li>
            </ul>

            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Está prohibido:</h3>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Copiar, reproducir o distribuir nuestro contenido sin autorización expresa</li>
              <li>Usar nuestro sitio para actividades ilegales o no autorizadas</li>
              <li>Intentar acceder a áreas restringidas del sitio</li>
              <li>Enviar spam, virus o código malicioso</li>
              <li>Realizar ingeniería inversa del sitio web</li>
              <li>Usar automatización para extraer contenido masivamente</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Contenido y Propiedad Intelectual</h2>
            
            <p className="text-gray-700 mb-4">
              Todo el contenido de este sitio, incluyendo pero no limitado a:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Textos, artículos y publicaciones</li>
              <li>Imágenes, gráficos y diseños</li>
              <li>Logo y marca Digital Bienestar Pro</li>
              <li>Código fuente y estructura del sitio</li>
            </ul>

            <p className="text-gray-700 mb-8">
              Está protegido por derechos de autor y otras leyes de propiedad intelectual. No puedes usar, copiar, modificar o distribuir este contenido sin nuestro permiso escrito previo.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Enlaces de Afiliados</h2>
            
            <p className="text-gray-700 mb-8">
              Nuestro sitio contiene enlaces de afiliados a productos y servicios de terceros. Cuando realizas una compra a través de estos enlaces, podemos recibir una comisión sin costo adicional para ti. Esto nos ayuda a mantener el sitio gratuito para todos los usuarios. Solo recomendamos productos que consideramos valiosos para nuestra audiencia.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Publicidad</h2>
            
            <p className="text-gray-700 mb-8">
              Utilizamos Google AdSense y otros servicios de publicidad para mostrar anuncios en nuestro sitio. No tenemos control sobre el contenido de estos anuncios, pero nos esforzamos por mantener un estándar de calidad. Los anunciantes son responsables del contenido de sus anuncios y de cualquier producto o servicio promocionado.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Exactitud de la Información</h2>
            
            <p className="text-gray-700 mb-8">
              Nos esforzamos por proporcionar información precisa y actualizada, pero no garantizamos la exactitud, integridad o actualidad de todo el contenido. La información en este sitio es solo para fines educativos e informativos. No constituye consejo profesional financiero, legal o de otro tipo. Siempre consulta con profesionales calificados antes de tomar decisiones importantes.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Limitación de Responsabilidad</h2>
            
            <p className="text-gray-700 mb-4">
              En la máxima medida permitida por la ley:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>No seremos responsables por daños directos, indirectos, incidentales o consecuentes</li>
              <li>No garantizamos la disponibilidad ininterrumpida del sitio</li>
              <li>No somos responsables por el contenido de sitios web de terceros enlazados</li>
              <li>El uso del sitio es bajo tu propio riesgo</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Indemnización</h2>
            
            <p className="text-gray-700 mb-8">
              Aceptas indemnizar y eximir de responsabilidad a Digital Bienestar Pro y sus propietarios de cualquier reclamación, daño, pérdida o gasto (incluidos los honorarios legales) que surjan del uso indebido del sitio o la violación de estos términos.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Modificaciones del Servicio</h2>
            
            <p className="text-gray-700 mb-8">
              Nos reservamos el derecho de modificar, suspender o discontinuar cualquier parte del sitio en cualquier momento sin previo aviso. También podemos actualizar estos términos periódicamente. Los cambios significativos serán comunicados a través del sitio web.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">11. Terminación</h2>
            
            <p className="text-gray-700 mb-8">
              Podemos terminar o restringir tu acceso al sitio en cualquier momento, sin previo aviso, por cualquier motivo, incluyendo la violación de estos términos. Tras la terminación, sigues siendo responsable de cualquier obligación incurrida antes de la terminación.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">12. Ley Aplicable</h2>
            
            <p className="text-gray-700 mb-8">
              Estos términos se rigen por las leyes aplicables sin tener en cuenta los principios de conflicto de leyes. Cualquier disputa relacionada con estos términos será resuelta en los tribunales competentes.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">13. Contacto</h2>
            
            <p className="text-gray-700 mb-4">
              Si tienes preguntas sobre estos Términos de Uso, puedes contactarnos:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Email: legal@digitalbienestarpro.com</li>
              <li>Formulario de contacto en nuestro sitio web</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">14. Divisibilidad</h2>
            
            <p className="text-gray-700 mb-8">
              Si alguna disposición de estos términos es considerada inválida o inaplicable, las disposiciones restantes continuarán en pleno vigor y efecto.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mt-12">
              <p className="text-gray-600 text-sm mb-0">
                Estos Términos de Uso son efectivos a partir del 1 de enero de 2024. Al continuar usando nuestro sitio después de cualquier modificación, aceptas los términos revisados.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PoliticaPrivacidadPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Política de Privacidad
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
                En Digital Bienestar Pro nos comprometemos a proteger tu privacidad. Esta política explica cómo recopilamos, usamos y protegemos tu información personal.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Información que Recopilamos</h2>
            
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Información que nos proporcionas:</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Nombre y dirección de correo electrónico cuando te suscribes a nuestro newsletter</li>
              <li>Información de contacto cuando nos envías mensajes a través de formularios</li>
              <li>Comentarios y feedback que compartes con nosotros</li>
            </ul>

            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Información recopilada automáticamente:</h3>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Dirección IP y ubicación geográfica aproximada</li>
              <li>Tipo de navegador y dispositivo utilizado</li>
              <li>Páginas visitadas y tiempo de permanencia</li>
              <li>Referencia de la página desde la que llegaste a nuestro sitio</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Cómo Utilizamos tu Información</h2>
            
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li><strong>Comunicación:</strong> Para enviarte nuestro newsletter y responder a tus consultas</li>
              <li><strong>Mejora del servicio:</strong> Para analizar el uso del sitio y mejorar la experiencia del usuario</li>
              <li><strong>Personalización:</strong> Para mostrarte contenido relevante según tus intereses</li>
              <li><strong>Seguridad:</strong> Para proteger nuestro sitio contra fraudes y abusos</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Cookies y Tecnologías Similares</h2>
            
            <p className="text-gray-700 mb-4">
              Utilizamos cookies y tecnologías similares para:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Recordar tus preferencias y configuraciones</li>
              <li>Analizar el tráfico del sitio web</li>
              <li>Mostrar publicidad relevante (Google AdSense)</li>
              <li>Mejorar la funcionalidad del sitio</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Google AdSense y Publicidad</h2>
            
            <p className="text-gray-700 mb-4">
              Nuestro sitio utiliza Google AdSense para mostrar anuncios. Google puede usar cookies para:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Mostrar anuncios basados en visitas previas a nuestro sitio web</li>
              <li>Optimizar la relevancia de los anuncios mostrados</li>
              <li>Limitar la cantidad de veces que ves un anuncio específico</li>
            </ul>

            <p className="text-gray-700 mb-8">
              Puedes optar por no recibir publicidad personalizada visitando la página de 
              <a href="https://www.google.com/settings/ads" className="text-blue-600 hover:underline"> Configuración de Anuncios de Google</a>.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Compartir Información</h2>
            
            <p className="text-gray-700 mb-4">
              No vendemos, alquilamos o compartimos tu información personal con terceros, excepto:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Con proveedores de servicios que nos ayudan a operar el sitio (Google Analytics, servicios de email)</li>
              <li>Cuando sea requerido por ley o para proteger nuestros derechos legales</li>
              <li>En caso de fusión, adquisición o venta de activos (previa notificación)</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Seguridad de Datos</h2>
            
            <p className="text-gray-700 mb-8">
              Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tu información personal contra acceso no autorizado, alteración, divulgación o destrucción. Sin embargo, ningún método de transmisión por internet es 100% seguro.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Tus Derechos</h2>
            
            <p className="text-gray-700 mb-4">Tienes derecho a:</p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Acceder a la información personal que tenemos sobre ti</li>
              <li>Rectificar información inexacta o incompleta</li>
              <li>Solicitar la eliminación de tu información personal</li>
              <li>Oponerte al procesamiento de tus datos para marketing directo</li>
              <li>Revocar tu consentimiento en cualquier momento</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Enlaces Externos</h2>
            
            <p className="text-gray-700 mb-8">
              Nuestro sitio puede contener enlaces a sitios web de terceros. No somos responsables por las prácticas de privacidad de estos sitios. Te recomendamos leer las políticas de privacidad de cada sitio que visites.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Menores de Edad</h2>
            
            <p className="text-gray-700 mb-8">
              Nuestro sitio no está dirigido a menores de 13 años. No recopilamos intencionalmente información personal de menores de 13 años. Si descubrimos que hemos recopilado información de un menor, la eliminaremos inmediatamente.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Cambios a esta Política</h2>
            
            <p className="text-gray-700 mb-8">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Los cambios significativos serán notificados através de nuestro sitio web o por correo electrónico. La fecha de la última actualización aparece al inicio de esta política.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">11. Contacto</h2>
            
            <p className="text-gray-700 mb-4">
              Si tienes preguntas sobre esta Política de Privacidad, puedes contactarnos:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Email: privacidad@digitalbienestarpro.com</li>
              <li>Formulario de contacto en nuestro sitio web</li>
            </ul>

            <div className="bg-gray-50 rounded-lg p-6 mt-12">
              <p className="text-gray-600 text-sm mb-0">
                Esta Política de Privacidad es efectiva a partir del 1 de enero de 2024 y se aplica a toda la información recopilada por Digital Bienestar Pro.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RecentArticles from '@/components/RecentArticles';
import AdSenseSpace from '@/components/AdSenseSpace';
import Link from 'next/link';

export async function generateStaticParams() {
  return [
    { slug: 'tecnologia' },
    { slug: 'productividad' },
    { slug: 'bienestar-digital' },
    { slug: 'finanzas-cripto' },
  ];
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryInfo = {
    'tecnologia': {
      title: 'Tecnología',
      description: 'Descubre las últimas tendencias tecnológicas, reviews de productos, análisis de innovaciones y todo lo que necesitas saber sobre el mundo tech.',
      icon: 'ri-smartphone-line',
      color: 'from-blue-500 to-blue-600'
    },
    'productividad': {
      title: 'Productividad',
      description: 'Herramientas, técnicas y estrategias para maximizar tu eficiencia personal y profesional en el mundo digital.',
      icon: 'ri-rocket-line',
      color: 'from-green-500 to-green-600'
    },
    'bienestar-digital': {
      title: 'Bienestar Digital',
      description: 'Aprende a mantener un equilibrio saludable entre la tecnología y tu bienestar mental y físico.',
      icon: 'ri-heart-pulse-line',
      color: 'from-purple-500 to-purple-600'
    },
    'finanzas-cripto': {
      title: 'Finanzas y Cripto',
      description: 'Guías sobre inversiones inteligentes, criptomonedas, blockchain y el futuro del dinero digital.',
      icon: 'ri-coins-line',
      color: 'from-yellow-500 to-orange-500'
    }
  };

  const category = categoryInfo[params.slug as keyof typeof categoryInfo];

  if (!category) {
    return <div>Categoría no encontrada</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Category Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${category.color} rounded-full mb-6`}>
              <i className={`${category.icon} text-3xl text-white`}></i>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              {category.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {category.description}
            </p>
            
            {/* Breadcrumb */}
            <nav className="flex justify-center">
              <ol className="flex items-center space-x-2 text-sm text-gray-500">
                <li>
                  <Link href="/" className="hover:text-blue-600 cursor-pointer">
                    Inicio
                  </Link>
                </li>
                <li>
                  <i className="ri-arrow-right-s-line"></i>
                </li>
                <li className="text-blue-600 font-medium">
                  {category.title}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* AdSense Space */}
      <AdSenseSpace />

      {/* Articles Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Artículos de {category.title}
            </h2>
            <p className="text-gray-600">
              Explora nuestro contenido especializado en {category.title.toLowerCase()}
            </p>
          </div>
          
          <RecentArticles />
        </div>
      </section>

      <Footer />
    </div>
  );
}

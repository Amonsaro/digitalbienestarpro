
'use client';

import Link from 'next/link';

export default function CategoriesSection() {
  const categories = [
    {
      title: 'Tecnología',
      description: 'Las últimas tendencias, reviews y análisis del mundo tech',
      icon: 'ri-smartphone-line',
      color: 'from-blue-500 to-blue-600',
      href: '/categoria/tecnologia',
      image: 'https://readdy.ai/api/search-image?query=Modern%20technology%20devices%20including%20smartphones%2C%20laptops%2C%20tablets%2C%20and%20futuristic%20gadgets%20on%20a%20clean%20white%20background%20with%20subtle%20blue%20accent%20lighting%2C%20professional%20product%20photography%20style%2C%20minimalist%20clean%20aesthetic&width=400&height=300&seq=tech-cat-light&orientation=landscape'
    },
    {
      title: 'Productividad',
      description: 'Herramientas y técnicas para maximizar tu eficiencia',
      icon: 'ri-rocket-line',
      color: 'from-green-500 to-green-600',
      href: '/categoria/productividad',
      image: 'https://readdy.ai/api/search-image?query=Clean%20organized%20workspace%20with%20productivity%20tools%2C%20notebooks%2C%20calendars%2C%20and%20digital%20devices%20arranged%20neatly%20on%20a%20bright%20white%20desk%20with%20plants%20and%20natural%20lighting%2C%20minimalist%20professional%20aesthetic&width=400&height=300&seq=prod-cat-light&orientation=landscape'
    },
    {
      title: 'Bienestar Digital',
      description: 'Equilibrio saludable en tu vida digital',
      icon: 'ri-heart-pulse-line',
      color: 'from-purple-500 to-purple-600',
      href: '/categoria/bienestar-digital',
      image: 'https://readdy.ai/api/search-image?query=Person%20meditating%20in%20peaceful%20natural%20environment%20with%20smartphone%20placed%20aside%2C%20representing%20digital%20wellness%20balance%2C%20bright%20clean%20aesthetic%20with%20green%20trees%20and%20soft%20natural%20lighting%2C%20calming%20minimalist%20composition&width=400&height=300&seq=wellness-cat-light&orientation=landscape'
    },
    {
      title: 'Finanzas y Cripto',
      description: 'Inversiones inteligentes y el futuro del dinero',
      icon: 'ri-coins-line',
      color: 'from-yellow-500 to-orange-500',
      href: '/categoria/finanzas-cripto',
      image: 'https://readdy.ai/api/search-image?query=Clean%20cryptocurrency%20trading%20setup%20with%20golden%20Bitcoin%20symbols%2C%20financial%20charts%2C%20digital%20wallet%20interfaces%20on%20bright%20modern%20monitors%2C%20professional%20trading%20environment%20with%20clean%20white%20background%20and%20warm%20accent%20lighting&width=400&height=300&seq=crypto-cat-light&orientation=landscape'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explora Nuestras Categorías
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contenido especializado y actualizado para mantenerte a la vanguardia en cada área
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link key={index} href={category.href}>
              <div className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-70`}></div>
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <i className={`${category.icon} text-2xl text-gray-700`}></i>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

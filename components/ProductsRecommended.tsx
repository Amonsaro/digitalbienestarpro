'use client';

export default function ProductsRecommended() {
  const products = [
    {
      title: 'MacBook Air M3',
      description: 'La laptop perfecta para productividad y desarrollo',
      price: '$1,199',
      image: 'https://readdy.ai/api/search-image?query=Apple%20MacBook%20Air%20M3%20laptop%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20modern%20sleek%20design%2C%20technology%20product%20showcase&width=300&height=200&seq=product-1&orientation=landscape',
      affiliate: 'https://amazon.com/affiliate-link',
      category: 'Tecnología'
    },
    {
      title: 'iPhone 15 Pro',
      description: 'El smartphone más avanzado para profesionales',
      price: '$999',
      image: 'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20smartphone%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20premium%20mobile%20device%2C%20sleek%20modern%20design&width=300&height=200&seq=product-2&orientation=landscape',
      affiliate: 'https://amazon.com/affiliate-link',
      category: 'Tecnología'
    },
    {
      title: 'Notion Pro',
      description: 'La herramienta definitiva para organizar tu vida',
      price: '$8/mes',
      image: 'https://readdy.ai/api/search-image?query=Notion%20productivity%20app%20interface%20displayed%20on%20tablet%20and%20smartphone%2C%20clean%20organized%20workspace%2C%20digital%20planning%20tools%2C%20modern%20app%20design&width=300&height=200&seq=product-3&orientation=landscape',
      affiliate: 'https://notion.so/affiliate-link',
      category: 'Productividad'
    },
    {
      title: 'Ledger Nano X',
      description: 'Hardware wallet seguro para tus criptomonedas',
      price: '$149',
      image: 'https://readdy.ai/api/search-image?query=Ledger%20Nano%20X%20cryptocurrency%20hardware%20wallet%20on%20clean%20white%20background%2C%20security%20device%20for%20digital%20assets%2C%20premium%20fintech%20product&width=300&height=200&seq=product-4&orientation=landscape',
      affiliate: 'https://ledger.com/affiliate-link',
      category: 'Finanzas'
    }
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Productos Recomendados
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Herramientas y productos que realmente recomendamos y utilizamos para mejorar tu productividad y bienestar digital
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <a
              key={index}
              href={product.affiliate}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden border border-gray-100"
            >
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                  {product.category}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">
                    {product.price}
                  </span>
                  <div className="flex items-center text-blue-600 text-sm font-medium">
                    Ver oferta
                    <i className="ri-external-link-line ml-1"></i>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            * Los enlaces pueden contener códigos de afiliado. Esto nos ayuda a mantener el contenido gratuito sin costo adicional para ti.
          </p>
        </div>
      </div>
    </section>
  );
}
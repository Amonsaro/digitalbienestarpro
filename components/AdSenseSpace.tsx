'use client';

export default function AdSenseSpace() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border-2 border-dashed border-gray-200 rounded-lg p-8 text-center">
          <div className="max-w-md mx-auto">
            <i className="ri-advertisement-line text-4xl text-gray-300 mb-4"></i>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Espacio Publicitario
            </h3>
            <p className="text-sm text-gray-500">
              Aquí se mostrará contenido de Google AdSense
            </p>
            {/* 
            Reemplaza este contenido con tu código de Google AdSense:
            <ins className="adsbygoogle"
                 style={{display: 'block'}}
                 data-ad-client="ca-pub-XXXXXXXXXX"
                 data-ad-slot="XXXXXXXXXX"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
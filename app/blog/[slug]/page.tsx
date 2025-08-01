
import BlogPostDetail from './BlogPostDetail';

export async function generateStaticParams() {
  return [
    { slug: 'mejores-apps-productividad-2024' },
    { slug: 'criptomonedas-guia-principiantes' },
    { slug: 'inteligencia-artificial-futuro' },
    { slug: 'bienestar-digital-desconectar' },
    { slug: 'automatizacion-herramientas-tiempo' },
    { slug: 'blockchain-mas-alla-criptomonedas' },
  ];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <BlogPostDetail slug={params.slug} />;
}

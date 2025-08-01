import BlogPostDetail from '../[slug]/BlogPostDetail';

export async function generateStaticParams() {
  return [
    { slug: 'inversion-inteligente-criptomonedas-2024' }
  ];
}

export default function BlogPostPage() {
  return <BlogPostDetail slug="inversion-inteligente-criptomonedas-2024" />;
}
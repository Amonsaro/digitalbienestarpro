import BlogPostDetail from '../[slug]/BlogPostDetail';

export async function generateStaticParams() {
  return [
    { slug: 'domina-productividad-herramientas-2024' }
  ];
}

export default function BlogPostPage() {
  return <BlogPostDetail slug="domina-productividad-herramientas-2024" />;
}
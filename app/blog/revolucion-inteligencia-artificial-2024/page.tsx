import BlogPostDetail from '../[slug]/BlogPostDetail';

export async function generateStaticParams() {
  return [
    { slug: 'revolucion-inteligencia-artificial-2024' }
  ];
}

export default function BlogPostPage() {
  return <BlogPostDetail slug="revolucion-inteligencia-artificial-2024" />;
}
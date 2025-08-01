import BlogPostDetail from '../[slug]/BlogPostDetail';

export async function generateStaticParams() {
  return [
    { slug: 'equilibrio-bienestar-digital-vida-saludable' }
  ];
}

export default function BlogPostPage() {
  return <BlogPostDetail slug="equilibrio-bienestar-digital-vida-saludable" />;
}

'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import RecentArticles from '@/components/RecentArticles';
import AdSenseSpace from '@/components/AdSenseSpace';
import ProductsRecommended from '@/components/ProductsRecommended';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <AdSenseSpace />
      <RecentArticles />
      <ProductsRecommended />
      <CallToAction />
      <Footer />
    </div>
  );
}

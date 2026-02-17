import React from 'react';
import Hero from '@/components/product/Hero';
import FeaturedProducts from '@/components/product/FeaturedProducts';
import Categories from '@/components/product/Categories';
import Testimonials from '@/components/ui/Testimonials';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Categories />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
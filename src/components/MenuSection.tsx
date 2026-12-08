'use client';

import { useState } from 'react';
import { Product } from '@/types/bakery';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Cakes', 'Sundaes', 'Cupcakes', 'Brownies'];

export default function MenuSection({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div id="menu">
      {/* Full-width Gold Category Strip */}
      <div className="w-full bg-[#B39A68] py-3.5 px-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#9E8554] text-white ring-1 ring-white/40 shadow-inner'
                  : 'bg-[#F5F5F5] text-[#1A1A1A] hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1810]">
            {activeCategory === 'All' ? 'All Desserts' : activeCategory}
          </h2>
          <span className="text-sm text-stone-500">{filtered.length} items</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-500">
              No items found in <strong>{activeCategory}</strong> yet. Make sure you ran the SQL seed script in Supabase!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
'use client';

import Image from 'next/image';
import { Plus } from 'lucide-react';
import { Product } from '@/types/bakery';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative h-72 w-full overflow-hidden bg-stone-100">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.is_featured && (
          <span className="absolute top-3 left-3 bg-[#3D2314] text-[#FAF7F2] text-[11px] uppercase tracking-wider px-3 py-1 rounded-full font-medium">
            Bestseller
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#B8865B] font-semibold">
            {product.category}
          </span>
          <h3 className="text-lg font-serif font-bold text-[#2C1810] mt-1">
            {product.name}
          </h3>
          <p className="text-sm text-stone-500 mt-1.5 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
          <span className="text-lg font-bold text-[#3D2314]">
            Rs. {product.price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 bg-[#FAF7F2] hover:bg-[#3D2314] text-[#3D2314] hover:text-white border border-[#3D2314]/20 px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
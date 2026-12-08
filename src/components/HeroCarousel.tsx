'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    title: 'Sundaes',
    subtitle: 'Layered Belgian chocolate, roasted nuts & velvety cream',
    bg: 'bg-[#EBC278]',
    textColor: 'text-[#4A2508]',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000&q=85',
  },
  {
    title: 'Signature Cakes',
    subtitle: 'Handcrafted multi-layer sponges for every celebration',
    bg: 'bg-[#DFC698]',
    textColor: 'text-[#3D2314]',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&q=85',
  },
  {
    title: 'Fudge Brownies',
    subtitle: 'Gooey dark cocoa squares swirled with Lotus & Nutella',
    bg: 'bg-[#E6B87D]',
    textColor: 'text-[#3D2314]',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=85',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? SLIDES.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === SLIDES.length - 1 ? 0 : c + 1));

  const slide = SLIDES[current];

  return (
    <section className="bg-white py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
        
        {/* Left Arrow */}
        <button
          onClick={prev}
          aria-label="Previous Slide"
          className="hidden sm:flex items-center justify-center w-10 h-14 rounded-full bg-[#DFD3B9]/80 hover:bg-[#D4C3A1] text-white transition mr-3 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Rounded Banner Card */}
        <div
          className={`relative w-full h-[260px] sm:h-[360px] md:h-[400px] rounded-2xl overflow-hidden ${slide.bg} transition-colors duration-500 grid grid-cols-1 md:grid-cols-2 items-center px-6 sm:px-14`}
        >
          {/* Product Visual */}
          <div className="relative h-48 sm:h-72 md:h-80 w-full rounded-2xl overflow-hidden shadow-lg order-2 md:order-1">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Editorial Serif Title */}
          <div className="order-1 md:order-2 text-center md:text-right space-y-2 z-10">
            <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight ${slide.textColor}`}>
              {slide.title}
            </h1>
            <p className={`text-xs sm:text-sm opacity-80 max-w-xs mx-auto md:ml-auto md:mr-0 ${slide.textColor}`}>
              {slide.subtitle}
            </p>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={next}
          aria-label="Next Slide"
          className="hidden sm:flex items-center justify-center w-10 h-14 rounded-full bg-[#DFD3B9]/80 hover:bg-[#D4C3A1] text-white transition ml-3 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
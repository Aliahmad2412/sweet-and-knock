'use client';

import { useState } from 'react';
import { MapPin, ChevronDown, Search, User, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const LAHORE_AREAS = [
  'DHA Phase 2 Block V, Lahore - eta 50 minutes',
  'Gulberg III, Lahore - eta 40 minutes',
  'Johar Town, Lahore - eta 45 minutes',
  'Bahria Town, Lahore - eta 60 minutes',
  'Model Town, Lahore - eta 35 minutes',
];

export default function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const [selectedArea, setSelectedArea] = useState(LAHORE_AREAS[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Left: Delivery Location Pill */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2.5 bg-[#F8F8F8] hover:bg-stone-100 border border-stone-200 rounded-full px-4 py-2 text-left transition cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#2C1810] shrink-0 fill-[#2C1810]" />
            <div className="hidden sm:block leading-tight">
              <div className="flex items-center gap-1 text-xs font-semibold text-stone-800">
                <span>Delivery to</span>
                <ChevronDown className="w-3 h-3" />
              </div>
              <p className="text-[11px] text-stone-500 truncate max-w-[230px]">
                {selectedArea}
              </p>
            </div>
            <span className="sm:hidden text-xs font-medium text-stone-800">Lahore</span>
          </button>

          {showDropdown && (
            <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-stone-200 py-2 z-50">
              <p className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Select Delivery Area
              </p>
              {LAHORE_AREAS.map((area) => (
                <button
                  key={area}
                  onClick={() => {
                    setSelectedArea(area);
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-[#FAF7F2] transition cursor-pointer ${
                    selectedArea === area ? 'font-bold text-[#B39559]' : 'text-stone-700'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: SWEET & KNOCK Editorial Logo */}
        <a
          href="#"
          className="text-xl sm:text-2xl md:text-3xl tracking-[0.22em] font-light text-[#B39559] uppercase select-none text-center"
        >
          SWEET <span className="font-normal text-[#8F723B]">&amp;</span> KNOCK
        </a>

        {/* Right: Search, Account & Cart Badge */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#menu"
            aria-label="Search Menu"
            className="p-2 text-stone-700 hover:text-[#B39559] transition"
          >
            <Search className="w-5 h-5" />
          </a>

          <button
            aria-label="Account"
            className="hidden sm:flex p-2 text-stone-700 hover:text-[#B39559] transition cursor-pointer"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open Cart"
            className="relative p-2.5 rounded-full bg-[#F8F8F8] hover:bg-stone-100 border border-stone-200 text-stone-800 transition cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-[#1A1A1A] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
import { supabase } from '@/lib/supabase';
import { Product } from '@/types/bakery';
import HeroCarousel from '@/components/HeroCarousel';
import MenuSection from '@/components/MenuSection';

export const revalidate = 0;

export default async function HomePage() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .eq('in_stock', true)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Supabase fetch error:', error.message);
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <HeroCarousel />
      <MenuSection products={(products as Product[]) || []} />

      <footer className="bg-[#2C1810] text-stone-300 py-12 text-center text-sm mt-12">
        <p className="tracking-[0.22em] text-xl text-[#D4B475] uppercase mb-2">
          SWEET &amp; KNOCK
        </p>
        <p className="text-stone-400">
          Handcrafted daily with imported Belgian chocolate &amp; real dairy cream.
        </p>
        <p className="mt-4 text-xs text-stone-500">
          © {new Date().getFullYear()} Sweet &amp; Knock Bakeshop. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
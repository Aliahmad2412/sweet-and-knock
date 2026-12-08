'use client';

import { useState } from 'react';
import { X, Plus, Minus, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, clearCart, subtotal } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    const { error } = await supabase.from('orders').insert([
      {
        customer_name: name,
        customer_phone: phone,
        delivery_address: address,
        items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total_amount: subtotal,
      },
    ]);

    setLoading(false);

    if (!error) {
      setOrderSuccess(true);
      clearCart();
      setName('');
      setPhone('');
      setAddress('');
    } else {
      alert('Failed to place order: ' + error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FAF7F2] h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-stone-200">
            <h2 className="text-xl font-serif font-bold text-[#3D2314]">Your Dessert Bag</h2>
            <button onClick={() => { setIsOpen(false); setOrderSuccess(false); }} className="p-1 text-stone-500 hover:text-black cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>

          {orderSuccess ? (
            <div className="py-16 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
              <h3 className="text-2xl font-serif font-bold text-[#3D2314]">Order Confirmed!</h3>
              <p className="text-sm text-stone-600">
                Our bakers have received your order and will contact you shortly for delivery.
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="py-20 text-center text-stone-500">Your bag is empty. Add something sweet!</p>
          ) : (
            <div className="mt-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-stone-200/70">
                  <div>
                    <h4 className="font-semibold text-sm text-[#2C1810]">{item.name}</h4>
                    <p className="text-xs text-stone-500">Rs. {item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 rounded-full bg-stone-100 hover:bg-stone-200 cursor-pointer">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 rounded-full bg-stone-100 hover:bg-stone-200 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderSuccess && (
          <form onSubmit={handleCheckout} className="mt-6 pt-4 border-t border-stone-200 space-y-3">
            <div className="flex justify-between text-base font-bold text-[#3D2314] mb-2">
              <span>Total (Cash on Delivery)</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>

            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#3D2314]"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number (e.g. 0300-1234567)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#3D2314]"
            />
            <textarea
              required
              rows={2}
              placeholder="Complete Delivery Address in Lahore"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#3D2314]"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3D2314] text-white py-3 rounded-xl font-medium hover:bg-[#52301C] transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
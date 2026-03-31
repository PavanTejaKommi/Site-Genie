"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Entrance } from "./Animate";

type VibeId = 'vibe_01' | 'vibe_02' | 'vibe_03' | 'vibe_04' | 'vibe_05' | 'vibe_06' | 'vibe_07' | 'vibe_08' | 'vibe_09' | 'vibe_10';
type LayoutType = 'horizontal' | 'vertical';

interface SiteData {
  businessName: string;
  tagline: string;
  about?: string;
  services: { title: string; desc: string }[];
}

export default function Preview({ data, vibeId, layoutType = 'horizontal' }: { data: SiteData, vibeId: VibeId, layoutType?: LayoutType }) {
  const [cart, setCart] = useState<{ title: string; price: number; qty: number }[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const allThemes = {
    vibe_01: { name: "Clean", bg: "bg-blue-50", text: "text-blue-950 font-sans", card: "rounded-[40px] border-4 border-white bg-white/70 shadow-xl backdrop-blur-md", button: "rounded-full bg-blue-600 text-white font-bold px-8 py-4 hover:bg-blue-700", accent: "bg-blue-600" },
    vibe_02: { name: "Retro", bg: "bg-zinc-950", text: "text-zinc-50 font-black uppercase tracking-tighter", card: "rounded-none border-t-8 border-orange-600 bg-zinc-900 shadow-sm", button: "rounded-none bg-orange-600 text-white font-black px-10 py-5 hover:bg-orange-700", accent: "bg-orange-600" },
    vibe_03: { name: "Artisan", bg: "bg-[#faf7f2]", text: "text-[#4a3f35] font-serif italic", card: "rounded-lg border border-[#e5e0d5] bg-white shadow-md", button: "bg-[#8c7851] text-white px-8 py-3 rounded-sm uppercase tracking-widest", accent: "bg-[#8c7851]" },
    vibe_04: { name: "Future", bg: "bg-slate-900", text: "text-cyan-400 font-mono", card: "bg-slate-800/50 border border-slate-700 rounded-xl shadow-cyan-500/10 shadow-lg", button: "bg-cyan-500 text-slate-900 font-bold px-6 py-2 rounded-md", accent: "bg-cyan-500" },
    vibe_05: { name: "Energy", bg: "bg-white", text: "text-black font-black italic uppercase", card: "bg-red-600 text-white -skew-x-6 p-10 shadow-2xl", button: "bg-black text-white px-12 py-4 skew-x-6", accent: "bg-red-600" },
    vibe_06: { name: "Elite", bg: "bg-stone-100", text: "text-stone-900 font-light tracking-[0.3em] uppercase", card: "bg-white border-none shadow-none p-12 border-b border-stone-200", button: "border border-stone-900 text-stone-900 px-10 py-4 hover:bg-stone-900 hover:text-white", accent: "bg-stone-900" },
    vibe_07: { name: "Fun", bg: "bg-yellow-50", text: "text-purple-600 font-bold", card: "bg-white rounded-[60px] border-b-[12px] border-r-[12px] border-purple-200 p-8", button: "bg-pink-500 text-white rounded-full px-8 py-4 shadow-[0_8px_0_rgb(190,24,93)]", accent: "bg-pink-500" },
    vibe_08: { name: "Zen", bg: "bg-[#f1f5f2]", text: "text-[#2d4a3e] font-sans", card: "bg-white/40 rounded-full border border-[#d1dbd4] p-12 text-center", button: "bg-[#2d4a3e] text-white rounded-full px-12 py-4", accent: "bg-[#2d4a3e]" },
    vibe_09: { name: "Urban", bg: "bg-[#111]", text: "text-yellow-400 font-black tracking-tighter", card: "bg-zinc-800 border-2 border-yellow-400 p-6 rounded-none", button: "bg-yellow-400 text-black px-4 py-1 text-4xl italic", accent: "bg-yellow-400" },
    vibe_10: { name: "Trust", bg: "bg-white", text: "text-slate-700 font-sans", card: "bg-slate-50 rounded-lg border-l-8 border-indigo-600 p-8 shadow-sm", button: "bg-indigo-600 text-white px-8 py-3 rounded-lg", accent: "bg-indigo-600" }
  };

  const design = allThemes[vibeId] || allThemes.vibe_01;

  const addToCart = (item: any) => {
    setCart(prev => {
      const exists = prev.find(i => i.title === item.title);
      if (exists) return prev.map(i => i.title === item.title ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { title: item.title, price: 49.99, qty: 1 }];
    });
    setIsCheckoutOpen(true);
  };

  // --- Layout Conditionals ---
  const isVertical = layoutType === 'vertical';

  return (
    <div className={`relative min-h-screen ${design.bg} ${design.text} transition-all duration-700 overflow-hidden flex ${isVertical ? 'flex-row' : 'flex-col'}`}>
      
      {/* NAVIGATION BAR (Horizontal or Vertical) */}
      <nav className={`z-40 backdrop-blur-md bg-inherit/50 flex transition-all duration-500
        ${isVertical 
          ? 'w-64 h-screen flex-col border-r border-current/10 p-10 sticky top-0' 
          : 'w-full h-24 flex-row items-center justify-between p-6 sticky top-0'
        }`}>
        <span className={`${isVertical ? 'text-3xl mb-12' : 'text-2xl'} font-black tracking-tighter`}>
          {data.businessName}
        </span>
        
        {isVertical && (
            <div className="flex flex-col gap-6 font-bold uppercase text-xs tracking-widest opacity-60">
                <a href="#hero">Home</a>
                <a href="#about">About</a>
                <a href="#menu">Services</a>
            </div>
        )}

        <button onClick={() => setIsCheckoutOpen(true)} className={`relative p-2 text-2xl ${isVertical ? 'mt-auto' : ''}`}>
          🛒 {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          )}
        </button>
      </nav>

      {/* CONTENT AREA */}
      <div className={`flex-1 ${isVertical ? 'h-screen overflow-y-auto scroll-smooth' : ''}`}>
        
        {/* HERO */}
        <section id="hero" className="py-32 px-8 text-center min-h-[60vh] flex flex-col justify-center">
          <Entrance delay={0.1}>
            <h1 className="text-7xl font-extrabold mb-6 leading-tight tracking-tighter uppercase">{data.businessName}</h1>
            <p className="text-2xl opacity-70 max-w-2xl mx-auto italic">{data.tagline}</p>
          </Entrance>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 px-8 bg-black/5">
          <div className={`max-w-5xl mx-auto flex flex-col ${vibeId === 'vibe_03' || isVertical ? 'md:flex-row' : '' } items-center gap-12`}>
            <div className="flex-1">
              <h2 className="text-4xl font-black mb-6 uppercase">Our Story</h2>
              <p className="text-xl leading-relaxed opacity-80">{data.about || "Quality you can trust."}</p>
            </div>
            <div className={`w-64 h-64 ${design.card} flex items-center justify-center text-8xl shrink-0`}>
              {vibeId === 'vibe_02' ? '⚡' : '✨'}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="menu" className="py-32 px-8 max-w-7xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-20 uppercase tracking-tighter italic">Professional Services</h2>
          <div className={`grid gap-8 ${isVertical ? 'grid-cols-1 lg:grid-cols-2' : 'md:grid-cols-3'}`}>
            {data.services.map((service, i) => (
              <Entrance key={i} delay={0.2 + (i * 0.1)}>
                <div className={`${design.card} p-10 h-full flex flex-col justify-between group hover:shadow-2xl transition-all`}>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 uppercase">{service.title}</h3>
                    <p className="text-sm opacity-60 mb-8 leading-relaxed">{service.desc}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-xl">$49.99</span>
                    <button onClick={() => addToCart(service)} className={`${design.button} scale-90 active:scale-75 transition-transform`}>
                        Order
                    </button>
                  </div>
                </div>
              </Entrance>
            ))}
          </div>
        </section>

        <footer className="py-20 text-center opacity-20 text-[10px] font-black uppercase tracking-[0.5em]">
          Powered by SiteGenie
        </footer>
      </div>

      {/* CHECKOUT DRAWER (Standard across layouts) */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCheckoutOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className={`fixed right-0 top-0 h-full w-full max-w-md z-[101] ${design.bg} ${design.text} p-12 shadow-2xl border-l flex flex-col`}>
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-black italic">Checkout</h2>
                <button onClick={() => setIsCheckoutOpen(false)} className="text-2xl">✕</button>
              </div>
              <div className="flex-grow space-y-6 overflow-y-auto">
                {cart.length === 0 ? <p className="opacity-50 italic">Empty cart.</p> : cart.map((item, i) => (
                  <div key={i} className="flex justify-between border-b border-current/10 pb-4">
                    <div><p className="font-bold uppercase text-sm">{item.title}</p><p className="text-xs opacity-50">Qty: {item.qty}</p></div>
                    <p className="font-mono">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-8 space-y-6">
                <div className="flex justify-between text-2xl font-black uppercase"><span>Total</span><span>${cart.reduce((a, b) => a + (b.price * b.qty), 0).toFixed(2)}</span></div>
                <button className={`w-full py-5 text-xl font-black uppercase tracking-widest ${design.button}`} onClick={() => alert("Paying...")}>Stripe Checkout</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
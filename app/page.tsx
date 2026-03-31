"use client";
import { useState } from "react";
import { generateSiteAction } from "./actions";
import Preview from "@/components/Preview";

type VibeId = 'vibe_01' | 'vibe_02' | 'vibe_03' | 'vibe_04' | 'vibe_05' | 'vibe_06' | 'vibe_07' | 'vibe_08' | 'vibe_09' | 'vibe_10';
type LayoutType = 'horizontal' | 'vertical';

export default function Home() {
  const [siteData, setSiteData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [vibeId, setVibeId] = useState<VibeId>('vibe_01');
  const [layoutType, setLayoutType] = useState<LayoutType>('horizontal');

  async function handleUpload(formData: FormData) {
    setLoading(true);
    const result = await generateSiteAction(formData);
    if (result.success) {
      setSiteData(result.data);
    }
    setLoading(false);
  }

  const vibes: VibeId[] = [
    'vibe_01', 'vibe_02', 'vibe_03', 'vibe_04', 'vibe_05', 
    'vibe_06', 'vibe_07', 'vibe_08', 'vibe_09', 'vibe_10'
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-12">
      <div className="max-w-6xl mx-auto">
        {!siteData ? (
          /* --- UPLOAD VIEW --- */
          <div className="bg-white p-12 rounded-3xl shadow-xl text-center border-2 border-dashed border-slate-200">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">SiteGenie</h1>
            <p className="text-slate-500 mb-8">Transform your business PDF into professional styles instantly.</p>
            <form action={handleUpload} className="space-y-6">
              <input 
                type="file" 
                name="pdf" 
                className="block mx-auto file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" 
              />
              <button 
                disabled={loading} 
                className="bg-indigo-600 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Genie is thinking..." : "Generate Magic"}
              </button>
            </form>
          </div>
        ) : (
          /* --- RESULT VIEW --- */
          <div>
            <div className="flex flex-col gap-6 mb-8">
              <div className="flex justify-between items-center">
                <button onClick={() => setSiteData(null)} className="text-slate-500 hover:text-indigo-600 font-bold transition-colors">
                  ← Upload New PDF
                </button>
                
                {/* Layout Switcher */}
                <div className="flex bg-white p-1 rounded-full shadow-sm border border-slate-200">
                  <button 
                    onClick={() => setLayoutType('horizontal')}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${layoutType === 'horizontal' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}
                  >
                    Horizontal
                  </button>
                  <button 
                    onClick={() => setLayoutType('vertical')}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${layoutType === 'vertical' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}
                  >
                    Vertical
                  </button>
                </div>
              </div>
              
              {/* Vibe Selector Grid */}
              <div className="space-y-3">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">
                   Select Design Vibe
                </div>
                <div className="grid grid-cols-5 md:grid-cols-10 gap-2 p-2 bg-white rounded-2xl shadow-sm border border-slate-200">
                  {vibes.map((v) => (
                    <button
                      key={v}
                      onClick={() => setVibeId(v)}
                      className={`py-3 rounded-xl text-xs font-black transition-all ${
                        vibeId === v 
                          ? 'bg-indigo-600 text-white shadow-md scale-105' 
                          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {v.split('_')[1]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* The Animated Preview Component with Layout Logic */}
            <div className="rounded-3xl overflow-hidden border shadow-2xl bg-white">
               <Preview data={siteData} vibeId={vibeId} layoutType={layoutType} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
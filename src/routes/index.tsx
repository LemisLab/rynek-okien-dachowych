import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rynek Okien | Okna Dachowe Premium i Akcesoria" },
      { name: "description", content: "Okna dachowe FAKRO, RoofLITE i Dobroplast z bezpieczną dostawą paletową i do 10 lat gwarancji." },
      { property: "og:title", content: "Rynek Okien | Okna Dachowe Premium i Akcesoria" },
      { property: "og:description", content: "Okna dachowe FAKRO, RoofLITE i Dobroplast z bezpieczną dostawą paletową." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BESTSELLER_SIZES = [
  { label: "78 x 118 cm", extra: 0 },
  { label: "78 x 140 cm", extra: 150 },
  { label: "114 x 118 cm", extra: 320 },
];

function Index() {
  const { add: addItem } = useCart();
  const [size, setSize] = useState(0);
  const add = (item: { id: string; name: string; price: number }) => {
    addItem(item);
    toast.success("Dodano do koszyka", { description: item.name });
  };
  const addBestseller = () => {
    const opt = BESTSELLER_SIZES[size] ?? BESTSELLER_SIZES[0]!;
    add({ id: `fakro-ftp-v-${opt.label}`, name: `Okno Obrotowe FAKRO FTP-V U3 (Drewno) ${opt.label}`, price: 1499 + opt.extra });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.animationPlayState = "running";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll<HTMLElement>(".animate-fade-in-up").forEach((el) => {
      el.style.animationPlayState = "paused";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div>


    


    
    <header className="relative bg-slate-900 overflow-hidden h-[600px] flex items-center">
        
        <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Dach budowy" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
                <div className="inline-block bg-sky-600/20 border border-sky-500/30 text-sky-300 px-4 py-1.5 rounded-full text-sm font-bold mb-6 backdrop-blur-sm">
                    🇵🇱 Polski Dystrybutor Okien Dachowych
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                    Okna Dachowe. <br /><span className="text-sky-500">Prosto na do Twojego Domu.</span>
                </h1>
                <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
                    Kompletne systemy od FAKRO, RoofLITE oraz Dobroplast. Certyfikowana logistyka paletowa gwarantująca bezpieczny transport. Ponad 15 lat na rynku.
                </p>
                <div className="flex space-x-4">
                    <Link to="/okna-dachowe" className="bg-sky-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-[0_0_15px_rgba(2,132,199,0.4)] hover:bg-sky-500 transition-all duration-300 transform hover:-translate-y-1">
                        Sprawdź Ofertę
                    </Link>
                </div>
            </div>
            
            
            <div className="hidden md:flex justify-center relative animate-fade-in-up delay-200">
                <div className="absolute inset-0 bg-sky-500/20 blur-[100px] rounded-full"></div>
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Nowoczesne okno dachowe" className="w-80 h-auto rounded-2xl shadow-2xl border-4 border-slate-800 animate-float object-cover aspect-[3/4] z-10" />
                
                
                <div className="absolute -bottom-6 -left-12 glass p-4 rounded-xl shadow-xl flex items-center space-x-3 z-20 animate-fade-in-up delay-300">
                    <div className="bg-emerald-100 p-2 rounded-full"><svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg></div>
                    <div>
                        <p className="text-slate-900 font-bold text-sm">W magazynie</p>
                        <p className="text-slate-500 text-xs">Wysyłka paletowa 24h</p>
                    </div>
                </div>
            </div>
        </div>
    </header>

    
    <div className="bg-white border-b border-slate-200 py-8 relative z-20 -mt-2 shadow-xs">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-between items-center gap-8 animate-fade-in-up delay-100">
            
            <div className="flex items-center space-x-12 opacity-70 hover:opacity-100 transition-all duration-500">
                <div className="text-3xl font-black tracking-tighter">FAKRO<span className="text-red-600"></span></div>
                <div className="text-2xl font-black italic">DOBROPLAST</div>
                <div className="text-2xl font-bold tracking-widest text-slate-800">RoofLITE<span className="text-sky-500">+</span></div>
            </div>
            
            
            <div className="flex items-center space-x-4 bg-orange-50 px-6 py-3 rounded-lg border border-orange-100">
                <div className="flex text-orange-500">
                    <span className="text-2xl font-black mr-2">99%</span>
                    <div className="flex items-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>
                </div>
                <div>
                    <p className="font-bold text-slate-800 leading-tight">Pozytywnych opinii</p>
                    <p className="text-xs text-slate-500">Sprawdzony Sprzedawca</p>
                </div>
            </div>
        </div>
    </div>

<section className="py-20 px-6 max-w-7xl mx-auto">
  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
      <div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">Okna Dachowe</h2>
          <p className="text-slate-500">Najczęściej wybierane modele z kołnierzem </p>
      </div>
      <Link to="/okna-dachowe" className="text-sky-600 font-bold hover:underline text-sm">Zobacz wszystkie produkty →</Link>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="relative">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                   alt="ROOFLITE TRIO PCV" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm uppercase">Bestseller</div>
          </div>
          <div className="p-5">
              <p className="text-xs text-slate-400 font-semibold mb-1">ROOFLITE+ (Grupa Velux)</p>
              <h3 className="font-bold text-slate-900 text-[15px] leading-snug mb-2">Okno ROOFLITE TRIO PCV 3-szybowe + Kołnierz</h3>
              <p className="text-xs text-slate-500 mb-3">Rozmiary: 55x78, 55x98, 66x118, 78x98, 78x118, 78x140, 114x118...</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-sm font-medium">Wysyłka gratis</span>
                  <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded-sm font-medium">3 szyby</span>
              </div>
              <div className="flex items-center justify-between">
                  <div>
                      <span className="text-xl font-black text-sky-700">1 500 zł</span>
                  </div>
                  <button aria-label="Dodaj do koszyka: Okno ROOFLITE TRIO PCV 3-szybowe + Kołnierz" onClick={() => add({ id: "rooflite-trio-pcv", name: "Okno ROOFLITE TRIO PCV 3-szybowe + Kołnierz", price: 1500 })} className="bg-slate-900 text-white p-2.5 rounded-lg hover:bg-sky-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </button>
              </div>
          </div>
      </div>

      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="relative">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                   alt="OPTILIGHT" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-5">
              <p className="text-xs text-slate-400 font-semibold mb-1">OPTILIGHT (Grupa FAKRO)</p>
              <h3 className="font-bold text-slate-900 text-[15px] leading-snug mb-2">Okno OPTILIGHT + Kołnierz</h3>
              <p className="text-xs text-slate-500 mb-3">Rozmiary: 55x78, 78x118, 94x140, 114x118...</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-sm font-medium">Grupa FAKRO</span>
                  <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded-sm font-medium">Najlepsza cena</span>
              </div>
              <div className="flex items-center justify-between">
                  <div>
                      <span className="text-xl font-black text-sky-700">950 zł</span>
                  </div>
                  <button aria-label="Dodaj do koszyka: Okno OPTILIGHT + Kołnierz" onClick={() => add({ id: "optilight", name: "Okno OPTILIGHT + Kołnierz", price: 950 })} className="bg-slate-900 text-white p-2.5 rounded-lg hover:bg-sky-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </button>
              </div>
          </div>
      </div>

      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="relative">
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" 
                   alt="ROOFLITE TRIO" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-sm uppercase">Hit</div>
          </div>
          <div className="p-5">
              <p className="text-xs text-slate-400 font-semibold mb-1">ROOFLITE+</p>
              <h3 className="font-bold text-slate-900 text-[15px] leading-snug mb-2">Okno ROOFLITE TRIO 3-szybowe + Kołnierz</h3>
              <p className="text-xs text-slate-500 mb-3">Rozmiary: 55x78 – 114x118 cm</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-sm font-medium">Wysyłka gratis</span>
                  <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded-sm font-medium">3 szyby</span>
              </div>
              <div className="flex items-center justify-between">
                  <div>
                      <span className="text-xl font-black text-sky-700">1 250 zł</span>
                  </div>
                  <button aria-label="Dodaj do koszyka: Okno ROOFLITE TRIO 3-szybowe + Kołnierz" onClick={() => add({ id: "rooflite-trio", name: "Okno ROOFLITE TRIO 3-szybowe + Kołnierz", price: 1250 })} className="bg-slate-900 text-white p-2.5 rounded-lg hover:bg-sky-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </button>
              </div>
          </div>
      </div>

      
      

  </div>
</section>
    
    <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Bestseller: Okno Obrotowe</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Kompletny zestaw gotowy do montażu. Skonfiguruj rozmiar poniżej.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-fade-in-up hover:shadow-2xl transition-shadow duration-500">
            
            
            <div className="lg:col-span-5 bg-slate-50 p-8 flex flex-col items-center justify-center relative group">
                <div className="absolute top-6 left-6 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-lg">HIT SPRZEDAŻY</div>
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Okno Fakro" className="w-full h-auto object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform duration-700" />
            </div>
            
            
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-2 text-sm text-slate-400 font-semibold mb-3">
                    <span>FAKRO</span> <span>•</span> <span>Kod: RO-FAK-001</span>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-black mb-4 text-slate-900 leading-tight">Okno Obrotowe FAKRO FTP-V U3 (Drewno)</h3>
                <p className="text-slate-500 mb-8 text-lg leading-relaxed border-b border-slate-100 pb-8">Energooszczędne okno dachowe wraz z uniwersalnym kołnierzem uszczelniającym (do falistych i płaskich pokryć). Wyposażone w nawiewnik V40P oraz system antywłamaniowy topSafe.</p>
                
                
                <div className="flex items-baseline space-x-3 mb-8">
                    <span className="text-5xl font-black text-sky-700">1 499,00 zł</span>
                    <span className="text-sm text-slate-400 font-medium">brutto <br />+ koszty dostawy</span>
                </div>

                
                <div className="bg-red-50/50 border-l-4 border-red-500 p-5 mb-8 rounded-r-xl flex items-start space-x-4" style={{animation:'pulseAlert 2s infinite'}}>
                    <div className="bg-red-100 p-2 rounded-lg text-red-600 mt-1">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                    </div>
                    <div>
                        <p className="font-bold text-red-800 uppercase tracking-wide text-sm mb-1">Uwaga: Bezpieczna Dostawa Paletowa</p>
                        <p className="text-sm text-red-900/80 leading-snug">Wielkogabarytowy transport paletowy z rozładunkiem z windy. <strong>Bardzo ważne:</strong> Prosimy o rozpakowanie i dokładne sprawdzenie stanu szyb oraz ram w obecności kuriera przed podpisaniem odbioru.</p>
                    </div>
                </div>

                
                <div className="space-y-4">
                    <div className="flex justify-between items-center mb-1">
                        <label className="font-bold text-slate-700">Wybierz wymiar (szer. x wys.):</label>
                        
                        <Link to="/dobierz-rozmiar" className="text-sky-600 text-sm font-bold flex items-center cursor-pointer hover:underline">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Jak sprawdzić rozmiar?
                        </Link>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <div className="relative grow">
                            <select aria-label="Wymiar okna" value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full appearance-none border-2 border-slate-200 rounded-xl px-5 py-4 bg-white text-slate-800 font-bold focus:outline-hidden focus:border-sky-500 focus:ring-4 focus:ring-sky-500/20 transition-all cursor-pointer">
                                <option value={0}>78 x 118 cm</option>
                                <option value={1}>78 x 140 cm (+ 150,00 zł)</option>
                                <option value={2}>114 x 118 cm (+ 320,00 zł)</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>
                        
                        <button onClick={addBestseller} className="bg-slate-900 text-white px-8 py-4 rounded-xl font-black text-lg shadow-lg shadow-slate-900/30 hover:bg-sky-600 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center sm:w-auto w-full group">
                            <svg className="w-6 h-6 mr-2 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            Do koszyka
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    


    
    
    </div>
  );
}

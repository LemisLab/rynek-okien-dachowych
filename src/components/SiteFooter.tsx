import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
            
            <div className="md:col-span-4">
                <div className="text-2xl font-black text-white tracking-tight mb-6 flex items-center">
                    Rynek<span className="text-sky-500">Okien</span>
                </div>
                <p className="text-sm leading-relaxed mb-6">Specjalistyczny sklep internetowy z oknami dachowymi. Zapewniamy fachowe doradztwo techniczne i bezpieczną logistykę na terenie całej Polski.</p>
            </div>
            
            
            <div className="md:col-span-3 md:col-start-6">
                <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Obsługa Klienta</h4>
                <ul className="space-y-3 text-sm">
                    <li><Link to="/kontakt" className="hover:text-sky-400 transition-colors flex items-center">➔ Kontakt i Infolinia</Link></li>
                    <li><Link to="/dobierz-rozmiar" className="hover:text-sky-400 transition-colors flex items-center">➔ Jak dobrać roletę / okno?</Link></li>
                    <li><Link to="/dostawa" className="hover:text-sky-400 transition-colors flex items-center">➔ Cennik i czas dostawy</Link></li>
                    <li><Link to="/reklamacje" className="hover:text-sky-400 transition-colors flex items-center">➔ Zgłoszenie uszkodzenia u kuriera</Link></li>
                </ul>
            </div>

            
            <div className="md:col-span-4">
                <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Bezpieczne Płatności</h4>
                
                <div className="flex space-x-3 mb-6">
                    <div className="bg-white/10 px-3 py-1.5 rounded-sm text-xs font-bold text-white">BLIK</div>
                    <div className="bg-white/10 px-3 py-1.5 rounded-sm text-xs font-bold text-white">Przelewy24</div>
                    <div className="bg-white/10 px-3 py-1.5 rounded-sm text-xs font-bold text-white">PayU</div>
                    <div className="bg-white/10 px-3 py-1.5 rounded-sm text-xs font-bold text-white">Raty</div>
                </div>
                <ul className="flex space-x-4 text-xs">
                    <li><Link to="/regulamin" className="hover:text-white transition-colors">Regulamin sklepu</Link></li>
                    <li><Link to="/polityka-prywatnosci" className="hover:text-white transition-colors">Polityka Prywatności</Link></li>
                    <li><Link to="/odstapienie" className="hover:text-white transition-colors">Prawo odstąpienia</Link></li>
                </ul>
            </div>
        </div>
    </footer>
  );
}

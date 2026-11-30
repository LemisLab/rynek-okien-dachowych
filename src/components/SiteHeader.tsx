import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { count } = useCart();
  return (
    <>
    <div className="bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 text-white text-xs font-semibold py-2.5 px-6 flex flex-col md:flex-row justify-between items-center tracking-wide">
        <div className="mb-2 md:mb-0 flex items-center space-x-4">
            <span className="flex items-center"><svg className="w-4 h-4 mr-1 text-sky-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg> +48 123 456 789</span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="flex items-center"><svg className="w-4 h-4 mr-1 text-sky-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg> sklep@rynekokien.pl</span>
        </div>
        <div className="flex space-x-6">
            <span className="flex items-center text-emerald-400"><svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> Bezpieczna dostawa paletowa</span>
            <span className="flex items-center text-amber-400"><svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> Do 10 lat gwarancji</span>
        </div>
    </div>

    
    <nav className="glass shadow-xs px-6 py-4 sticky top-0 z-50 flex justify-between items-center transition-all duration-300">
        
        <Link to="/" className="flex items-center space-x-2 cursor-pointer group">
            <div className="bg-sky-600 p-2 rounded-lg group-hover:bg-sky-700 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">Rynek<span className="text-sky-600">Okien</span></div>
        </Link>

        <ul className="hidden md:flex space-x-8 font-semibold text-slate-700 text-sm uppercase tracking-wider items-center">
            <li><Link to="/okna-dachowe" className="nav-link cursor-pointer">Okna Dachowe</Link></li>
            <li><Link to="/akcesoria" className="nav-link cursor-pointer">Akcesoria</Link></li>
            <li><Link to="/wylazy-dachowe" className="nav-link cursor-pointer">Wyłazy Dachowe</Link></li>
            
            <li><Link to="/dobierz-rozmiar" className="cursor-pointer bg-sky-50 text-sky-700 px-4 py-2 rounded-full border border-sky-200 hover:bg-sky-100 transition-all flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg> Dobierz Rozmiar
            </Link></li>
        </ul>
        
        <Link to="/koszyk" aria-label="Koszyk" className="bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow-lg hover:bg-sky-600 hover:-translate-y-0.5 transition-all duration-300 font-bold flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            Koszyk ({count})
        </Link>
    </nav>
    </>
  );
}

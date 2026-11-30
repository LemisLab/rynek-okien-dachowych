import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/cart-logic";

export const Route = createFileRoute("/koszyk")({
  head: () => ({
    meta: [
      { title: "Koszyk | Rynek Okien" },
      { name: "description", content: "Twój koszyk w sklepie Rynek Okien." },
      { property: "og:title", content: "Koszyk | Rynek Okien" },
      { property: "og:description", content: "Twój koszyk w sklepie Rynek Okien." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, total, update, clear } = useCart();
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-black text-slate-900 mb-10">Koszyk</h1>
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <p className="text-slate-500 text-lg mb-6">Twój koszyk jest pusty.</p>
          <Link to="/okna-dachowe" className="inline-block bg-sky-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-sky-500 transition-colors">
            Sprawdź Ofertę
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <ul className="lg:col-span-2 space-y-4">
            {items.map((i) => (
              <li key={i.id} className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">{i.name}</p>
                  <p className="text-sm text-slate-500">{formatPrice(i.price)} / szt.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button aria-label="Zmniejsz ilość" onClick={() => update(i.id, i.qty - 1)} className="w-9 h-9 rounded-lg border border-slate-200 font-bold hover:bg-slate-100">−</button>
                  <span className="w-8 text-center font-bold" aria-label="Ilość">{i.qty}</span>
                  <button aria-label="Zwiększ ilość" onClick={() => update(i.id, i.qty + 1)} className="w-9 h-9 rounded-lg border border-slate-200 font-bold hover:bg-slate-100">+</button>
                </div>
                <p className="font-black text-sky-700 w-32 sm:text-right">{formatPrice(i.price * i.qty)}</p>
                <button onClick={() => update(i.id, 0)} className="text-sm text-red-600 hover:underline">Usuń</button>
              </li>
            ))}
          </ul>
          <aside className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 h-fit">
            <p className="text-slate-500 mb-1">Suma (brutto)</p>
            <p className="text-3xl font-black text-slate-900 mb-1" data-testid="cart-total">{formatPrice(total)}</p>
            <p className="text-xs text-slate-400 mb-6">+ koszty dostawy</p>
            <button disabled className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold opacity-60 cursor-not-allowed mb-3">
              Przejdź do zamówienia (wkrótce)
            </button>
            <button onClick={clear} className="w-full text-sm text-slate-500 hover:underline">Wyczyść koszyk</button>
          </aside>
        </div>
      )}
    </section>
  );
}

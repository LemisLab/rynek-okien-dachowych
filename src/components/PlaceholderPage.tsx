import { Link } from "@tanstack/react-router";

export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <section className="py-24 px-8 max-w-4xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{title}</h1>
      <p className="text-slate-500 text-lg mb-10">{description}</p>
      <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-slate-400 mb-10">
        Ta sekcja jest w przygotowaniu.
      </div>
      <Link to="/" className="inline-block bg-sky-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-sky-500 transition-colors">
        ← Wróć na stronę główną
      </Link>
    </section>
  );
}

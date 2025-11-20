// app/objects/[id]/page.tsx
import { fetchObjectById } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";

export default async function ObjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const object = await fetchObjectById(params.id);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg py-6">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-scale-in">
          {object.imageUrl && (
            <div className="w-full h-96 bg-slate-200">
              <img
                src={object.imageUrl}
                alt={object.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8 space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">{object.title}</h1>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Calendar className="w-4 h-4" />
              Créé le {formatDate(object.createdAt)}
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              {object.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

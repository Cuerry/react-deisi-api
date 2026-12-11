import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-start px-4 py-12 text-gray-900">
      <h1 className="mb-3 text-2xl font-bold">
        Cadeiras de Engenharia Informática
      </h1>
      <p className="mb-6 text-sm text-gray-600">
        Consulta a lista de unidades curriculares e os respetivos detalhes.
      </p>
      <Link
        href="/cadeiras"
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-xs transition hover:border-gray-400 hover:bg-gray-50"
      >
        Ver Cadeiras
      </Link>
    </main>
  );
}

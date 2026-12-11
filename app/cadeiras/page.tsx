'use client';

import useSWR from 'swr';
import CadeiraCard from '@/components/CadeiraCard';
import { CadeiraResumo } from '@/models/interfaces';

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error('Erro ao carregar cadeiras');
    }
    return res.json();
  });

export default function CadeirasPage() {
  const { data, error, isLoading } = useSWR<CadeiraResumo[]>(
    'https://cadeiras.diw.lusofona.mdmourao.com/cadeiras',
    fetcher
  );

  if (error) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <p className="text-red-600">Erro ao carregar a lista de cadeiras.</p>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <p className="text-gray-600">A carregar cadeiras...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <p className="text-gray-600">Nenhuma cadeira encontrada.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        Cadeiras de Engenharia Informática
      </h1>
      <div className="flex flex-col gap-3">
        {data.map((cadeira) => (
          <CadeiraCard key={cadeira.id} cadeira={cadeira} />
        ))}
      </div>
    </main>
  );
}

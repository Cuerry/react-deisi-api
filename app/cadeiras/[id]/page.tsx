'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import { Cadeira } from '@/models/interfaces';

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) {
      throw new Error('Erro ao carregar detalhe da cadeira');
    }
    return res.json();
  });

function CadeiraDetalheContent() {
  const params = useParams<{ id: string }>();

  const { data, error, isLoading } = useSWR<Cadeira>(
    params.id
      ? `https://cadeiras.diw.lusofona.mdmourao.com/cadeiras/${params.id}`
      : null,
    fetcher
  );

  if (error) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <Link
          href="/cadeiras"
          className="mb-6 inline-block text-sm text-gray-600 hover:underline"
        >
          ← Voltar
        </Link>
        <p className="text-red-600">Erro ao carregar os detalhes da cadeira.</p>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <Link
          href="/cadeiras"
          className="mb-6 inline-block text-sm text-gray-600 hover:underline"
        >
          ← Voltar
        </Link>
        <p className="text-gray-600">A carregar detalhes da cadeira...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-8">
        <Link
          href="/cadeiras"
          className="mb-6 inline-block text-sm text-gray-600 hover:underline"
        >
          ← Voltar
        </Link>
        <p className="text-gray-600">Cadeira não encontrada.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 text-gray-900">
      <Link
        href="/cadeiras"
        className="mb-6 inline-block text-sm text-gray-600 hover:underline"
      >
        ← Voltar
      </Link>

      <h1 className="mb-1 text-2xl font-bold">{data.nome}</h1>
      <p className="mb-6 text-sm text-gray-600">
        {data.ano}º ano · {data.semestre}º semestre · {data.ects} ECTS ·{' '}
        {data.natureza}
      </p>

      <section className="mb-6">
        <h2 className="mb-2 text-base font-semibold">Apresentação</h2>
        <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
          {data.apresentacao}
        </p>
      </section>

      <section className="mb-6">
        <h2 className="mb-2 text-base font-semibold">Objetivos</h2>
        <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
          {data.objetivos}
        </p>
      </section>

      {data.conteudosProgramaticos && (
        <section className="mb-6">
          <h2 className="mb-2 text-base font-semibold">
            Conteúdos programáticos
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
            {data.conteudosProgramaticos}
          </p>
        </section>
      )}

      {data.avaliacao && (
        <section className="mb-6">
          <h2 className="mb-2 text-base font-semibold">Avaliação</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
            {data.avaliacao}
          </p>
        </section>
      )}

      {data.bibliografia && (
        <section className="mb-6">
          <h2 className="mb-2 text-base font-semibold">Bibliografia</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-800">
            {data.bibliografia}
          </p>
        </section>
      )}

      {data.url && (
        <div className="pt-2">
          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-700 underline hover:text-gray-900"
          >
            Ver no site da Lusófona
          </a>
        </div>
      )}
    </main>
  );
}

export default function CadeiraDetalhePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-2xl px-4 py-8">
          <p className="text-gray-600">A carregar detalhes da cadeira...</p>
        </main>
      }
    >
      <CadeiraDetalheContent />
    </Suspense>
  );
}

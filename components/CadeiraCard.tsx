import Link from 'next/link';
import { CadeiraResumo } from '@/models/interfaces';

interface CadeiraCardProps {
  cadeira: CadeiraResumo;
}

export default function CadeiraCard({ cadeira }: CadeiraCardProps) {
  return (
    <Link
      href={`/cadeiras/${cadeira.id}`}
      className="block rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-xs transition hover:border-gray-400 hover:bg-gray-50"
    >
      {cadeira.nome}
    </Link>
  );
}

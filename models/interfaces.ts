export interface CadeiraResumo {
  id: string;
  nome: string;
}

export interface Cadeira {
  id: string;
  nome: string;
  ano: number;
  percurso: string;
  semestre: number;
  ects: number;
  curso: string;
  grau: string;
  duracao: string;
  natureza: string;
  lingua: string;
  apresentacao: string;
  preRequisitos: string;
  estagioProfissional: string;
  conteudosProgramaticos: string;
  objetivos: string;
  metodologiasEnsino: string;
  bibliografia: string;
  avaliacao: string;
  mobilidade: string;
  url: string;
}

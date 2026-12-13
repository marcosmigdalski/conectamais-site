import type { Config, Context } from "@netlify/edge-functions";

export default async (_request: Request, context: Context) => {
  const payload = {
    empresa: "Conectamais",
    tagline: "Inteligência Artificial Aplicada",
    website: "https://www.conectamais.digital",
    localizacao: "Curitiba, Paraná — Brasil",
    contato: {
      telefone: "(41) 98876-4721",
      whatsapp: "https://wa.me/5541988764721",
      email: "info@conectamais.digital",
      linkedin: "https://www.linkedin.com/company/conectamais-intelig%C3%AAncia-aplicada/home/?viewAsMember=true",
    },
    areas_de_atuacao: [
      {
        id: "desenvolvimento",
        titulo: "Desenvolvimento e Agentes Autônomos",
        descricao: "Criação, licenciamento e suporte de programas inteligentes de computador.",
        entregas: ["Sistemas Customizáveis", "Agentes Autônomos", "Suporte Continuado"],
      },
      {
        id: "consultoria",
        titulo: "Consultoria e Governança de Dados",
        descricao: "Orientação executiva para maturidade digital e conformidade ética.",
        entregas: ["Gestão de Inovação", "Governança de Dados", "Inteligência Social"],
      },
      {
        id: "capacitacao",
        titulo: "Capacitação e Educação Corporativa",
        descricao: "Qualificação profissional de equipes para a era da inteligência artificial.",
        entregas: ["Cursos Híbridos", "Formação Gerencial", "Treinamentos Práticos"],
      },
      {
        id: "pesquisa",
        titulo: "Pesquisa e Relações Humanas",
        descricao: "Pesquisa e desenvolvimento experimental com foco no fator humano.",
        entregas: ["Desenvolvimento Experimental", "Dinâmicas Organizacionais", "IA Humanizada"],
      },
      {
        id: "eventos",
        titulo: "Eventos e Disseminação Técnica",
        descricao: "Fortalecimento da comunidade e conexão com o ecossistema tecnológico.",
        entregas: ["Workshops Especializados", "Seminários Corporativos", "Palestras Customizadas"],
      },
    ],
    cursos: [
      {
        nome: "ConectaMais IA 50+ — Curso de IA para Maturidade (30+, 40+, 50+ e 60+)",
        pagina: "/cursos/ia-maturidade.html",
        cidade: "Curitiba, PR",
      },
      {
        nome: "Rede de Mentores Masters",
        pagina: "/cursos/rede-de-mentores.html",
        status: "Iniciativa em validação",
      },
    ],
    regiao_visitante: context.geo?.city ?? context.geo?.country?.name ?? null,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, s-maxage=300",
    },
  });
};

export const config: Config = {
  path: "/api/portfolio",
  cache: "manual",
};

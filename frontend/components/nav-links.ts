// Estrutura de navegação do site. Ao criar novas páginas (Fase 2/3),
// basta adicioná-las aqui — o header e o menu mobile se atualizam sozinhos.

export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export const NAV: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Horários", href: "/horarios" },
  { label: "Notícias", href: "/noticias" },
  {
    label: "A Paróquia",
    children: [
      { label: "Nossa História", href: "/historia" },
      { label: "Padre Ludovico", href: "/padre-ludovico" },
      { label: "Capelas e Comunidades", href: "/capelas" },
      { label: "Carismáticos", href: "/carismaticos" },
      { label: "Encomendar Missa", href: "/encomendar-missa" },
    ],
  },
  { label: "Contato", href: "/contato" },
];
